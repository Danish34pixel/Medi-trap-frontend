import React, { useEffect, useRef, useState } from "react";
import { Building2, Loader2, Phone, Search, Store, X } from "lucide-react";
import { fetchJson } from "../config/api";
import MedicineIcon from "../ui/MedicineIcon";
import { loadDirectory, MIN_QUERY, searchMarket } from "../utils/marketSearch";

const TYPES = [
  { key: "medicine", label: "Medicine", icon: MedicineIcon },
  { key: "company", label: "Company", icon: Building2 },
  { key: "supplier", label: "Supplier", icon: Store },
];
const PAGE = 20;
const MAX_NAMES = 6;

const Names = ({ names }) => (
  <div className="flex flex-wrap gap-2 mt-3">
    {names.slice(0, MAX_NAMES).map((name) => (
      <span key={name} className="max-w-full px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-sm font-semibold">
        {name}
      </span>
    ))}
    {names.length > MAX_NAMES && (
      <span className="py-1 text-sm font-semibold text-gray-600">+{names.length - MAX_NAMES} more</span>
    )}
  </div>
);

// Searches all of Meditrap, unlike the dashboard's own-stock search below it.
export default function StockistMarketSearch({ ownId }) {
  const [type, setType] = useState("medicine");
  const [query, setQuery] = useState("");
  const [state, setState] = useState({ status: "idle" });
  const [visible, setVisible] = useState(PAGE);
  const [attempt, setAttempt] = useState(0);
  const directory = useRef(null);
  const term = query.trim();

  useEffect(() => {
    setVisible(PAGE);
    if (term.length < MIN_QUERY) {
      setState({ status: "idle" });
      return undefined;
    }
    let live = true;
    setState({ status: "loading" });
    const timer = setTimeout(async () => {
      try {
        // Loaded on the first search and then reused.
        directory.current ||= loadDirectory(fetchJson);
        const result = await searchMarket({
          directory: await directory.current,
          type,
          query: term,
          getJson: fetchJson,
        });
        if (live) setState({ status: "done", result });
      } catch {
        directory.current = null;
        if (live) setState({ status: "error" });
      }
    }, 300);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [term, type, attempt]);

  const { status, result } = state;
  const label = TYPES.find((t) => t.key === type).label.toLowerCase();

  return (
    <section
      aria-label="Search all of Meditrap"
      className="my-4 bg-white rounded-3xl shadow-lg border-2 border-violet-100 p-4 sm:p-6 [overflow-wrap:anywhere]"
    >
      <h2 className="text-lg font-black text-gray-900 mb-3">Search all of Meditrap</h2>
      <div className="flex flex-wrap gap-2 mb-3">
        {TYPES.map(({ key, label: text, icon: Icon }) => (
          <button
            key={key}
            type="button"
            aria-pressed={type === key}
            onClick={() => setType(key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-colors ${
              type === key ? "bg-violet-600 text-white" : "bg-violet-50 text-violet-700 hover:bg-violet-100"
            }`}
          >
            <Icon className={`w-4 h-4 ${Icon === MedicineIcon ? "bg-white rounded-full p-px" : ""}`} />
            {text}
          </button>
        ))}
      </div>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          value={query}
          maxLength={60}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={`Search by ${label} name`}
          placeholder={`Type a ${label} name`}
          className="w-full pl-12 pr-12 py-3.5 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-violet-200 focus:border-violet-400 outline-none font-semibold"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl text-gray-500 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div aria-live="polite">
        {status === "loading" && (
          <p className="mt-4 flex items-center gap-2 text-gray-600">
            <Loader2 className="w-4 h-4 animate-spin" /> Searching…
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-gray-700">
            Search didn’t work. Check your connection.{" "}
            <button type="button" onClick={() => setAttempt((n) => n + 1)} className="font-bold text-violet-700 underline">
              Try again
            </button>
          </p>
        )}
        {status === "done" && (
          <p className="mt-4 text-sm font-semibold text-gray-600">
            {result.suppliers.length
              ? `${result.suppliers.length} supplier${result.suppliers.length === 1 ? "" : "s"} found`
              : result.unlisted.length
                ? "No supplier lists this yet."
                : `No ${label} found for “${term}”.`}
            {result.tooMany && " There are more matches. Type more of the name to narrow them down."}
          </p>
        )}
      </div>

      {status === "done" && (
        <>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
            {result.suppliers.slice(0, visible).map((s) => (
              <li key={s._id} className="min-w-0 rounded-2xl border border-gray-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900">
                      {s.name}
                      {s._id === String(ownId) && <span className="ml-2 text-sm text-violet-700">(You)</span>}
                    </h3>
                    {s.city && <p className="text-sm text-gray-600">{s.city}</p>}
                    {s.phone && <p className="text-sm text-gray-600">{s.phone}</p>}
                  </div>
                  {s.phone && s._id !== String(ownId) && (
                    <a
                      href={`tel:${s.phone}`}
                      aria-label={`Call ${s.name}`}
                      className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold"
                    >
                      <Phone size={16} /> Call
                    </a>
                  )}
                </div>
                {s.matches.length > 0 && <Names names={s.matches} />}
              </li>
            ))}
          </ul>
          {result.suppliers.length > visible && (
            <button
              type="button"
              onClick={() => setVisible((n) => n + PAGE)}
              className="mt-4 w-full py-3 rounded-2xl bg-violet-50 hover:bg-violet-100 text-violet-700 font-bold"
            >
              Show more suppliers
            </button>
          )}
          {result.unlisted.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-semibold text-gray-600">On Meditrap, but with no supplier yet</p>
              <Names names={result.unlisted} />
            </div>
          )}
        </>
      )}
    </section>
  );
}
