"use client";

import { useState } from "react";
import Link from "next/link";

const LEVELS = [
  "Recreational / Beginner",
  "Xcel Program",
  "Level 1–3 (JO)",
  "Level 4–6 (JO)",
  "Level 7–10 (JO)",
  "Elite / National",
  "College / NCAA",
  "Post-Collegiate",
];

const FOCUS_AREAS = [
  "Mental Performance",
  "Nutrition",
  "Competition Prep",
  "New Skills / Skill Acquisition",
  "College Recruiting",
  "Injury Recovery / Return to Sport",
  "Strength & Conditioning",
  "Overall Performance",
];

const DISCIPLINES = [
  "Men's Artistic",
  "Women's Artistic",
  "Rhythmic",
  "Acrobatic",
  "Tumbling & Trampoline",
  "Aerobics",
];

export default function SignupPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [safetyConsent, setSafetyConsent] = useState(false);
  const [selectedFocus, setSelectedFocus] = useState<string[]>([]);

  function toggleFocus(area: string) {
    setSelectedFocus((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent || !safetyConsent) return;

    const fd = new FormData(e.currentTarget);

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentFirstName: fd.get("parentFirstName"),
          parentLastName: fd.get("parentLastName"),
          relationship: fd.get("relationship"),
          parentEmail: fd.get("parentEmail"),
          phone: fd.get("phone"),
          athleteFirstName: fd.get("athleteFirstName"),
          athleteLastName: fd.get("athleteLastName"),
          athleteAge: fd.get("athleteAge"),
          discipline: fd.get("discipline"),
          level: fd.get("level"),
          focusAreas: selectedFocus,
          goals: fd.get("goals"),
          collegeGoals: fd.get("collegeGoals"),
          additionalInfo: fd.get("additionalInfo"),
        }),
      });

      if (!res.ok) throw new Error("Server error");

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Something went wrong submitting your application. Please try again or contact us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-lg text-center">
          <div className="w-16 h-16 bg-[#C9A84C]/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-[#C9A84C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-[#0D1B2A] mb-4">
            Application Received!
          </h1>
          <p className="text-gray-600 leading-relaxed mb-6">
            Thank you for signing up with Next Level Gymnastics. Our team will
            review your application and reach out within 3–5 business days with
            your mentor match and next steps.
          </p>
          <Link
            href="/"
            className="inline-block bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold px-8 py-3 rounded-md transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="bg-[#0D1B2A] py-16 px-4 text-center">
        <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
          Get Matched
        </p>
        <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4">
          Sign Up
        </h1>
        <p className="text-white/70 text-lg max-w-xl mx-auto">
          Complete the form below to begin the mentor matching process. All
          fields marked with * are required. Parental or guardian consent is
          required for athletes under 18.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        {/* Age Policy Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg px-5 py-4 mb-10 text-sm text-blue-800">
          <p className="font-semibold mb-1">Age & Consent Policy</p>
          <p>
            All mentee participants under the age of 18 must have a
            parent or legal guardian complete and sign this form. No
            one-on-one contact between a mentor and mentee will occur
            until consent is confirmed. By submitting this form you agree
            to our{" "}
            <Link href="/safety" className="underline hover:text-blue-900">
              Youth Safety Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="underline hover:text-blue-900">
              Terms of Use
            </Link>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Parent / Guardian Section */}
          <div>
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-1">
              Parent / Guardian Information
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Required for athletes under 18. If the athlete is 18 or older,
              they may complete this section themselves.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  First Name *
                </label>
                <input
                  required
                  name="parentFirstName"
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="Jane"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Last Name *
                </label>
                <input
                  required
                  name="parentLastName"
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="Smith"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Relationship to Athlete *
                </label>
                <input
                  required
                  name="relationship"
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="Mother, Father, Guardian..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Email Address *
                </label>
                <input
                  required
                  name="parentEmail"
                  type="email"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="jane@email.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Phone Number *
                </label>
                <input
                  required
                  name="phone"
                  type="tel"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="(515) 000-0000"
                />
              </div>
            </div>
          </div>

          {/* Athlete Section */}
          <div>
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-1">
              Athlete Information
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Tell us about the gymnast we&apos;ll be matching.
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Athlete First Name *
                </label>
                <input
                  required
                  name="athleteFirstName"
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="Alex"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Athlete Last Name *
                </label>
                <input
                  required
                  name="athleteLastName"
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="Smith"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Athlete Age *
                </label>
                <input
                  required
                  name="athleteAge"
                  type="number"
                  min={5}
                  max={30}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="14"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Discipline *
                </label>
                <select
                  required
                  name="discipline"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C] bg-white"
                >
                  <option value="">Select discipline...</option>
                  {DISCIPLINES.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                  Current Level *
                </label>
                <select
                  required
                  name="level"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C] bg-white"
                >
                  <option value="">Select level...</option>
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Goals & Focus */}
          <div>
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-1">
              Goals & Focus Areas
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              This helps us match your athlete with the right mentor. Select all that apply.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {FOCUS_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => toggleFocus(area)}
                  className={`text-left text-xs font-medium px-3 py-2.5 rounded-lg border transition-colors ${
                    selectedFocus.includes(area)
                      ? "bg-[#0D1B2A] text-white border-[#0D1B2A]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-[#C9A84C]"
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>

            <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
              Athlete&apos;s Goals (in their own words) *
            </label>
            <textarea
              required
              name="goals"
              rows={4}
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C] resize-none"
              placeholder="Describe what your athlete hopes to achieve through this mentorship program. What are their short-term and long-term gymnastics goals?"
            />

            <div className="mt-4">
              <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                College Gymnastics Goals
              </label>
              <input
                name="collegeGoals"
                type="text"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                placeholder="e.g. Compete Division I, walk on at a state school, not sure yet..."
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                Anything else we should know?
              </label>
              <textarea
                name="additionalInfo"
                rows={3}
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C] resize-none"
                placeholder="Injuries, scheduling constraints, previous mentorship experience, etc."
              />
            </div>
          </div>

          {/* Consent Section */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 space-y-5">
            <h2 className="text-xl font-bold text-[#0D1B2A]">
              Parental Consent & Waiver
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Please read the following carefully. By checking the boxes below
              and submitting this form, the parent or legal guardian named
              above grants consent for their athlete to participate in the Next
              Level Gymnastics mentorship program and acknowledges the following:
            </p>
            <ul className="text-gray-600 text-sm space-y-2 list-disc list-inside">
              <li>All sessions are conducted via video call or phone — never in-person without separate written consent.</li>
              <li>Next Level Gymnastics staff may be present or copied on communications for safety purposes.</li>
              <li>Mentors are background-checked volunteers or paid professionals who agree to our code of conduct.</li>
              <li>All personal information is handled in accordance with our <Link href="/privacy" className="text-[#C9A84C] underline">Privacy Policy</Link>.</li>
              <li>This program is not a substitute for professional medical, psychological, or nutritional advice.</li>
              <li>Either party may end the mentorship relationship at any time.</li>
            </ul>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#C9A84C] flex-shrink-0"
              />
              <span className="text-sm text-gray-700">
                <strong>I consent</strong> — As the parent or legal guardian of the athlete named above, I give my informed consent for them to participate in the Next Level Gymnastics mentorship program and I have read and agree to the terms above. *
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                required
                checked={safetyConsent}
                onChange={(e) => setSafetyConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#C9A84C] flex-shrink-0"
              />
              <span className="text-sm text-gray-700">
                I have read the{" "}
                <Link href="/safety" className="text-[#C9A84C] underline">
                  Youth Safety Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="text-[#C9A84C] underline">
                  Terms of Use
                </Link>{" "}
                and agree on behalf of my athlete. *
              </span>
            </label>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-5 py-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={!consent || !safetyConsent || submitting}
            className="w-full bg-[#C9A84C] hover:bg-[#E8C96A] disabled:opacity-40 disabled:cursor-not-allowed text-[#0D1B2A] font-bold py-4 rounded-md transition-colors text-base"
          >
            {submitting ? "Submitting…" : "Submit Application"}
          </button>

          <p className="text-gray-400 text-xs text-center">
            By submitting you confirm all information is accurate. A member of our team will contact you within 3–5 business days.
          </p>
        </form>
      </section>
    </>
  );
}
