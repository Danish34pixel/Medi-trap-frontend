import React, { useEffect, useState } from "react";
import { fetchJson, API_BASE } from "../config/api";

// Dates are Indian calendar dates, whatever the device's time zone.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const istDate = (value, dayOffset = 0) => {
  const d = new Date(new Date(value).getTime() + 330 * 60000 + dayOffset * 86400000);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

const Row = ({ label, value }) => (
  <div className="flex justify-between gap-4 py-1.5 border-b border-gray-100 last:border-0">
    <span className="text-gray-600">{label}</span>
    <span className="font-bold text-gray-900 text-right">{value}</span>
  </div>
);

// The signed-in stockist's own billing. Renders nothing for other accounts.
export default function StockistBillingCard() {
  const [billing, setBilling] = useState(null);

  useEffect(() => {
    let live = true;
    fetchJson("/api/stockist/me/billing")
      .then((res) => live && setBilling(res))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const data = billing?.data;
  if (!data?.maintenanceRequired) return null;

  const inFreePeriod = data.freeUntil && new Date(data.freeUntil) > new Date();
  const notYetCharged = data.newPolicy && !data.lastMaintenancePaidAt && data.firstPaymentDate;
  const { credit } = data;

  return (
    <div className="mx-4 my-3 bg-white rounded-3xl p-6 shadow-lg border-2 border-purple-100 text-sm">
      <h3 className="font-black text-gray-900 text-lg mb-2">Billing</h3>
      <Row label="Registration fee" value={data.registrationFee === 0 ? "FREE" : "Paid"} />
      {inFreePeriod && <Row label="Free maintenance until" value={istDate(data.freeUntil, -1)} />}
      <Row label="Monthly maintenance" value={`₹${data.maintenanceFee}/month`} />
      {notYetCharged ? (
        <Row label="First payment" value={istDate(data.firstPaymentDate)} />
      ) : (
        data.maintenanceNextDueDate && <Row label="Next payment" value={istDate(data.maintenanceNextDueDate)} />
      )}
      {credit && (
        <>
          <Row label="Registration credit remaining" value={`₹${credit.remaining} of ₹${credit.total}`} />
          {credit.schedule.map((e) => (
            <Row key={e.date} label={`₹${e.amount} from credit`} value={`${istDate(e.date)}${e.applied ? " (used)" : ""}`} />
          ))}
          {credit.state === "on_hold" && (
            <p className="mt-2 text-gray-600">
              Your credit is on hold and your current auto-pay is unchanged. Please contact support.
            </p>
          )}
        </>
      )}
      {billing.paymentToken && (
        <button
          type="button"
          onClick={() => window.location.assign(`${API_BASE}/api/stockist-payment/checkout#t=${encodeURIComponent(billing.paymentToken)}`)}
          className="mt-4 w-full py-3 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold"
        >
          Set up auto-pay
        </button>
      )}
    </div>
  );
}
