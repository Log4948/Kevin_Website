import Link from "next/link";

export const metadata = {
  title: "Youth Safety | Next Level Gymnastics",
  description:
    "Next Level Gymnastics is committed to the safety and protection of all youth athletes. Read our Youth Safety Policy.",
};

export default function SafetyPage() {
  return (
    <>
      <section className="bg-[#0D1B2A] py-16 px-4 text-center">
        <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
          Our Commitment
        </p>
        <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4">Youth Safety</h1>
        <p className="text-white/70 text-lg max-w-xl mx-auto">
          The protection of every young athlete in our program is our highest priority — not a checkbox.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-amber-900">
          <p className="font-bold text-lg mb-2">Age Policy & Parental Consent</p>
          <p className="leading-relaxed">
            All mentee participants under the age of 18 must have a parent or legal guardian provide signed consent
            before any one-on-one contact with a mentor occurs. This is an absolute requirement — no exceptions.
            Consent is collected via our <Link href="/signup" className="underline font-semibold">Sign Up form</Link>.
          </p>
        </div>

        {[
          {
            title: "Mentor Screening",
            body: "Every mentor undergoes a comprehensive background check conducted by a third-party screening service before being approved to participate. All mentors must also complete USA Gymnastics Safe Sport training and sign our Mentor Code of Conduct, which outlines acceptable communication, boundaries, and reporting responsibilities.",
          },
          {
            title: "Remote-Only Sessions",
            body: "All mentorship sessions are conducted remotely via video call or phone. In-person meetings are not permitted under this program unless explicitly arranged in writing and approved by a parent or guardian, the athlete, and Next Level Gymnastics staff. This policy protects both athletes and mentors.",
          },
          {
            title: "Communication Standards",
            body: "All communication between mentors and athletes must occur through approved channels. Direct private messaging on personal social media platforms is discouraged. Parents or guardians are encouraged to be present during sessions, particularly for younger athletes. Any communication that makes an athlete uncomfortable should be reported immediately.",
          },
          {
            title: "Reporting Concerns",
            body: "If you observe, experience, or suspect any behavior that violates our safety standards — including inappropriate communication, boundary violations, or any form of misconduct — please contact us immediately via the Contact page. All safety reports are treated with the highest priority and confidentiality.",
          },
          {
            title: "Mandatory Reporting",
            body: "Next Level Gymnastics staff and mentors are expected to report any suspicion of child abuse, neglect, or exploitation in accordance with applicable state and federal laws. We take this obligation seriously.",
          },
          {
            title: "USAG Safe Sport Alignment",
            body: "Our program aligns with the USA Gymnastics Safe Sport guidelines and the U.S. Center for SafeSport standards. We regularly review and update our policies to reflect best practices in youth athlete protection.",
          },
        ].map((section) => (
          <div key={section.title}>
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-3">{section.title}</h2>
            <p className="text-gray-600 leading-relaxed">{section.body}</p>
          </div>
        ))}

        <div className="border-t border-gray-200 pt-8">
          <p className="text-gray-500 text-sm">
            This policy was last updated June 2026. For questions about our safety standards, please{" "}
            <Link href="/contact" className="text-[#C9A84C] hover:underline">
              contact us
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
