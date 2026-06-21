import Link from "next/link";

export const metadata = {
  title: "Mentors | Next Level Gymnastics",
  description:
    "Our mentors are NCAA and elite gymnasts dedicated to guiding the next generation.",
};

export default function CoachesPage() {
  return (
    <>
      <section className="bg-[#0D1B2A] py-20 px-4 text-center">
        <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
          The Team
        </p>
        <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4">
          Our Mentors
        </h1>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Every mentor in our program has competed at the NCAA level or beyond.
          We match you personally — you won&apos;t be choosing from a public
          directory.
        </p>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="bg-gray-50 rounded-2xl p-12 border border-gray-100">
          <div className="w-16 h-16 bg-[#C9A84C]/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-[#C9A84C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-[#0D1B2A] mb-4">
            We Handle the Matching
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Rather than browsing a public directory, we personally match each
            athlete with the right mentor based on goals, discipline, level, and
            areas of focus.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Once matched, your family will receive a private link to your
            mentor&apos;s full profile — including their bio, credentials,
            specialty areas, and how to connect for your intro call.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold px-8 py-4 rounded-md transition-colors"
            >
              Sign Up to Get Matched
            </Link>
            <Link
              href="/contact"
              className="bg-[#0D1B2A] hover:bg-[#1B2D40] text-white font-semibold px-8 py-4 rounded-md transition-colors"
            >
              Ask a Question
            </Link>
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-6 text-left">
          {[
            { label: "Specialty areas", desc: "Artistic, rhythmic, acrobatic, tumbling, college recruiting, mental performance, and more." },
            { label: "Background checked", desc: "Every mentor completes a full background check and signs our code of conduct." },
            { label: "All levels welcome", desc: "From recreational gymnasts to national-level competitors — we have mentors for every stage." },
          ].map((item) => (
            <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
              <div className="w-6 h-1 bg-[#C9A84C] mb-3 rounded-full" />
              <p className="font-bold text-[#0D1B2A] mb-2">{item.label}</p>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
