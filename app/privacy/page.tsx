import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Next Level Gymnastics",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-[#0D1B2A] py-16 px-4 text-center">
        <h1 className="text-white text-4xl font-bold mb-3">Privacy Policy</h1>
        <p className="text-white/60 text-sm">Last updated: June 2026</p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto prose prose-gray max-w-none">
        <p className="text-gray-600 leading-relaxed">
          Next Level Gymnastics (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting
          the privacy of all individuals who interact with our website and
          program, especially minors. This Privacy Policy explains what
          information we collect, how we use it, and your rights regarding
          your personal data.
        </p>

        {[
          {
            title: "Information We Collect",
            body: `We collect information you provide directly to us when you:
• Complete our sign-up or contact forms (name, email, phone number, relationship to athlete, athlete information, goals)
• Communicate with us via email, text, or through our website
• Apply to become a mentor

We do not sell, rent, or share personal information with third parties for marketing purposes.`,
          },
          {
            title: "How We Use Your Information",
            body: `We use the information we collect to:
• Match athletes with appropriate mentors
• Communicate with parents, guardians, and athletes about the program
• Conduct background checks on mentor applicants (with their consent)
• Respond to inquiries and support requests
• Comply with legal obligations, including mandatory reporting requirements`,
          },
          {
            title: "Children's Privacy",
            body: `We take the privacy of minors seriously. We do not knowingly collect personal information from individuals under 13 without verified parental consent. For athletes under 18, all information is collected from and with the consent of a parent or legal guardian. If you believe we have collected information from a minor without proper consent, please contact us immediately.`,
          },
          {
            title: "Data Storage & Security",
            body: `Your information is stored securely and access is limited to authorized staff and service providers who need it to operate the program. We use industry-standard security practices to protect your data. However, no method of electronic storage or transmission is 100% secure.`,
          },
          {
            title: "Data Retention",
            body: `We retain personal information for as long as necessary to operate the program or as required by law. You may request deletion of your data at any time by contacting us.`,
          },
          {
            title: "Your Rights",
            body: `You have the right to access, correct, or delete your personal information at any time. To make a request, please use our Contact page. We will respond within 30 days.`,
          },
          {
            title: "Changes to This Policy",
            body: `We may update this Privacy Policy from time to time. We will notify registered users of significant changes via email. Continued use of our site after changes constitutes acceptance of the updated policy.`,
          },
          {
            title: "Contact",
            body: `For privacy-related questions or requests, please use our Contact page.`,
          },
        ].map((s) => (
          <div key={s.title} className="mt-8">
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-3">{s.title}</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{s.body}</p>
          </div>
        ))}

        <div className="mt-10 pt-6 border-t border-gray-200 text-sm text-gray-500">
          Questions? <Link href="/contact" className="text-[#C9A84C] hover:underline">Contact us.</Link>
        </div>
      </section>
    </>
  );
}
