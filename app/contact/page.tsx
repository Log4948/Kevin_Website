"use client";

import { useState } from "react";
import Link from "next/link";

const REASONS = [
  "General Question",
  "Interested in Becoming a Mentor",
  "Question About Sign-Up",
  "Safety Concern",
  "Partnership / Sponsorship",
  "Media Inquiry",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: fd.get("firstName"),
          lastName: fd.get("lastName"),
          email: fd.get("email"),
          reason: fd.get("reason"),
          message: fd.get("message"),
        }),
      });

      if (!res.ok) throw new Error("Server error");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="bg-[#0D1B2A] py-16 px-4 text-center">
        <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
          Reach Out
        </p>
        <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-white/70 text-lg max-w-xl mx-auto">
          Questions about the program, becoming a mentor, or anything else —
          we&apos;d love to hear from you.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left — info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0D1B2A]">Get in Touch</h2>

            <div className="space-y-5 text-sm text-gray-600">
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <p className="font-semibold text-[#0D1B2A] mb-1">Getting matched with a mentor?</p>
                <p className="mb-3">Use our full sign-up form for the fastest matching process — it gives us everything we need to find the right mentor for your athlete.</p>
                <Link
                  href="/signup"
                  className="inline-block bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold px-5 py-2.5 rounded-md transition-colors text-sm"
                >
                  Go to Sign Up →
                </Link>
              </div>

              <div>
                <p className="font-semibold text-[#0D1B2A]">Interested in becoming a mentor?</p>
                <p>Use the contact form and tell us about your gymnastics background. We&apos;d love to have you.</p>
              </div>
              <div>
                <p className="font-semibold text-[#0D1B2A]">Safety concerns</p>
                <p>All safety concerns are handled with highest priority. Describe your concern in the form and we will respond promptly.</p>
              </div>
              <div>
                <p className="font-semibold text-[#0D1B2A]">Response time</p>
                <p>We typically respond within 1–2 business days.</p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {submitted ? (
              <div className="text-center py-16">
                <div className="w-12 h-12 bg-[#C9A84C]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-[#C9A84C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="font-bold text-[#0D1B2A] text-lg mb-2">Message Sent!</p>
                <p className="text-gray-600">We&apos;ll get back to you within 1–2 business days.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0D1B2A] mb-1">First Name *</label>
                    <input
                      required
                      name="firstName"
                      type="text"
                      className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0D1B2A] mb-1">Last Name *</label>
                    <input
                      required
                      name="lastName"
                      type="text"
                      className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0D1B2A] mb-1">Email *</label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0D1B2A] mb-1">Reason for Contact</label>
                  <select
                    name="reason"
                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C] bg-white"
                  >
                    {REASONS.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0D1B2A] mb-1">Message *</label>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C] resize-none"
                  />
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#C9A84C] hover:bg-[#E8C96A] disabled:opacity-50 disabled:cursor-not-allowed text-[#0D1B2A] font-semibold py-3 rounded-md transition-colors"
                >
                  {submitting ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
