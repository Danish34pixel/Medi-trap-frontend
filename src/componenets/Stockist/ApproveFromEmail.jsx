import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchJson } from "../config/api";

const BASE = "/api/purchasing-card/approve-email";

const describeError = (err) =>
  err.status === 401 || err.status === 403
    ? "Sign in as the invited stockist, then open the link in your email again."
    : err.status === 404
      ? "This link is not valid for the signed-in stockist account."
      : err.message || "Something went wrong. Please try again.";

const post = (path, token) =>
  fetchJson(path, { method: "POST", body: JSON.stringify({ token }) });

// Target of the link in the approval email. Opening it only shows the request;
// nothing is approved until the signed-in stockist presses the button.
export default function ApproveFromEmail() {
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const [request, setRequest] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    let active = true;
    post(`${BASE}/preview`, token)
      .then((res) => active && setRequest(res.data))
      .catch((err) => active && setMessage(describeError(err)))
      .finally(() => active && setBusy(false));
    return () => {
      active = false;
    };
  }, [token]);

  const approve = async () => {
    setBusy(true);
    try {
      const res = await post(BASE, token);
      setMessage(res.message);
      setRequest(null);
    } catch (err) {
      setMessage(describeError(err));
    } finally {
      setBusy(false);
    }
  };

  const closed =
    request &&
    (request.alreadyApproved
      ? "You have already approved this request."
      : request.linkUsed
        ? "This approval link has already been used."
        : request.status !== "pending"
          ? "This request is no longer pending."
          : "");

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="text-xl font-semibold text-slate-800">
          Purchasing card approval
        </h1>
        {busy && <p className="mt-4 text-slate-500">Please wait…</p>}
        {message && <p className="mt-4 text-slate-700">{message}</p>}
        {request && (
          <>
            <p className="mt-4 text-slate-700">
              <strong>{request.requesterName || "A purchaser"}</strong>
              {request.requesterEmail ? ` (${request.requesterEmail})` : ""} asked
              you to verify their purchasing card request.
            </p>
            {closed ? (
              <p className="mt-4 text-slate-500">{closed}</p>
            ) : (
              <button
                type="button"
                onClick={approve}
                disabled={busy}
                className="mt-6 w-full rounded-lg bg-teal-600 py-2 text-white disabled:opacity-60"
              >
                Approve request
              </button>
            )}
          </>
        )}
        <Link to="/stockist-login" className="mt-6 block text-center text-sm text-slate-500">
          Stockist sign in
        </Link>
      </div>
    </main>
  );
}
