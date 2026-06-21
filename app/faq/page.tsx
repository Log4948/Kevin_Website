"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    q: "Is Next Level Gymnastics free for athletes?",
    a: "The sign-up and matching process is completely free. Individual mentor session rates vary by mentor and are disclosed before any commitment is made. Many mentors offer a free intro discovery call.",
  },
  {
    q: "What age athletes do you work with?",
    a: "We work with gymnasts of all ages. Athletes under 18 require a parent or legal guardian to complete and sign the consent form. We do not allow one-on-one contact with a mentor until consent is on file.",
  },
  {
    q: "How does the matching process work?",
    a: "After you submit a sign-up form, our team reviews your athlete's goals, discipline, level, and focus areas. We identify the best-fit mentor from our network and send both parties an introduction. You'll then connect for a free discovery call to confirm the fit before committing.",
  },
  {
    q: "Can I choose my own mentor?",
    a: "We handle matching personally rather than offering a public directory. This ensures thoughtful, compatible matches and protects our mentors' privacy. If a match isn't the right fit after the discovery call, we'll find another option.",
  },
  {
    q: "Are sessions in person?",
    a: "All sessions are conducted remotely via video call or phone unless a separate in-person agreement has been explicitly arranged and consented to by the parent or guardian. This is our standard safety protocol.",
  },
  {
    q: "What is the background check process for mentors?",
    a: "Every mentor completes a full background check through a third-party screening provider before joining the program. They also complete USAG Safe Sport training and sign our code of conduct.",
  },
  {
    q: "What if the mentorship isn't working out?",
    a: "Either party can end the mentorship relationship at any time by notifying our team. We'll work to find a better fit if the athlete would like to continue with a different mentor.",
  },
  {
    q: "How do sessions work logistically?",
    a: "After your intro discovery call, you'll work directly with your mentor to schedule regular sessions based on your mutual availability. Sessions are typically 30–60 minutes via video call. Frequency is flexible.",
  },
  {
    q: "My athlete is a college gymnast. Can they still participate?",
    a: "Yes — mentorship can benefit athletes at any stage, including active college athletes working on performance, mental skills, or life after gymnastics. Contact us to discuss eligibility.",
  },
  {
    q: "I'm an NCAA gymnast. How do I become a mentor?",
    a: "We'd love to have you. Please use the Contact page and select 'Interested in Becoming a Mentor.' We'll reach out with next steps including the background check and onboarding process.",
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <section className="bg-[#0D1B2A] py-16 px-4 text-center">
        <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
          Questions & Answers
        </p>
        <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4">FAQ</h1>
        <p className="text-white/70 text-lg max-w-xl mx-auto">
          Common questions about Next Level Gymnastics. Don&apos;t see your answer?{" "}
          <Link href="/contact" className="text-[#C9A84C] hover:underline">
            Contact us.
          </Link>
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-[#0D1B2A] pr-4">{faq.q}</span>
                <span className={`text-[#C9A84C] text-lg flex-shrink-0 transition-transform ${open === i ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gray-50 rounded-xl p-8 text-center border border-gray-100">
          <p className="font-bold text-[#0D1B2A] mb-2">Still have questions?</p>
          <p className="text-gray-600 mb-6">Our team usually responds within one business day.</p>
          <Link
            href="/contact"
            className="bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold px-8 py-3 rounded-md transition-colors inline-block"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
