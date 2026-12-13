import React, { useState } from "react";
import { Search, X, Zap, Phone, MapPin, Inbox, CheckCircle2 } from "lucide-react";
import { apiUrl } from "./config/api";
import PageHeader from "./ui/PageHeader";
import Card from "./ui/Card";

// Web counterpart of Nebula's MedicalOwner/instant-demand.jsx ("Medicine
// Demand Check"): look up which approved stockists carry a medicine.
// Calls the public GET /api/stockist/by-medicine?name=... endpoint; nothing is
// saved. (Monster falls back to listing all approved stockists with
// matchType "general" when no inventory match exists — surfaced below so the
// user is not told stockists "carry" a medicine when that is not verified.)
export default function InstantDemand() {
  const [medicineName, setMedicineName] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [stockists, setStockists] = useState([]);
  const [matchType, setMatchType] = useState(null);
  const [queried, setQueried] = useState("");
  const [error, setError] = useState(null);

  const reset = () => {
    setMedicineName("");
    setSearched(false);
    setStockists([]);
    setMatchType(null);
    setError(null);
  };

  const search = async (e) => {
    e?.preventDefault();
    const query = medicineName.trim();
    if (!query) {
      setError("Please enter a medicine name.");
      return;
    }
    setLoading(true);
    setSearched(false);
    setStockists([]);
    setError(null);
    try {
      const res = await fetch(
        apiUrl(`/api/stockist/by-medicine?name=${encodeURIComponent(query)}`)
      );
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.message || "Search failed");
      setStockists(Array.isArray(json.data) ? json.data : []);
      setMatchType(json.matchType || null);
      setQueried(query);
      setSearched(true);
    } catch (err) {
      setError(
        err.message || "Failed to search. Please check your connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader title="Medicine Demand Check" role="medical" showBack />

      <div className="max-w-2xl mx-auto p-4 sm:p-6 space-y-4">
        <div className="flex items-center gap-4 rounded-2xl p-5 text-white bg-gradient-to-r from-sky-500 to-cyan-500">
          <Zap className="w-7 h-7 shrink-0" />
          <div>
            <div className="font-bold">Instant Lookup</div>
            <div className="text-sm text-white/85">
              Find which stockists carry a medicine — instantly, no data saved.
            </div>
          </div>
        </div>

        <Card>
          <form onSubmit={search}>
            <label
              htmlFor="instant-demand-name"
              className="block text-[11px] font-bold tracking-wider text-slate-500 mb-2"
            >
              MEDICINE NAME
            </label>
            <div className="flex items-center gap-2 bg-slate-50 border-2 border-slate-200 rounded-xl px-4 h-14 focus-within:border-sky-400">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                id="instant-demand-name"
                value={medicineName}
                onChange={(e) => setMedicineName(e.target.value)}
                placeholder="e.g. Paracetamol, Nadomac..."
                autoComplete="off"
                className="flex-1 bg-transparent outline-none text-slate-800 placeholder-slate-400"
              />
              {medicineName && (
                <button
                  type="button"
                  onClick={reset}
                  aria-label="Clear"
                  className="text-slate-300 hover:text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full h-12 rounded-xl font-bold text-white bg-gradient-to-r from-sky-500 to-cyan-500 hover:brightness-105 transition disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Create Demand
                </>
              )}
            </button>
          </form>
        </Card>

        {error && (
          <div className="text-sm text-red-600 text-center" role="alert">
            {error}
          </div>
        )}

        {searched && !loading && (
          <div className="space-y-3 pb-10">
            {stockists.length > 0 && (
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {matchType === "general"
                  ? `No stockist lists "${queried}" in inventory. Showing ${stockists.length} approved stockist${stockists.length > 1 ? "s" : ""} you can ask.`
                  : `Found ${stockists.length} stockist${stockists.length > 1 ? "s" : ""} carrying "${queried}"`}
              </div>
            )}

            {stockists.length === 0 ? (
              <div className="flex flex-col items-center text-center py-12 text-slate-400">
                <Inbox className="w-10 h-10 mb-3" />
                <p className="font-semibold text-slate-600">
                  No stockist available for this medicine.
                </p>
                <p className="text-sm mt-1">
                  Ask your admin to add inventory details to registered
                  stockists.
                </p>
              </div>
            ) : (
              stockists.map((s, idx) => {
                const phone = s.phone || s.contactNo || s.cntxNumber;
                const place = [s.address?.city, s.address?.state]
                  .filter(Boolean)
                  .join(", ");
                return (
                  <Card key={s._id || idx} padding="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center shrink-0">
                        {(s.name || "S").charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-800 truncate">
                          {s.name || s.contactPerson || "Unnamed Stockist"}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-slate-500">
                          <Phone className="w-3 h-3" />
                          {phone || "No contact listed"}
                        </div>
                        {place && (
                          <div className="flex items-center gap-1 text-xs text-slate-400">
                            <MapPin className="w-3 h-3" />
                            {place}
                          </div>
                        )}
                      </div>
                      {phone && (
                        <a
                          href={`tel:${phone}`}
                          aria-label={`Call ${s.name || "stockist"}`}
                          className="w-10 h-10 rounded-full bg-sky-50 text-sky-600 hover:bg-sky-100 flex items-center justify-center shrink-0"
                        >
                          <Phone className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </Card>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
