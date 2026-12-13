import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Bell, CheckCircle2, Truck, Inbox, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { fetchJson } from "./config/api";
import { normalizeRole } from "./utils/adEligibility";

const POLL_MS = 30000;

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

const itemsText = (items = []) =>
  items
    .slice(0, 3)
    .map((i) => `${i.name} ×${i.qty || 1}`)
    .join(", ") + (items.length > 3 ? ` +${items.length - 3} more` : "");

// Notifications are derived from the demand endpoints (no extra backend):
//  - medical owner: GET /api/demand?ownerId=  -> a stockist accepted / dispatched
//  - stockist:      GET /api/demand?stockistId= -> a new demand was sent to you
const buildOwner = (demands) => {
  const out = [];
  for (const d of demands) {
    for (const sd of d.supplierDemands || []) {
      const who = sd.stockistName || "A stockist";
      const summary = itemsText(sd.items);
      if (
        sd.acceptedAt &&
        ["accepted", "dispatched", "completed"].includes(sd.status)
      ) {
        out.push({
          key: `${sd._id}:accepted`,
          kind: "accepted",
          title: `${who} accepted your demand`,
          sub: summary,
          at: sd.acceptedAt,
        });
      }
      if (sd.dispatchedAt && ["dispatched", "completed"].includes(sd.status)) {
        out.push({
          key: `${sd._id}:dispatched`,
          kind: "dispatched",
          title: `${who} dispatched your order`,
          sub: summary,
          at: sd.dispatchedAt,
        });
      }
    }
  }
  return out;
};

const buildStockist = (demands) =>
  demands
    .filter((d) => d.status === "sent")
    .map((d) => ({
      key: `${d._id}:sent`,
      kind: "new",
      title: `New demand from ${d.purchaserName || "a medical owner"}`,
      sub: itemsText(d.items),
      at: d.sentAt || d.createdAt,
    }));

const KIND = {
  accepted: { Icon: CheckCircle2, cls: "bg-emerald-100 text-emerald-600" },
  dispatched: { Icon: Truck, cls: "bg-blue-100 text-blue-600" },
  new: { Icon: Inbox, cls: "bg-amber-100 text-amber-600" },
};

export default function DemandNotificationButton() {
  // Re-render on navigation so the button appears right after login.
  const location = useLocation();
  const user = readUser();
  const role = normalizeRole(user?.role);
  const userId = user?._id || user?.id;
  const isStockist = role === "stockist";
  const isOwner = role === "medical_owner" || role === "user";
  const enabled = Boolean(userId) && (isStockist || isOwner);

  const storageKey = `demand_notif_read_${role}_${userId}`;
  const [items, setItems] = useState([]);
  const [readKeys, setReadKeys] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!enabled) return;
    try {
      setReadKeys(JSON.parse(localStorage.getItem(storageKey) || "[]"));
    } catch {
      setReadKeys([]);
    }
  }, [enabled, storageKey]);

  const load = useCallback(async () => {
    try {
      const res = await fetchJson(
        isStockist
          ? `/demand?stockistId=${encodeURIComponent(userId)}`
          : `/demand?ownerId=${encodeURIComponent(userId)}`,
      );
      const list = Array.isArray(res?.data) ? res.data : [];
      const built = isStockist ? buildStockist(list) : buildOwner(list);
      built.sort((a, b) => new Date(b.at) - new Date(a.at));
      setItems(built.slice(0, 30));
    } catch {
      // keep the previous list if a poll fails
    }
  }, [isStockist, userId]);

  useEffect(() => {
    if (!enabled) return undefined;
    load();
    const timer = window.setInterval(() => {
      if (!document.hidden) load();
    }, POLL_MS);
    return () => window.clearInterval(timer);
  }, [enabled, load]);

  const unread = useMemo(
    () => items.filter((i) => !readKeys.includes(i.key)).length,
    [items, readKeys],
  );

  if (!enabled) return null;

  const markAllRead = () => {
    const next = [...new Set([...readKeys, ...items.map((i) => i.key)])];
    setReadKeys(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="fixed right-[4.5rem] top-5 z-40 sm:right-[13rem]">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          if (!open) load();
        }}
        aria-label="Demand notifications"
        className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg ring-1 ring-slate-200 transition hover:scale-105"
      >
        <Inbox size={18} />
        {unread > 0 && (
          <span className="absolute -right-1.5 -top-1.5 min-w-5 rounded-full bg-rose-500 px-1.5 py-0.5 text-center text-[10px] font-bold leading-4 text-white ring-2 ring-white">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-gradient-to-r from-slate-900 to-cyan-800 px-4 py-3 text-white">
            <div className="flex items-center gap-2 font-bold">
              <Bell size={16} /> Demand updates
            </div>
            <div className="flex items-center gap-2">
              {unread > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-xs font-semibold text-cyan-200 hover:text-white"
                >
                  Mark all read
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded-full p-1 hover:bg-white/15"
              >
                <X size={16} />
              </button>
            </div>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {items.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-slate-400">
                No updates yet
              </p>
            ) : (
              items.map((n) => {
                const { Icon, cls } = KIND[n.kind] || KIND.new;
                const isUnread = !readKeys.includes(n.key);
                return (
                  <div
                    key={n.key}
                    className={`flex gap-3 border-b border-slate-50 px-4 py-3 ${
                      isUnread ? "bg-cyan-50/60" : ""
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${cls}`}
                    >
                      <Icon size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900">
                        {n.title}
                      </p>
                      <p className="truncate text-xs text-slate-500">{n.sub}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {new Date(n.at).toLocaleString()}
                      </p>
                    </div>
                    {isUnread && (
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-500" />
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
