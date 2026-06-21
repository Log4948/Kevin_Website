"use client";

import { useState } from "react";

// Replace with your PayPal account email or PayPal.me link
const PAYPAL_EMAIL = "donate@nextlevelgymnastics.org";

const PRESET_AMOUNTS = [25, 50, 100, 250];

export default function DonationWidget() {
  const [selected, setSelected] = useState<number>(50);
  const [custom, setCustom] = useState("");
  const [isMonthly, setIsMonthly] = useState(false);

  const finalAmount = custom ? parseInt(custom) || 0 : selected;

  const donateUrl =
    `https://www.paypal.com/donate?business=${encodeURIComponent(PAYPAL_EMAIL)}` +
    `&amount=${finalAmount}&currency_code=USD` +
    `&item_name=${encodeURIComponent(`Next Level Gymnastics${isMonthly ? " Monthly" : ""} Donation`)}`;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 sticky top-24">
      {/* One-time / Monthly toggle */}
      <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
        <button
          onClick={() => setIsMonthly(false)}
          className={`flex-1 py-2 rounded-md text-sm font-semibold transition-all ${
            !isMonthly ? "bg-white text-[#0D1B2A] shadow-sm" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          One-time
        </button>
        <button
          onClick={() => setIsMonthly(true)}
          className={`flex-1 py-2 rounded-md text-sm font-semibold transition-all ${
            isMonthly ? "bg-white text-[#0D1B2A] shadow-sm" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Monthly
        </button>
      </div>

      {isMonthly && (
        <p className="text-sm text-[#C9A84C] bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6 text-center">
          Monthly giving provides steady, year-round support for our athletes.
        </p>
      )}

      {/* Amount selection */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
        Choose an amount
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        {PRESET_AMOUNTS.map((amt) => (
          <button
            key={amt}
            onClick={() => {
              setSelected(amt);
              setCustom("");
            }}
            className={`py-3 rounded-lg text-sm font-bold transition-all border-2 ${
              !custom && selected === amt
                ? "bg-[#0D1B2A] text-white border-[#0D1B2A]"
                : "bg-white text-[#0D1B2A] border-gray-200 hover:border-[#0D1B2A]"
            }`}
          >
            ${amt}
          </button>
        ))}
      </div>

      {/* Custom amount input */}
      <div className="relative mb-8">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">
          $
        </span>
        <input
          type="number"
          min="1"
          placeholder="Custom amount"
          value={custom}
          onChange={(e) => {
            setCustom(e.target.value);
            setSelected(0);
          }}
          className="w-full border-2 border-gray-200 focus:border-[#0D1B2A] rounded-lg pl-8 pr-4 py-3 text-sm outline-none transition-colors"
        />
      </div>

      {/* Donate button */}
      <a
        href={finalAmount > 0 ? donateUrl : undefined}
        target="_blank"
        rel="noopener noreferrer"
        className={`block text-center font-semibold py-4 rounded-lg text-base transition-colors ${
          finalAmount > 0
            ? "bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] cursor-pointer"
            : "bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none"
        }`}
      >
        {isMonthly
          ? `Give $${finalAmount || "—"} / month`
          : `Donate $${finalAmount || "—"}`}{" "}
        via PayPal
      </a>

      <p className="text-center text-xs text-gray-400 mt-3">
        Secure payment via PayPal &nbsp;·&nbsp; 501(c)(3) tax-deductible
      </p>

      {/* Trust indicators */}
      <div className="flex justify-around mt-6 pt-6 border-t border-gray-100">
        <div className="text-center">
          <p className="text-[#0D1B2A] font-bold text-sm">501(c)(3)</p>
          <p className="text-gray-400 text-xs">Non-Profit</p>
        </div>
        <div className="w-px bg-gray-100" />
        <div className="text-center">
          <p className="text-[#0D1B2A] font-bold text-sm">Tax Receipt</p>
          <p className="text-gray-400 text-xs">Emailed to you</p>
        </div>
        <div className="w-px bg-gray-100" />
        <div className="text-center">
          <p className="text-[#0D1B2A] font-bold text-sm">Secure</p>
          <p className="text-gray-400 text-xs">via PayPal</p>
        </div>
      </div>
    </div>
  );
}
