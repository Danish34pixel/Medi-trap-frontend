import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { apiUrl } from "../config/api";
import { getCookie } from "../utils/cookies";

// ✅ Modal component (memoized to prevent unnecessary re-renders)
const RequestModal = React.memo(({ request, onClose, onApprove }) => {
  if (!request) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          {request.requesterDisplay?.photo ? (
            <img
              src={request.requesterDisplay.photo}
              className="w-20 h-20 rounded-full object-cover"
              alt="Requester"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-xl font-semibold">
              {(
                request.requesterDisplay?.name ||
                request.requester?.medicalName ||
                "?"
              )
                .slice(0, 2)
                .toUpperCase()}
            </div>
          )}
          <div>
            <div className="font-bold text-lg">
              {request.requesterDisplay?.name || request.requester?.medicalName}
            </div>
            <div className="text-sm text-gray-500">ID: {request._id}</div>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm">
            Requested on: {new Date(request.createdAt).toLocaleString()}
          </p>
          {request.kind === "staff" ? (
            <p className="text-sm mt-2">
              Staff approval request
              {request.workForName ? ` — works for ${request.workForName}` : ""}
            </p>
          ) : (
            <p className="text-sm mt-2">
              Approvals: {(request.approvals || []).length}
            </p>
          )}
        </div>
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => {
              onApprove(request._id, request.kind);
              onClose();
            }}
            className="px-4 py-2 bg-teal-500 text-white rounded"
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
});

export default function StockistApprovals() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState({});
  const [selectedRequest, setSelectedRequest] = useState(null);

  // ✅ Approve function
  const approve = useCallback(async (id, kind) => {
    try {
      setProcessing((p) => ({ ...p, [id]: true }));
      const token = getCookie("token") || localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      // Staff join requests and purchasing-card requests share this queue
      // (as in Nebula) but are approved through different Monster endpoints.
      const res =
        kind === "staff"
          ? await axios.patch(apiUrl(`/api/staff/${id}/approve`), {}, { headers })
          : await axios.post(
              apiUrl(`/api/purchasing-card/approve/${id}`),
              {},
              { headers }
            );

      if (res.data?.success) {
        setRequests((rs) => rs.filter((r) => String(r._id) !== String(id)));
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message || "Approval failed");
    } finally {
      setProcessing((p) => ({ ...p, [id]: false }));
    }
  }, []);

  // ✅ Fetch requests once on mount
  useEffect(() => {
    let mounted = true;

    const fetchRequests = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = getCookie("token") || localStorage.getItem("token");
        const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};
        // Staff failures must not hide purchasing-card requests (and vice
        // versa) — same tolerance as Nebula's StockistApprovals.
        const [res, staffRes] = await Promise.all([
          axios.get(apiUrl("/api/purchasing-card/requests"), {
            headers: authHeaders,
          }),
          axios
            .get(apiUrl("/api/staff/approvals/pending"), { headers: authHeaders })
            .catch(() => ({ data: { data: [] } })),
        ]);

        // ✅ Get current stockist ID
        let currentStockistId = null;
        try {
          const stored = localStorage.getItem("user");
          if (stored) {
            const parsed = JSON.parse(stored || "null");
            const user = parsed && parsed.user ? parsed.user : parsed;
            currentStockistId =
              user && (user._id || user.id || user.userId)
                ? user._id || user.id || user.userId
                : null;
          }
        } catch (e) {
          currentStockistId = null;
        }

        // ✅ Filter requests this stockist has already approved
        let incoming = res.data.data || [];
        if (currentStockistId) {
          incoming = incoming.filter((req) => {
            try {
              if (!Array.isArray(req.approvals) || req.approvals.length === 0)
                return true;
              return !req.approvals.some(
                (a) => String(a.stockist) === String(currentStockistId)
              );
            } catch (e) {
              return true;
            }
          });
        }

        const staffRequests = (staffRes.data?.data || []).map((st) => ({
          _id: st._id,
          createdAt: st.createdAt,
          kind: "staff",
          workForName: st.workForName,
          requesterDisplay: {
            name: st.fullName || "Unknown Staff",
            photo: st.image || null,
          },
        }));
        const merged = [...staffRequests, ...incoming].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        if (mounted) setRequests(merged);
      } catch (err) {
        if (mounted)
          setError(
            err.response?.data?.message ||
              err.message ||
              "Failed to load requests"
          );
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchRequests();

    // ✅ SSE for real-time updates
    let es = null;
    try {
      const token = getCookie("token");
      if (token && typeof window !== "undefined" && window.EventSource) {
        es = new EventSource(
          apiUrl(`/api/purchasing-card/stream?token=${token}`)
        );

        es.addEventListener("newRequest", (ev) => {
          try {
            const data = JSON.parse(ev.data);

            let currentStockistId = null;
            try {
              const stored = localStorage.getItem("user");
              const parsed = stored ? JSON.parse(stored) : null;
              const user = parsed && parsed.user ? parsed.user : parsed;
              currentStockistId =
                user && (user._id || user.id || user.userId)
                  ? user._id || user.id || user.userId
                  : null;
            } catch (e) {}

            const alreadyApproved =
              currentStockistId &&
              Array.isArray(data.approvals) &&
              data.approvals.some(
                (a) => String(a.stockist) === String(currentStockistId)
              );

            if (!alreadyApproved) {
              setRequests((rs) => {
                if (rs.some((r) => String(r._id) === String(data._id)))
                  return rs;
                return [data, ...rs];
              });
            }
          } catch (e) {
            console.warn("Failed to parse SSE newRequest", e);
          }
        });

        es.onerror = () => {
          try {
            es.close();
          } catch {}
        };
      }
    } catch (e) {
      es = null;
    }

    return () => {
      mounted = false;
      if (es)
        try {
          es.close();
        } catch {}
    };
  }, []);

  if (loading) return <div>Loading approval requests...</div>;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!requests || requests.length === 0) return <div>No pending requests</div>;

  return (
    <div className="space-y-4">
      {requests.map((r) => (
        <div
          key={r._id}
          onClick={() => setSelectedRequest(r)}
          className="p-4 border rounded-lg bg-white shadow-sm flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center gap-3">
            {r.requesterDisplay?.photo ? (
              <img
                src={r.requesterDisplay.photo}
                alt="purchaser"
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold">
                {(
                  (
                    r.requesterDisplay?.name ||
                    r.requester?.medicalName ||
                    r.requester?.email ||
                    "?"
                  )
                    .split(" ")
                    .map((n) => n[0])
                    .join("") || "?"
                )
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            )}
            <div>
              <div className="font-semibold">
                {r.requesterDisplay?.name ||
                  r.requester?.medicalName ||
                  r.requester?.email ||
                  "Unknown"}
              </div>
              <div className="text-sm text-gray-500">
                Requested on: {new Date(r.createdAt).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">
                {r.kind === "staff" ? "Staff Approval" : "Purchase Card Approval"}
              </div>
              <div className="text-xs text-gray-400">Request ID: {r._id}</div>
            </div>
          </div>
          <div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                approve(r._id, r.kind);
              }}
              disabled={processing[r._id]}
              className="px-4 py-2 bg-teal-500 text-white rounded-lg"
            >
              {processing[r._id] ? "Approving..." : "Approve"}
            </button>
          </div>
        </div>
      ))}

      <RequestModal
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onApprove={approve}
      />
    </div>
  );
}
