import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw, User, Check, Inbox } from "lucide-react";
import { fetchJson } from "../config/api";
import PageHeader from "../ui/PageHeader";
import Card from "../ui/Card";

// Web counterpart of Nebula's Admin/users.jsx ("Purchaser Management").
// Lists every purchaser (GET /api/purchaser — for an admin token the backend
// returns all purchasers) and opens the purchaser detail page on tap.
// Purchaser approval itself is not an admin action in Monster: it happens via
// the 3-stockist purchasing-card approval flow, so this screen is read-only,
// exactly like Nebula's.
export default function AdminPurchasers() {
  const navigate = useNavigate();
  const [purchasers, setPurchasers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const json = await fetchJson("/purchaser");
      setPurchasers(Array.isArray(json?.data) ? json.data : []);
    } catch (e) {
      setError(
        e.status === 403
          ? "Access denied. Open this screen with an admin account."
          : e.message || "Failed to load purchasers"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader
        title="Purchaser Management"
        subtitle="All registered purchasers"
        role="purchaser"
        showBack
        right={
          <button
            onClick={load}
            className="p-2 rounded-full hover:bg-white/15 transition-colors"
            aria-label="Refresh"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        }
      />

      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        {loading && (
          <div className="flex justify-center py-6">
            <div className="w-8 h-8 border-2 border-role-purchaser/30 border-t-role-purchaser rounded-full animate-spin" />
          </div>
        )}
        {error && (
          <div className="mb-4 text-sm text-red-600 text-center">{error}</div>
        )}
        {!loading && !error && purchasers.length === 0 && (
          <div className="flex flex-col items-center py-16 text-slate-400">
            <Inbox className="w-12 h-12 mb-3" />
            <p className="font-semibold">No purchasers found</p>
          </div>
        )}

        <div className="space-y-3 pb-10">
          {purchasers.map((p) => {
            const approved = Boolean(p.approved || p.verified);
            const img = p.photo || p.aadharImage;
            return (
              <Card
                key={p._id}
                padding="p-4"
                onClick={() => navigate(`/purchaser/${p._id}`)}
                className="cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  {img ? (
                    <img
                      src={img}
                      alt={p.fullName || "purchaser"}
                      className={`w-14 h-14 rounded-xl object-cover shrink-0 ${
                        approved ? "opacity-50" : ""
                      }`}
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                      <User className="w-6 h-6 text-slate-400" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-slate-800 truncate">
                      {p.fullName || "Unnamed purchaser"}
                    </div>
                    <div className="text-sm text-slate-500 truncate">
                      {p.email || p.contactNo}
                    </div>
                    {approved && (
                      <div className="flex items-center gap-1 mt-1 text-emerald-600 text-xs font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        Approved
                      </div>
                    )}
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide ${
                      approved
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {approved ? "Approved" : "Pending"}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
