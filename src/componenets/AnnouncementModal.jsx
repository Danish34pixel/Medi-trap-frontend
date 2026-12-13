import React, { useEffect, useRef, useState } from "react";
import { Megaphone, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { apiUrl } from "./config/api";
import { canViewAds } from "./utils/adEligibility";

const THREE_HOURS = 3 * 60 * 60 * 1000;
const COOLDOWN_PREFIX = "meditrap_announcement_cooldowns_";

const userKey = (user) =>
  String(user?._id || user?.id || user?.email || "unknown");

function readCooldowns(key) {
  try {
    const value = JSON.parse(
      localStorage.getItem(`${COOLDOWN_PREFIX}${key}`) || "{}",
    );
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

function acknowledge(key, announcementId) {
  const cooldowns = readCooldowns(key);
  cooldowns[announcementId] = Date.now();
  localStorage.setItem(`${COOLDOWN_PREFIX}${key}`, JSON.stringify(cooldowns));
}

export default function AnnouncementModal() {
  const location = useLocation();
  const [announcement, setAnnouncement] = useState(null);
  const activeRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "null");
        if (!canViewAds(user?.role)) return;
        const key = userKey(user);
        const cooldowns = readCooldowns(key);
        const token = localStorage.getItem("token");
        const response = await fetch(apiUrl("/announcements/active"), {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (!response.ok) return;
        const result = await response.json();
        const next = (result.data || []).find((item) => {
          const acknowledgedAt = Number(cooldowns[item._id]);
          return (
            !acknowledgedAt ||
            Number.isNaN(acknowledgedAt) ||
            Date.now() - acknowledgedAt >= THREE_HOURS
          );
        });
        if (mounted && next && !activeRef.current) {
          activeRef.current = { id: next._id, key };
          setAnnouncement(next);
        }
      } catch (error) {
        console.warn("Announcements are unavailable:", error.message);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [location.pathname]);

  const close = () => {
    if (!announcement || !activeRef.current) return;
    acknowledge(activeRef.current.key, activeRef.current.id);
    activeRef.current = null;
    setAnnouncement(null);
  };

  if (!announcement) return null;
  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-slate-950/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Announcement"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative bg-gradient-to-br from-slate-900 via-cyan-800 to-blue-600 px-6 pb-8 pt-6 text-white">
          <button
            type="button"
            onClick={close}
            aria-label="Close announcement"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <X size={18} />
          </button>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 shadow-lg backdrop-blur">
            <Megaphone size={26} />
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-cyan-200">
            Announcement
          </p>
          <h2 className="mt-1 pr-8 text-2xl font-bold leading-snug">
            {announcement.title}
          </h2>
        </div>
        <div className="-mt-4 rounded-t-3xl bg-white px-6 pb-6 pt-6">
          <p className="max-h-64 overflow-y-auto whitespace-pre-wrap text-[15px] leading-7 text-slate-700">
            {announcement.message}
          </p>
          <button
            type="button"
            onClick={close}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
