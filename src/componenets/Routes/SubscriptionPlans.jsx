import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, CheckCircle2 } from "lucide-react";
import { fetchJson, postJson } from "../config/api";
import { logout } from "../utils/authFlow";

// Plan selection + Razorpay checkout for medical retailers and purchasers.
// Prices come from GET /api/payment/plans (single source of truth in the
// backend). The backend creates the order and verifies the signature; this
// page never sees the Razorpay secret.

const RAZORPAY_SRC = "https://checkout.razorpay.com/v1/checkout.js";
const NO_COOKIES = { credentials: "omit" };

function loadRazorpay() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = RAZORPAY_SRC;
    s.onload = () => resolve(true);
    s.onerror = () => reject(new Error("Could not load Razorpay checkout"));
    document.body.appendChild(s);
  });
}

// Public Key ID only (never a secret). The backend's key is authoritative: the
// order was created with it, so if the two ever differ we use the backend's.
function checkoutKey(backendKey) {
  const envKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
  if (envKey && backendKey && envKey !== backendKey) {
    console.warn("VITE_RAZORPAY_KEY_ID differs from the backend key; using the backend key.");
    return backendKey;
  }
  return envKey || backendKey;
}

function readUser() {
  try {
    const raw = JSON.parse(localStorage.getItem("user") || "null");
    return raw && raw.user ? raw.user : raw;
  } catch (e) {
    return null;
  }
}

const BADGE = { quarterly: "Popular", half_yearly: "Best value" };

export default function SubscriptionPlans() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [selected, setSelected] = useState("quarterly");
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const user = readUser();
  const role = String(user?.role || localStorage.getItem("role") || "").toLowerCase();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/", { replace: true });
      return;
    }
    fetchJson("/api/payment/plans")
      .then((d) => setPlans(d.plans || []))
      .catch(() => setError("Could not load plans. Please refresh."))
      .finally(() => setLoading(false));
  }, [navigate]);

  // `status` is what the backend reported after it confirmed the payment with
  // Razorpay; the browser callback alone never decides anything.
  const afterPayment = async (status) => {
    try {
      if (user) {
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...user,
            accountStatus: status?.accountStatus || "active",
            subscriptionPlan: status?.subscriptionPlan ?? user.subscriptionPlan,
            subscriptionEndDate: status?.subscriptionEndDate ?? user.subscriptionEndDate,
          })
        );
      }
    } catch (e) {}

    // Purchasers choose stockists at signup; that request waits until payment.
    let next = null;
    if (role === "purchaser") {
      try {
        const raw = localStorage.getItem("pendingPurchasingCardPayload");
        if (raw) {
          const reqJson = await postJson("/api/purchasing-card/request", JSON.parse(raw), NO_COOKIES);
          if (reqJson?.requestId) localStorage.setItem("pendingPurchasingRequestId", reqJson.requestId);
          localStorage.removeItem("pendingPurchasingCardPayload");
          next = "/purchasermiddle";
        }
      } catch (e) {
        // payment succeeded; don't block on the card request
      }
      if (!next) next = user?._id ? `/purchaser/${user._id}` : "/purchaserLogin";
    } else {
      next = "/medical-middle";
    }
    setDone(true);
    setTimeout(() => navigate(next, { replace: true }), 1500);
  };

  const pay = async () => {
    setError("");
    setPaying(true);
    try {
      await loadRazorpay();
      const order = await postJson("/api/payment/create-order", { planKey: selected }, NO_COOKIES);
      let settled = false;
      const rzp = new window.Razorpay({
        key: checkoutKey(order.keyId),
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "MediTrap",
        description: `${order.plan.label} subscription`,
        prefill: { name: user?.ownerName || user?.fullName || "", email: user?.email || "", contact: user?.contactNo || "" },
        theme: { color: "#4f46e5" },
        modal: {
          ondismiss: () => {
            // Closing checkout without paying (or after a callback, which sets its own state).
            if (!settled) setError("Payment cancelled. You have not been charged.");
            setPaying(false);
          },
        },
        handler: async (resp) => {
          settled = true;
          setError("");
          try {
            const status = await postJson("/api/payment/verify", resp, NO_COOKIES);
            await afterPayment(status);
          } catch (e) {
            setError(
              (e?.body?.retryable
                ? "Your payment is still being confirmed. "
                : "Payment received but verification failed. ") +
                "Do not pay again - refresh this page in a minute or contact support with payment id " +
                (resp.razorpay_payment_id || "")
            );
            setPaying(false);
          }
        },
      });
      rzp.on("payment.failed", (r) => {
        settled = true;
        setError(r?.error?.description || "Payment failed. Please try again.");
        setPaying(false);
      });
      rzp.open();
    } catch (e) {
      setError(e.message || "Could not start payment");
      setPaying(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl p-8">
        {done ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto mb-3" />
            <h1 className="text-xl font-bold text-slate-800">Payment successful</h1>
            <p className="text-sm text-slate-500 mt-1">Redirecting...</p>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-slate-800 mb-1">Choose your plan</h1>
            <p className="text-sm text-slate-500 mb-6">
              Pay once to activate your MediTrap account. Access starts right after payment.
            </p>

            {loading ? (
              <Loader2 className="w-8 h-8 animate-spin text-blue-500 mx-auto my-8" />
            ) : (
              <div className="space-y-3">
                {plans.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setSelected(p.key)}
                    className={`w-full flex items-center justify-between rounded-xl border-2 px-4 py-4 text-left transition ${
                      selected === p.key ? "border-indigo-500 bg-indigo-50" : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span>
                      <span className="font-semibold text-slate-800">{p.label}</span>
                      {BADGE[p.key] && (
                        <span className="ml-2 text-xs font-bold text-indigo-600 bg-indigo-100 rounded-full px-2 py-0.5">
                          {BADGE[p.key]}
                        </span>
                      )}
                      <span className="block text-xs text-slate-500">{p.durationInDays} days access</span>
                    </span>
                    <span className="text-xl font-bold text-slate-800">&#8377;{p.rupees}</span>
                  </button>
                ))}
              </div>
            )}

            {error && <p className="text-sm text-red-600 mt-4">{error}</p>}

            <button
              onClick={pay}
              disabled={paying || loading || !plans.length}
              className="w-full mt-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-600 disabled:opacity-60"
            >
              {paying ? "Processing..." : "Pay now"}
            </button>
            <button onClick={() => logout(navigate)} className="w-full mt-3 text-sm text-slate-500 hover:text-slate-700">
              Log out
            </button>
          </>
        )}
      </div>
    </div>
  );
}
