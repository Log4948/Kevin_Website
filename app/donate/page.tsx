import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DonationWidget from "./DonationWidget";
import { siteImages } from "@/app/config/images";

export const metadata: Metadata = {
  title: "Donate | Next Level Gymnastics",
  description:
    "Support Next Level Gymnastics — a 501(c)(3) non-profit mentorship program. Your donation funds free mentor matching and program resources for gymnasts who need it most.",
};

const impacts = [
  {
    amount: "$25",
    desc: "Covers materials and resources for one mentor-mentee session",
  },
  {
    amount: "$50",
    desc: "Sponsors one month of mentorship for a gymnast",
  },
  {
    amount: "$100",
    desc: "Provides a full semester of mentorship and program access",
  },
  {
    amount: "$250",
    desc: "Sponsors one athlete's complete program year",
  },
];

const breakdown = [
  {
    pct: "85%",
    label: "Program delivery",
    desc: "Mentor matching, session resources, and direct athlete support",
  },
  {
    pct: "10%",
    label: "Safety & compliance",
    desc: "Background checks, youth protection, and legal requirements",
  },
  {
    pct: "5%",
    label: "Operations",
    desc: "Website, communications, and administrative costs",
  },
];

const otherWays = [
  {
    title: "Become a Mentor",
    desc: "If you've competed at the NCAA level or beyond, give back by mentoring a young gymnast in our program.",
    cta: "Apply as a Mentor",
    href: "/contact",
  },
  {
    title: "Corporate Matching",
    desc: "Many employers match charitable donations. Check with your HR department to double your impact at no extra cost to you.",
    cta: "Get in Touch",
    href: "/contact",
  },
  {
    title: "Spread the Word",
    desc: "Share our mission with families, coaches, gyms, and athletic departments. Awareness is the first step to real impact.",
    cta: "Contact Us",
    href: "/contact",
  },
];

export default function DonatePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <Image
          src={siteImages.donateHero}
          alt="Gymnast on rings"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0D1B2A]/82" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-2">
            Make a Difference
          </p>
          <h1 className="text-white text-4xl sm:text-5xl font-bold mb-3">
            Invest in the Next Generation
          </h1>
          <p className="text-white/75 text-lg">
            Your gift funds free mentorship for gymnasts who need it most.
          </p>
        </div>
      </section>

      {/* Donation section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          {/* Left — impact info */}
          <div>
            <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6">
              Your impact, by the numbers
            </h2>
            <div className="space-y-3 mb-10">
              {impacts.map((item) => (
                <div
                  key={item.amount}
                  className="flex gap-4 items-center bg-gray-50 rounded-xl p-5 border border-gray-100"
                >
                  <div className="text-[#C9A84C] font-bold text-lg w-14 shrink-0">
                    {item.amount}
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-8 mb-8">
              <h3 className="font-bold text-[#0D1B2A] mb-5">
                How your donation is used
              </h3>
              <div className="space-y-4">
                {breakdown.map((b) => (
                  <div key={b.pct} className="flex gap-4 items-start">
                    <div className="text-[#C9A84C] font-bold text-sm w-10 shrink-0 pt-0.5">
                      {b.pct}
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D1B2A] text-sm">
                        {b.label}
                      </p>
                      <p className="text-gray-500 text-xs mt-0.5">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              Next Level Gymnastics is a registered 501(c)(3) non-profit
              organization. All donations are tax-deductible to the extent
              permitted by law. A tax receipt will be emailed following your
              donation.
            </p>
          </div>

          {/* Right — donation widget */}
          <DonationWidget />
        </div>
      </section>

      {/* Other ways to give */}
      <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
              Beyond Donations
            </p>
            <h2 className="text-3xl font-bold text-[#0D1B2A]">
              Other ways to support us
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {otherWays.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-7 border border-gray-100 shadow-sm"
              >
                <div className="w-8 h-1 bg-[#C9A84C] mb-4 rounded-full" />
                <h3 className="font-bold text-[#0D1B2A] text-lg mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  {item.desc}
                </p>
                <Link
                  href={item.href}
                  className="text-sm font-semibold text-[#0D1B2A] border-b border-[#C9A84C] hover:text-[#C9A84C] transition-colors pb-0.5"
                >
                  {item.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#0D1B2A]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-white/80 text-lg mb-2">
            Questions about donating or your tax receipt?
          </p>
          <Link
            href="/contact"
            className="text-[#C9A84C] font-semibold hover:underline"
          >
            Contact us →
          </Link>
        </div>
      </section>
    </>
  );
}
