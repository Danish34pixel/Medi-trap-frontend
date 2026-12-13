import React, { useEffect, useState } from "react";
import {
  Plus,
  Minus,
  Trash2,
  Package,
  AlertTriangle,
  CheckCircle2,
  Phone,
  Send,
} from "lucide-react";
import { fetchJson } from "./config/api";
import { Link } from "react-router-dom";
import PageHeader from "./ui/PageHeader";
import Card from "./ui/Card";
import MedicineIcon from "./ui/MedicineIcon";

export default function Demand() {
  const [lines, setLines] = useState([{ id: Date.now(), name: "", qty: 1 }]);
  const [medicines, setMedicines] = useState([]);
  const [stockists, setStockists] = useState([]);
  const [result, setResult] = useState(null);
  const [demandId, setDemandId] = useState(null);
  const [groupIds, setGroupIds] = useState({}); // stockist label -> stockist id
  const [sentGroups, setSentGroups] = useState({});
  const [sendingGroup, setSendingGroup] = useState(null);
  const [sendError, setSendError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [focusedLineId, setFocusedLineId] = useState(null);
  const SAVE_KEY = "savedDemand";

  // Autosuggest, mirroring Nebula's demand.jsx typeahead — purely additive UI
  // over the medicines list already fetched below; does not touch the
  // matching/grouping logic in createDemand().
  const getSuggestions = (value) => {
    const q = (value || "").toString().trim().toLowerCase();
    if (q.length < 2) return [];
    const seen = new Set();
    const out = [];
    for (const m of medicines || []) {
      const name = (m?.name || m?.medicineName || m?.title || "")
        .toString()
        .trim();
      if (!name) continue;
      const key = name.toLowerCase();
      if (!key.includes(q) || seen.has(key)) continue;
      seen.add(key);
      out.push(name);
      if (out.length >= 5) break;
    }
    return out;
  };

  useEffect(() => {
    // fetch medicines and stockists if backend available
    const fetchData = async () => {
      try {
        // The list endpoints return only 10 rows by default, which made the
        // medicine suggestions miss most medicines — ask for everything.
        const [mRes, sRes] = await Promise.allSettled([
          fetchJson("/medicine?limit=1000"),
          fetchJson("/stockist?limit=1000"),
        ]);
        if (mRes.status === "fulfilled") {
          const v = mRes.value;
          setMedicines(Array.isArray(v) ? v : v?.data || []);
        }
        if (sRes.status === "fulfilled") {
          const v = sRes.value;
          setStockists(Array.isArray(v) ? v : v?.data || []);
        }
      } catch (e) {
        // backend might not be available in dev; keep empty lists
        console.warn("Could not fetch medicines/stockists", e);
      }
    };

    fetchData();

    // load saved demand from localStorage (if any) so results persist across refresh
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.groups) {
          setResult(parsed.groups);
          setDemandId(parsed.demandId || null);
          setGroupIds(parsed.groupIds || {});
          setSentGroups(parsed.sentGroups || {});
        }
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  const updateLine = (id, patch) => {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };

  const changeQty = (id, delta) =>
    setLines((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, qty: Math.min(9999, Math.max(1, (Number(l.qty) || 1) + delta)) }
          : l,
      ),
    );

  const addLine = () =>
    setLines((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), name: "", qty: 1 },
    ]);
  const removeLine = (id) =>
    setLines((prev) => prev.filter((l) => l.id !== id));

  // The backend owns demand matching; this function only adapts its response
  // to the existing grouped result view.
  const createDemand = async () => {
    setLoading(true);
    setError(null);
    try {
      const groups = {};
      const ids = {};
      setSentGroups({});
      setSendError(null);
      const response = await fetchJson("/demand/create", {
        method: "POST",
        body: JSON.stringify({
          items: lines
            .filter((line) => line.name.trim())
            .map((line) => ({
              name: line.name.trim(),
              qty: Math.max(1, Number(line.qty) || 1),
            })),
        }),
      });
      const data = response?.data || {};
      const inventoryByName = new Map(
        (data.inventory || []).map((item) => [
          String(item.requestedAs || item.medicineName || "")
            .trim()
            .toLowerCase(),
          item,
        ]),
      );

      for (const line of lines) {
        const item = inventoryByName.get(line.name.trim().toLowerCase());
        const matchedStockists = item?.stockists || [];
        if (matchedStockists.length === 0) {
          groups.unmatched = groups.unmatched || [];
          groups.unmatched.push({ line });
          continue;
        }
        for (const matchedStockist of matchedStockists) {
          const label = matchedStockist.name || matchedStockist.id;
          if (matchedStockist.id) ids[label] = matchedStockist.id;
          groups[label] = groups[label] || [];
          groups[label].push({
            line,
            medicine: {
              name: item.medicineName,
              _id: item.medicineId,
            },
            available: true,
            quantity: line.qty,
          });
        }
      }

      setResult(groups);
      setGroupIds(ids);
      setDemandId(data.originalDemandId || null);
      // persist to localStorage so the results survive refreshes (no TTL)
      try {
        localStorage.setItem(
          SAVE_KEY,
          JSON.stringify({
            groups,
            demandId: data.originalDemandId || null,
            groupIds: ids,
            sentGroups: {},
            createdAt: Date.now(),
          }),
        );
      } catch (e) {
        console.warn("Could not save demand to localStorage", e);
      }
    } catch (e) {
      console.error(e);
      setError("Could not create demand. See console.");
    } finally {
      setLoading(false);
    }
  };

  const persistSent = (next) => {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
      localStorage.setItem(SAVE_KEY, JSON.stringify({ ...raw, sentGroups: next }));
    } catch {
      // ignore storage errors
    }
  };

  // POST /api/demand/:id/send — the stockist only sees the demand after this.
  const sendToGroup = async (label) => {
    const stockistId = groupIds[label];
    if (!demandId || !stockistId) {
      setSendError("This demand can no longer be sent. Create it again.");
      return;
    }
    setSendingGroup(label);
    setSendError(null);
    try {
      await fetchJson(`/demand/${demandId}/send`, {
        method: "POST",
        body: JSON.stringify({ stockistId }),
      });
      setSentGroups((prev) => {
        const next = { ...prev, [label]: true };
        persistSent(next);
        return next;
      });
    } catch (e) {
      if (e?.status === 409) {
        // already sent to this stockist
        setSentGroups((prev) => {
          const next = { ...prev, [label]: true };
          persistSent(next);
          return next;
        });
      } else {
        setSendError(e?.message || "Could not send the demand.");
      }
    } finally {
      setSendingGroup(null);
    }
  };

  const sendToAll = async () => {
    for (const label of Object.keys(result || {})) {
      if (label === "unmatched" || sentGroups[label]) continue;
      await sendToGroup(label);
    }
  };

  const filledCount = lines.filter((l) => l.name.trim()).length;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <PageHeader
        title="Create Demand"
        subtitle="Add medicines and quantity"
        right={
          <Link
            to="/instant-demand"
            className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors"
          >
            Quick lookup
          </Link>
        }
      />
      <div className="mx-auto max-w-2xl px-4 py-6 sm:py-10">
        <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Medicines</h2>
            <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-700">
              {filledCount} item{filledCount !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="space-y-3">
            {lines.map((line, index) => {
              const suggestions =
                focusedLineId === line.id ? getSuggestions(line.name) : [];
              return (
                <div
                  key={line.id}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-wide text-cyan-600">
                      ITEM {index + 1}
                    </span>
                    {lines.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeLine(line.id)}
                        className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                        title="Remove item"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>

                  <div className="relative">
                    <div
                      className={`flex items-center gap-3 rounded-xl border-2 bg-white px-3 py-3 transition-colors ${
                        focusedLineId === line.id
                          ? "border-cyan-400"
                          : "border-slate-200"
                      }`}
                    >
                      <MedicineIcon size={22} />
                      <input
                        value={line.name}
                        onChange={(e) =>
                          updateLine(line.id, { name: e.target.value })
                        }
                        onFocus={() => setFocusedLineId(line.id)}
                        onBlur={() =>
                          setTimeout(() => setFocusedLineId(null), 150)
                        }
                        placeholder="Enter medicine name"
                        className="w-full bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none"
                        autoComplete="off"
                      />
                    </div>

                    {suggestions.length > 0 && (
                      <div className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                        {suggestions.map((sug, idx) => (
                          <button
                            type="button"
                            key={`${line.id}-${idx}`}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              updateLine(line.id, { name: sug });
                              setFocusedLineId(null);
                            }}
                            className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-700 ${
                              idx !== suggestions.length - 1
                                ? "border-b border-slate-100"
                                : ""
                            }`}
                          >
                            <MedicineIcon size={20} />
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-600">
                      Quantity
                    </span>
                    <div className="flex items-center overflow-hidden rounded-xl border-2 border-slate-200 bg-white">
                      <button
                        type="button"
                        onClick={() => changeQty(line.id, -1)}
                        className="flex h-10 w-10 items-center justify-center bg-sky-100 text-sky-700 transition-colors hover:bg-sky-200"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={line.qty}
                        onChange={(e) =>
                          updateLine(line.id, {
                            qty: e.target.value === "" ? "" : Number(e.target.value),
                          })
                        }
                        onBlur={() =>
                          updateLine(line.id, {
                            qty: Math.max(1, Number(line.qty) || 1),
                          })
                        }
                        className="h-10 w-16 bg-white text-center font-extrabold text-slate-900 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={() => changeQty(line.id, 1)}
                        className="flex h-10 w-10 items-center justify-center bg-sky-100 text-sky-700 transition-colors hover:bg-sky-200"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={addLine}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50 py-3 text-sm font-bold text-sky-700 transition-colors hover:bg-sky-100"
          >
            <Plus size={18} />
            Add another medicine
          </button>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700">
              <AlertTriangle size={16} />
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={createDemand}
            disabled={loading}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 py-3.5 text-base font-extrabold text-white shadow-md transition hover:shadow-lg disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Processing...
              </>
            ) : (
              <>
                <CheckCircle2 size={18} />
                Create Demand
              </>
            )}
          </button>
        </div>

        {result && (
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <CheckCircle2 size={20} />
              </div>
              <h3 className="flex-1 text-lg font-bold text-slate-900">
                Demand Preview
              </h3>
              {Object.keys(result).some(
                (g) => g !== "unmatched" && !sentGroups[g],
              ) && (
                <button
                  type="button"
                  onClick={sendToAll}
                  disabled={!!sendingGroup}
                  className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow hover:shadow-md disabled:opacity-60"
                >
                  Send to all
                </button>
              )}
            </div>
            {sendError && (
              <div className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
                {sendError}
              </div>
            )}

            {Object.keys(result).length === 0 ? (
              <div className="py-10 text-center text-slate-500">
                <MedicineIcon size={48} className="mx-auto mb-3 opacity-60" />
                <p>No results to display</p>
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(result).map(([group, items]) => {
                  const phone =
                    group !== "unmatched"
                      ? stockists.find(
                          (st) => st.name === group || st.title === group,
                        )?.phone
                      : null;
                  return (
                    <div
                      key={group}
                      className="rounded-2xl bg-slate-50 p-3"
                    >
                      <div className="mb-2 flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                            group === "unmatched"
                              ? "bg-red-100 text-red-600"
                              : "bg-sky-100 text-sky-700"
                          }`}
                        >
                          {group === "unmatched" ? (
                            <AlertTriangle size={16} />
                          ) : (
                            String(group).charAt(0).toUpperCase()
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-bold text-slate-900">
                            {group === "unmatched"
                              ? "Not Available"
                              : group}
                          </div>
                          <div className="text-xs text-slate-500">
                            {items.length} item{items.length !== 1 ? "s" : ""}
                          </div>
                        </div>
                        {group !== "unmatched" &&
                          (sentGroups[group] ? (
                            <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700">
                              <CheckCircle2 size={13} /> Sent
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => sendToGroup(group)}
                              disabled={sendingGroup === group}
                              className="flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-60"
                            >
                              <Send size={13} />
                              {sendingGroup === group ? "Sending..." : "Send"}
                            </button>
                          ))}
                        {phone && (
                          <a
                            href={`tel:${phone}`}
                            className="flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-200"
                          >
                            <Phone size={13} />
                            {phone}
                          </a>
                        )}
                      </div>
                      <div className="space-y-2">
                        {items.map((it, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 rounded-xl bg-white p-3"
                          >
                            <MedicineIcon size={24} />
                            <div className="min-w-0 flex-1">
                              <div className="truncate font-semibold text-slate-900">
                                {it.line.name}
                              </div>
                              {it.medicine && (
                                <div className="truncate text-xs text-sky-600">
                                  Matches:{" "}
                                  {it.medicine.name ||
                                    it.medicine.title ||
                                    it.medicine.medicineName ||
                                    it.medicine._id}
                                </div>
                              )}
                            </div>
                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                              Qty: {it.line.qty}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
