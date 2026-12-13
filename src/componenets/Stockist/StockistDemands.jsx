import React, { useCallback, useEffect, useState } from "react";
import { Inbox, Phone, Loader2 } from "lucide-react";
import { fetchJson } from "../config/api";
import MedicineIcon from "../ui/MedicineIcon";

const STATUS = {
  sent: { label: "New", cls: "bg-amber-100 text-amber-700" },
  accepted: { label: "Accepted", cls: "bg-emerald-100 text-emerald-700" },
  dispatched: { label: "Dispatched", cls: "bg-blue-100 text-blue-700" },
  completed: { label: "Completed", cls: "bg-indigo-100 text-indigo-700" },
  rejected: { label: "Rejected", cls: "bg-red-100 text-red-700" },
};

const formatDate = (v) => {
  if (!v) return "";
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleString();
};

// Demands that medical owners sent to this stockist.
// GET   /api/demand?stockistId=...   -> list (with the medical owner's name)
// PATCH /api/demand/:id {status}     -> accept / reject
// POST  /api/demand/:id/dispatch     -> mark an accepted demand dispatched
export default function StockistDemands({ stockistId }) {
  const [demands, setDemands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!stockistId) return;
    setError("");
    try {
      const res = await fetchJson(`/demand?stockistId=${stockistId}`);
      setDemands(Array.isArray(res?.data) ? res.data : []);
    } catch (e) {
      setError(e?.message || "Unable to load demands.");
    } finally {
      setLoading(false);
    }
  }, [stockistId]);

  useEffect(() => {
    setLoading(true);
    load();
  }, [load]);

  const act = async (id, action) => {
    setBusyId(id);
    setError("");
    try {
      if (action === "dispatch") {
        await fetchJson(`/demand/${id}/dispatch`, {
          method: "POST",
          body: JSON.stringify({}),
        });
      } else {
        await fetchJson(`/demand/${id}`, {
          method: "PATCH",
          body: JSON.stringify({ status: action }),
        });
      }
      await load();
    } catch (e) {
      setError(e?.message || "Action failed.");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12 text-violet-500">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <p className="text-center text-sm font-semibold text-red-600">{error}</p>
      )}

      {demands.length === 0 ? (
        <div className="py-14 text-center text-slate-400">
          <Inbox className="mx-auto mb-3 h-11 w-11 opacity-60" />
          <p className="font-bold text-slate-600">No demands yet</p>
          <p className="text-sm">Demands sent by medical owners will show up here.</p>
        </div>
      ) : (
        demands.map((d) => {
          const st = STATUS[d.status] || STATUS.sent;
          const busy = busyId === d._id;
          return (
            <div
              key={d._id}
              className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-violet-100 text-base font-extrabold text-violet-700">
                  {String(d.purchaserName || "?").charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-slate-900">
                    {d.purchaserName || "Medical owner"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {formatDate(d.sentAt || d.createdAt)}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${st.cls}`}>
                  {st.label}
                </span>
              </div>

              <div className="mt-3 space-y-2 rounded-xl bg-slate-50 p-3">
                {(d.items || []).map((it, i) => (
                  <div key={`${it.name}-${i}`} className="flex items-center gap-3">
                    <MedicineIcon size={22} />
                    <span className="flex-1 text-sm font-semibold text-slate-800">
                      {it.name}
                    </span>
                    <span className="rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold text-sky-700">
                      ×{it.qty || 1}
                    </span>
                  </div>
                ))}
              </div>

              {d.ownerPhone && (
                <a
                  href={`tel:${d.ownerPhone}`}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 text-sm font-bold text-sky-700 hover:bg-sky-200"
                >
                  <Phone size={14} />
                  {d.ownerPhone}
                </a>
              )}

              {d.status === "sent" && (
                <div className="mt-3 flex gap-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => act(d._id, "rejected")}
                    className="flex-1 rounded-xl bg-red-50 py-2.5 text-sm font-bold text-red-600 hover:bg-red-100 disabled:opacity-60"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => act(d._id, "accepted")}
                    className="flex-1 rounded-xl bg-emerald-500 py-2.5 text-sm font-bold text-white hover:bg-emerald-600 disabled:opacity-60"
                  >
                    {busy ? "Please wait..." : "Accept"}
                  </button>
                </div>
              )}

              {d.status === "accepted" && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => act(d._id, "dispatch")}
                  className="mt-3 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {busy ? "Please wait..." : "Mark as Dispatched"}
                </button>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
