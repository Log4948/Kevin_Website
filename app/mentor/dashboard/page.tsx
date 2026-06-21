"use client";

import { useState } from "react";

const SPECIALTIES = [
  "Parallel Bars", "High Bar", "Floor Exercise", "Vault", "Pommel Horse",
  "Rings", "Balance Beam", "Uneven Bars", "Mental Performance",
  "Nutrition", "College Recruiting", "Competition Prep", "Injury Recovery",
  "Strength & Conditioning", "Tumbling", "Rhythmic",
];

// Placeholder — replace with real session data from Supabase
const mockMentor = {
  name: "Alex Carter",
  title: "NCAA All-American | University of Michigan",
  email: "alex@example.com",
  bio: "Alex competed for four years at the University of Michigan, earning All-American honors on parallel bars and high bar.",
  specialties: ["Parallel Bars", "High Bar", "Mental Performance"],
  location: "Central Time (Iowa / Remote)",
  availability: "Weekday evenings & Saturday mornings",
  rates: "Contact for rates",
  trialSession: true,
};

export default function MentorDashboardPage() {
  const [tab, setTab] = useState<"profile" | "bio">("profile");
  const [saved, setSaved] = useState(false);
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>(
    mockMentor.specialties
  );
  const [bio, setBio] = useState(mockMentor.bio);

  function toggleSpecialty(s: string) {
    setSelectedSpecialties((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  }

  function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: save to Supabase
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-1">
            Mentor Portal
          </p>
          <h1 className="text-3xl font-bold text-[#0D1B2A]">Welcome, {mockMentor.name}</h1>
          <p className="text-gray-500 mt-1">{mockMentor.email}</p>
        </div>
        <button
          onClick={() => (window.location.href = "/login")}
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors border border-gray-200 px-4 py-2 rounded-md"
        >
          Sign Out
        </button>
      </div>

      {/* Info banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg px-5 py-4 mb-8 text-sm text-blue-800">
        Your profile is <strong>unlisted</strong> — it&apos;s only visible to people with your direct link. Update your info below and hit Save to keep your profile current.
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
        {(["profile", "bio"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors ${
              tab === t
                ? "bg-white text-[#0D1B2A] shadow-sm"
                : "text-gray-500 hover:text-[#0D1B2A]"
            }`}
          >
            {t === "profile" ? "Profile Details" : "Bio & Credentials"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {tab === "profile" && (
          <>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">Display Name *</label>
                <input
                  required
                  type="text"
                  defaultValue={mockMentor.name}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">Title / School *</label>
                <input
                  required
                  type="text"
                  defaultValue={mockMentor.title}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="e.g. NCAA All-American | University of Iowa"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">Location / Time Zone *</label>
                <input
                  required
                  type="text"
                  defaultValue={mockMentor.location}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">General Availability</label>
                <input
                  type="text"
                  defaultValue={mockMentor.availability}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="e.g. Weekday evenings, Saturday mornings"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#0D1B2A] mb-1">Session Rates</label>
                <input
                  type="text"
                  defaultValue={mockMentor.rates}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                  placeholder="e.g. Intro call: Free | 60 min session: $75"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked={mockMentor.trialSession}
                  className="h-4 w-4 accent-[#C9A84C]"
                />
                <span className="text-sm font-medium text-[#0D1B2A]">
                  Offer a free intro / trial discovery call
                </span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0D1B2A] mb-3">
                Specialty Areas
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SPECIALTIES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleSpecialty(s)}
                    className={`text-left text-xs font-medium px-3 py-2.5 rounded-lg border transition-colors ${
                      selectedSpecialties.includes(s)
                        ? "bg-[#0D1B2A] text-white border-[#0D1B2A]"
                        : "bg-white text-gray-700 border-gray-200 hover:border-[#C9A84C]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                Introduction Video URL
              </label>
              <input
                type="url"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                placeholder="https://youtube.com/embed/..."
              />
              <p className="text-xs text-gray-400 mt-1">
                Use a YouTube embed URL for best results.
              </p>
            </div>
          </>
        )}

        {tab === "bio" && (
          <>
            <div>
              <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                Full Bio *
              </label>
              <textarea
                required
                rows={7}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C] resize-none"
                placeholder="Write your bio here. Share your gymnastics background, what level you competed at, what you specialize in mentoring, and what athletes can expect from sessions with you."
              />
              <p className="text-xs text-gray-400 mt-1">{bio.length} characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                Credentials & Certifications
              </label>
              <textarea
                rows={5}
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C] resize-none"
                defaultValue="NCAA Division I All-American — Parallel Bars\nBig Ten Conference Champion\nUSA Gymnastics Junior National Team Alumnus\nUSAG Safe Sport Certified"
                placeholder="One credential per line"
              />
              <p className="text-xs text-gray-400 mt-1">Enter one credential per line.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0D1B2A] mb-1">
                Profile Photo URL
              </label>
              <input
                type="url"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]"
                placeholder="https://..."
              />
              <p className="text-xs text-gray-400 mt-1">
                Direct image link. We recommend a professional headshot.
              </p>
            </div>
          </>
        )}

        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold px-8 py-3 rounded-md transition-colors"
          >
            Save Changes
          </button>
          {saved && (
            <span className="text-green-600 text-sm font-medium">
              ✓ Changes saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
