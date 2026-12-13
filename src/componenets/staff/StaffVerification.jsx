import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Clock, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { apiUrl } from "../config/api";

export default function StaffVerification() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");
  const org = params.get("org");
  const [status, setStatus] = useState("pending");
  const [checking, setChecking] = useState(false);

  const check = useCallback(async () => {
    if (!id) return;
    setChecking(true);
    try {
      const res = await fetch(apiUrl(`/api/auth/staff-status/${id}`));
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.status) setStatus(data.status);
    } catch {
      /* keep current status */
    } finally {
      setChecking(false);
    }
  }, [id]);

  useEffect(() => {
    check();
    const t = setInterval(check, 15000);
    return () => clearInterval(t);
  }, [check]);

  const approved = status === "approved";
  const declined = status === "declined";
  const Icon = approved ? CheckCircle2 : declined ? XCircle : Clock;
  const tone = approved
    ? "bg-green-100 text-green-600"
    : declined
      ? "bg-red-100 text-red-600"
      : "bg-amber-100 text-amber-600";
  const title = approved ? "Account approved" : declined ? "Request declined" : "Under verification";
  const body = approved
    ? "Your organization has approved your account. You can log in now."
    : declined
      ? "Your organization declined this request. Please contact them."
      : `Your account is under process. ${org || "Your organization"} needs to approve it before you can log in.`;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 text-center">
        <div className={`mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full ${tone}`}>
          <Icon className="h-10 w-10" />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">{title}</h1>
        <p className="text-slate-500 mb-6">{body}</p>
        {!approved && !declined && (
          <button
            onClick={check}
            disabled={checking}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-purple-600"
          >
            {checking && <Loader2 className="h-4 w-4 animate-spin" />}
            {checking ? "Checking…" : "Check status"}
          </button>
        )}
        <button
          onClick={() => navigate("/staff-login")}
          className={`w-full rounded-xl py-3 font-semibold text-white ${approved ? "bg-green-600" : "bg-purple-600"}`}
        >
          {approved ? "Go to login" : "Back to login"}
        </button>
      </div>
    </div>
  );
}
