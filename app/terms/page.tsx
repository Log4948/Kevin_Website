import Link from "next/link";

export const metadata = {
  title: "Terms of Use | Next Level Gymnastics",
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-[#0D1B2A] py-16 px-4 text-center">
        <h1 className="text-white text-4xl font-bold mb-3">Terms of Use</h1>
        <p className="text-white/60 text-sm">Last updated: June 2026</p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <p className="text-gray-600 leading-relaxed mb-8">
          By accessing or using the Next Level Gymnastics website and program,
          you agree to be bound by these Terms of Use. If you do not agree,
          please do not use our site or services.
        </p>

        {[
          {
            title: "1. Program Eligibility",
            body: `Participation in the Next Level Gymnastics mentorship program is open to gymnasts of any level. Athletes under the age of 18 must have a parent or legal guardian provide consent on their behalf before participating. Next Level Gymnastics reserves the right to deny or end participation at its discretion.`,
          },
          {
            title: "2. Parental Consent for Minors",
            body: `No one-on-one mentoring contact will occur with any participant under 18 without a signed parental or guardian consent form on file. Submission of the sign-up form by a parent or guardian constitutes electronic consent. This consent may be revoked at any time in writing.`,
          },
          {
            title: "3. Mentor Code of Conduct",
            body: `All mentors agree to maintain professional conduct at all times. This includes maintaining appropriate communication boundaries, adhering to remote-only session standards, completing required background checks and Safe Sport training, and promptly reporting any safety concerns. Violations may result in immediate removal from the program.`,
          },
          {
            title: "4. Not a Professional Service",
            body: `Next Level Gymnastics is a mentorship program, not a licensed coaching, medical, psychological, or nutritional service. Nothing shared during mentorship sessions should be construed as professional medical, legal, or clinical advice. Participants should consult licensed professionals for such matters.`,
          },
          {
            title: "5. No Guarantee of Results",
            body: `We do not guarantee specific outcomes from the mentorship program. Results vary based on individual effort, commitment, and circumstances.`,
          },
          {
            title: "6. Intellectual Property",
            body: `All content on this website — including text, images, and design — is the property of Next Level Gymnastics unless otherwise noted. You may not reproduce or distribute content without written permission.`,
          },
          {
            title: "7. Limitation of Liability",
            body: `Next Level Gymnastics and its staff, mentors, and volunteers are not liable for any indirect, incidental, or consequential damages arising from use of the program or this website. Our total liability is limited to the amount paid for services, if any.`,
          },
          {
            title: "8. Changes to Terms",
            body: `We reserve the right to modify these Terms at any time. Continued use of our services after changes are posted constitutes acceptance of the revised Terms.`,
          },
          {
            title: "9. Governing Law",
            body: `These Terms are governed by the laws of the State of Iowa. Any disputes arising from these Terms shall be resolved in the courts of Iowa.`,
          },
        ].map((s) => (
          <div key={s.title} className="mb-8">
            <h2 className="text-lg font-bold text-[#0D1B2A] mb-3">{s.title}</h2>
            <p className="text-gray-600 leading-relaxed">{s.body}</p>
          </div>
        ))}

        <div className="mt-10 pt-6 border-t border-gray-200 text-sm text-gray-500">
          Questions? <Link href="/contact" className="text-[#C9A84C] hover:underline">Contact us.</Link>
        </div>
      </section>
    </>
  );
}
