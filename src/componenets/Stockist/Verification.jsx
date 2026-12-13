import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiUrl } from "../config/api";

const Verification = () => {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [message, setMessage] = useState(
    "Thanks for registering. Your documents are under verification. We will notify you once your account is approved."
  );

  useEffect(() => {
    let id = null;
    try {
      id = localStorage.getItem("pendingStockistId");
    } catch (e) {
      id = null;
    }
    if (!id) {
      setChecking(false);
      return;
    }

    let cancelled = false;
    const check = async () => {
      try {
        // Public status endpoint: a pending stockist has no token yet, so
        // the authenticated GET /api/stockist/:id would always 401.
        const res = await fetch(apiUrl(`/api/auth/status/${id}`));
        const json = await res.json().catch(() => ({}));
        if (res.ok && json && json.data) {
          const st = String(json.data.status || "").toLowerCase();
          if (json.data.approved === true || st === "approved") {
            // approved: cleanup and redirect to login
            try {
              localStorage.removeItem("pendingStockistId");
            } catch (e) {}
            navigate("/stockist-login", { replace: true });
            return;
          } else if (json.data.declined || st === "declined") {
            // declined: update message and stop polling
            setMessage("Document verification failed");
            setChecking(false);
            return;
          }
        }
      } catch (e) {
        // ignore network errors and continue polling
      }
      if (!cancelled) setTimeout(check, 3000);
    };

    check();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-6 rounded-xl shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-4">
          {message === "Document verification failed"
            ? "Verification Failed"
            : "Documents under verification"}
        </h1>
        <p className="text-gray-600 mb-4">{message}</p>
        {message !== "Document verification failed" && (
          <p className="text-sm text-gray-400">
            You can close this page and wait for an email or login later.
          </p>
        )}
      </div>
    </div>
  );
};

export default Verification;
