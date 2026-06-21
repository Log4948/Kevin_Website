"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // TODO: wire to Supabase auth
    setTimeout(() => {
      setLoading(false);
      window.location.href = "/mentor/dashboard";
    }, 1000);
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <span className="text-[#0D1B2A] font-bold text-xl">
              Next Level <span className="text-[#C9A84C]">Gymnastics</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-[#0D1B2A] mb-2">Mentor Login</h1>
          <p className="text-gray-500 text-sm">
            Access your mentor profile and dashboard.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                Email Address
              </label>
              <input
                required
                type="email"
                autoComplete="email"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                Password
              </label>
              <input
                required
                type="password"
                autoComplete="current-password"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C9A84C] hover:bg-[#E8C96A] disabled:opacity-60 text-[#0D1B2A] font-semibold py-3 rounded-md transition-colors"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-gray-400 text-xs mt-6">
            Not a mentor yet?{" "}
            <Link href="/contact" className="text-[#C9A84C] hover:underline">
              Apply to join the program.
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
