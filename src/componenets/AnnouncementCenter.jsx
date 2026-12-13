import React, { useEffect, useState } from "react";
import { Bell, ChevronLeft, Clock, ChevronRight, Megaphone, RefreshCw, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchJson, requestJson } from "./config/api";
import Card from "./ui/Card";

export default function AnnouncementCenter() {
  const navigate = useNavigate();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const result = await fetchJson("/announcements");
      setAnnouncements(result.data || []);
    } catch (loadError) {
      setError(loadError.message || "Unable to load announcements.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const unreadCount = announcements.filter((a) => !a.isRead).length;

  const openAnnouncement = async (item) => {
    setSelectedAnnouncement(item);
    if (!item.isRead) {
      try {
        await requestJson(`/announcements/${item._id}/read`, {
          method: "POST",
        });
        setAnnouncements((current) =>
          current.map((announcement) =>
            announcement._id === item._id
              ? { ...announcement, isRead: true }
              : announcement,
          ),
        );
      } catch (readError) {
        setError(readError.message || "Unable to mark announcement as read.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-800 to-blue-600 px-5 pb-10 pt-6 text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 h-32 w-32 rounded-full bg-cyan-300/10" />
        <div className="relative mx-auto flex max-w-3xl items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="rounded-full bg-white/15 p-2 hover:bg-white/25"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold">Announcements</h1>
            <p className="text-xs text-cyan-100">
              {unreadCount > 0
                ? `${unreadCount} unread update${unreadCount === 1 ? "" : "s"}`
                : "You're all caught up"}
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 shadow-lg backdrop-blur">
            <Megaphone size={24} />
          </div>
        </div>
      </header>
      <main className="relative z-10 mx-auto -mt-5 max-w-3xl space-y-4 px-5 pb-10 md:px-8">
        {loading ? (
          <Card>
            <p className="text-slate-500">Loading announcements...</p>
          </Card>
        ) : error ? (
          <Card>
            <p className="text-sm text-red-600">Unable to load announcements</p>
            <button
              type="button"
              onClick={load}
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white"
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </Card>
        ) : announcements.length === 0 ? (
          <Card>
            <div className="flex items-center gap-3 text-slate-500">
              <Bell size={20} />
              <p>No announcements available</p>
            </div>
          </Card>
        ) : (
          announcements.map((item) => (
            <button
              key={item._id}
              type="button"
              onClick={() => openAnnouncement(item)}
              className="group block w-full text-left"
            >
              <div
                className={`relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lg ${
                  item.isRead
                    ? "border-slate-100 bg-white"
                    : "border-cyan-200 bg-gradient-to-br from-cyan-50 via-white to-sky-50"
                }`}
              >
                {!item.isRead && (
                  <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-cyan-400 to-blue-600" />
                )}
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md ${
                      item.isRead
                        ? "bg-gradient-to-br from-cyan-100 to-sky-200 text-cyan-700"
                        : "bg-gradient-to-br from-cyan-500 to-blue-600 text-white"
                    }`}
                  >
                    <Megaphone size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2
                        className={`text-base text-slate-900 ${item.isRead ? "font-semibold" : "font-bold"}`}
                      >
                        {item.title}
                      </h2>
                      {!item.isRead && (
                        <span className="rounded-full bg-cyan-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                          New
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 line-clamp-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                      {item.message}
                    </p>
                    <p className="mt-3 text-xs font-medium text-slate-400">
                      {new Date(
                        item.releasedAt || item.createdAt,
                      ).toLocaleDateString(undefined, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <ChevronRight
                    size={20}
                    className="mt-3 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-cyan-600"
                  />
                </div>
              </div>
            </button>
          ))
        )}
      </main>
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Announcement details"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative bg-gradient-to-br from-slate-900 via-cyan-800 to-blue-600 px-6 pb-8 pt-6 text-white">
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                aria-label="Close announcement details"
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
                {selectedAnnouncement.title}
              </h2>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                <Clock size={12} />
                {new Date(
                  selectedAnnouncement.releasedAt ||
                    selectedAnnouncement.createdAt,
                ).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </span>
            </div>
            <div className="-mt-4 rounded-t-3xl bg-white px-6 pb-6 pt-6">
              <p className="max-h-72 overflow-y-auto whitespace-pre-wrap text-[15px] leading-7 text-slate-700">
                {selectedAnnouncement.message}
              </p>
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                className="mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
