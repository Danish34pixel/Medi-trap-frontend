import React, { useEffect, useRef, useState } from "react";
import { MapPin, X } from "lucide-react";
import { apiUrl } from "./config/api";
import { useLocation } from "react-router-dom";
import { canViewAds } from "./utils/adEligibility";

const CLOSE_AFTER_SECONDS = 5;
const TWO_HOURS = 2 * 60 * 60 * 1000;
const COOLDOWN_KEY_PREFIX = "meditrap_ad_cooldowns_";

function getUserKey(user) {
  return String(user?._id || user?.id || user?.email || "unknown").trim();
}

function getCooldowns(userKey) {
  try {
    const stored = localStorage.getItem(`${COOLDOWN_KEY_PREFIX}${userKey}`);
    const parsed = stored ? JSON.parse(stored) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveCooldown(userKey, adId) {
  const cooldowns = getCooldowns(userKey);
  cooldowns[adId] = Date.now();
  localStorage.setItem(
    `${COOLDOWN_KEY_PREFIX}${userKey}`,
    JSON.stringify(cooldowns),
  );
}

export default function AdModal() {
  const location = useLocation();
  const [ad, setAd] = useState(null);
  const [canClose, setCanClose] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const activeAdRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "null");
        if (!canViewAds(user?.role)) return;
        const userKey = getUserKey(user);
        const cooldowns = getCooldowns(userKey);
        const token = localStorage.getItem("token");
        const response = await fetch(apiUrl("/ads/active"), {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (!response.ok) return;
        const result = await response.json();
        const eligibleAds = (result.data || []).filter((item) => {
          const lastClosedAt = Number(cooldowns[item._id]);
          return (
            !lastClosedAt ||
            Number.isNaN(lastClosedAt) ||
            Date.now() - lastClosedAt >= TWO_HOURS
          );
        });
        if (mounted && !activeAdRef.current && eligibleAds.length) {
          const nextAd = eligibleAds[0];
          setAd(nextAd);
          activeAdRef.current = { ad: nextAd, userKey };
          setCanClose(false);
          setElapsed(0);
          setImageFailed(false);
        }
      } catch (error) {
        console.warn("Ads are unavailable:", error.message);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!ad) return undefined;
    const timer = window.setInterval(() => {
      setElapsed((value) => {
        if (value + 1 >= CLOSE_AFTER_SECONDS) setCanClose(true);
        return value + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [ad]);

  const closeAd = () => {
    if (!ad || !canClose) return;
    const activeAd = activeAdRef.current;
    if (activeAd?.ad?._id === ad._id) {
      saveCooldown(activeAd.userKey, ad._id);
    }
    activeAdRef.current = null;
    setAd(null);
  };

  if (!ad) return null;
  const secondsLeft = Math.max(0, CLOSE_AFTER_SECONDS - elapsed);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Advertisement"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl safe-area-inset-bottom">
        <div className="relative h-60 bg-gradient-to-br from-slate-900 to-cyan-800">
          {imageFailed || !ad.image ? (
            <div className="flex h-full items-center justify-center text-sm text-white/60">
              Image unavailable
            </div>
          ) : (
            <img
              src={ad.image}
              alt={ad.title}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
          <button
            type="button"
            onClick={closeAd}
            disabled={!canClose}
            aria-label="Close advertisement"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-sm font-bold text-slate-800 shadow disabled:cursor-not-allowed"
          >
            {canClose ? <X size={18} /> : secondsLeft}
          </button>
          <h2 className="absolute inset-x-5 bottom-4 text-2xl font-bold leading-snug text-white drop-shadow">
            {ad.title}
          </h2>
        </div>
        <div className="p-6">
          <p className="max-h-40 overflow-y-auto whitespace-pre-wrap text-[15px] leading-7 text-slate-600">
            {ad.description}
          </p>
          {(ad.stockists || []).length > 0 && (
            <div className="mt-5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
                <MapPin size={14} className="text-cyan-600" />
                Available at
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {ad.stockists.map((stockist) => (
                  <span
                    key={stockist._id || stockist}
                    className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-800"
                  >
                    {stockist.name || stockist.contactPerson || "Stockist"}
                  </span>
                ))}
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={closeAd}
            disabled={!canClose}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-md transition enabled:hover:shadow-lg disabled:from-slate-300 disabled:to-slate-400"
          >
            {canClose ? "Continue" : `You can close in ${secondsLeft}s`}
          </button>
        </div>
      </div>
    </div>
  );
}
