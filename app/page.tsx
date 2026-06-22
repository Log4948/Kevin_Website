import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/app/config/images";
import FadeIn from "@/app/components/FadeIn";
import AnimatedStats from "@/app/components/AnimatedStats";
import VideoHero from "@/app/components/VideoHero";

const pillars = [
  {
    title: "Elite Mentors",
    desc: "NCAA athletes and gymnastics alumni who know what it takes to compete at the highest level.",
  },
  {
    title: "Personalized Matching",
    desc: "We match each gymnast with a mentor based on goals, discipline, level, and personality.",
  },
  {
    title: "Safe & Structured",
    desc: "Every mentorship is conducted safely. All sign-ups require parental consent. Youth protection is our standard.",
  },
  {
    title: "Holistic Development",
    desc: "Mental performance, nutrition, competition prep, skill development — mentors guide the whole athlete.",
  },
];

const testimonials = [
  {
    quote:
      "Having a mentor who actually competed in college changed everything for my daughter. She went from doubting herself to placing at regionals. The guidance was unlike anything her regular coach could offer.",
    name: "Sarah M.",
    role: "Parent of a Level 8 gymnast",
    initial: "S",
  },
  {
    quote:
      "I mentor two athletes through Next Level and it's genuinely one of the most rewarding things I do. Watching them grow — not just in gymnastics but in confidence — is exactly why I wanted to give back.",
    name: "Jordan T.",
    role: "NCAA Gymnast, University of Iowa",
    initial: "J",
  },
  {
    quote:
      "We were in a smaller gym with limited access to elite coaching. This program bridged that gap completely. My son now has a real relationship with someone who has been exactly where he wants to go.",
    name: "Marcus L.",
    role: "Parent of a competitive gymnast",
    initial: "M",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero — YouTube clip 12:45–13:00 on loop */}
      <VideoHero videoId="vm5HFeBo4ZA" startSeconds={765} endSeconds={780} fallbackImage={siteImages.homeHero}>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="hero-tag text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-4">
            A 501(c)(3) Non-Profit Mentorship Program
          </p>
          <h1 className="hero-title text-white text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Reach Your{" "}
            <span className="text-[#C9A84C]">Next Level</span>
          </h1>
          <p className="hero-subtitle text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            NCAA and elite gymnasts mentoring the next generation — helping
            young athletes grow in skill, mindset, and confidence.
          </p>
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold px-8 py-4 rounded-md text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-[#C9A84C]/30 hover:shadow-xl"
            >
              Get Matched with a Mentor
            </Link>
            <Link
              href="/donate"
              className="border border-white/50 hover:border-white text-white font-semibold px-8 py-4 rounded-md text-base transition-all duration-200 hover:scale-105 active:scale-95 hover:bg-white/10"
            >
              Support the Mission
            </Link>
          </div>
        </div>

        <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <div className="scroll-line w-px h-10 bg-white/40" />
          <p className="text-white/40 text-xs uppercase tracking-widest">Scroll</p>
        </div>
      </VideoHero>

      {/* Stats bar */}
      <AnimatedStats />

      {/* What We Do */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
              What We Do
            </p>
            <h2 className="text-4xl font-bold text-[#0D1B2A] mb-6 leading-tight">
              Elite mentorship,<br />built for gymnasts.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Next Level Gymnastics pairs young gymnasts with NCAA athletes and
              elite alumni who have been exactly where they are. Whether your
              athlete is working on mental performance, competition prep, new
              skills, or planning for college — we match them with the right
              mentor.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              This isn&apos;t generic coaching. It&apos;s a real relationship with someone
              who has lived the experience and can guide from the inside.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[#0D1B2A] font-semibold border-b-2 border-[#C9A84C] hover:text-[#C9A84C] transition-colors pb-1"
            >
              Our Story & Mission →
            </Link>
          </FadeIn>
          <FadeIn direction="right">
            <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={siteImages.homeWhatWeDo}
                alt="Gymnast on rings"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Four pillars */}
      <section className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
              Why Next Level
            </p>
            <h2 className="text-4xl font-bold text-[#0D1B2A]">
              Everything your athlete needs.
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-10 h-1 bg-[#C9A84C] mb-4 rounded-full" />
                  <h3 className="font-bold text-[#0D1B2A] text-lg mb-3">{p.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
              Real Impact
            </p>
            <h2 className="text-4xl font-bold text-[#0D1B2A]">
              Heard from our community.
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.12}>
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                  <div className="text-[#C9A84C] text-4xl font-serif leading-none mb-4">
                    &ldquo;
                  </div>
                  <p className="text-gray-600 leading-relaxed flex-1 mb-6 text-sm">
                    {t.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0D1B2A] flex items-center justify-center text-[#C9A84C] font-bold text-sm shrink-0">
                      {t.initial}
                    </div>
                    <div>
                      <p className="font-semibold text-[#0D1B2A] text-sm">{t.name}</p>
                      <p className="text-gray-400 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Photo grid / impact section */}
      <section className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <div className="grid grid-cols-2 gap-4 h-[480px]">
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={siteImages.homeGridLeft}
                  alt="Gymnast performing before a crowd"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative rounded-xl overflow-hidden mt-8 shadow-lg">
                <Image
                  src={siteImages.homeGridRight}
                  alt="Gymnast handstand"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="right">
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
              The Experience
            </p>
            <h2 className="text-4xl font-bold text-[#0D1B2A] mb-6 leading-tight">
              More than coaching.<br />A real connection.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Every mentor in our program has competed at the collegiate level
              or beyond. They understand the pressure, the dedication, and the
              sacrifices — because they&apos;ve made them too.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              We start simple: a short intro discovery call where you can ask
              questions, share goals, and see if it&apos;s the right fit. No
              commitment required.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#0D1B2A] hover:bg-[#1B2D40] text-white font-semibold px-8 py-4 rounded-md text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            >
              Get in Touch
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Donation Push */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0D1B2A] via-[#0F2235] to-[#0D1B2A]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
                Support the Program
              </p>
              <h2 className="text-4xl font-bold text-white mb-5 leading-tight">
                Help us reach more athletes.
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-4">
                As a non-profit, we rely on donations to keep mentorship free
                for families. Every dollar goes directly to the program — mentor
                matching, resources, and youth safety compliance.
              </p>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Your donation is 100% tax-deductible. We&apos;re a registered
                501(c)(3) organization.
              </p>
              <Link
                href="/donate"
                className="inline-block bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-bold px-8 py-4 rounded-md text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-[#C9A84C]/30 hover:shadow-xl"
              >
                Donate to Next Level →
              </Link>
            </FadeIn>

            <FadeIn direction="right" delay={0.1}>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors duration-300">
                <p className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
                  Your donation funds:
                </p>
                <div className="space-y-4">
                  {[
                    { amt: "$25", desc: "One mentor-mentee session's resources" },
                    { amt: "$50", desc: "One month of mentorship for a gymnast" },
                    { amt: "$100", desc: "A full semester of program access" },
                    { amt: "$250", desc: "One athlete's complete program year" },
                  ].map((item) => (
                    <div key={item.amt} className="flex items-center gap-4">
                      <div className="text-[#C9A84C] font-bold w-14 text-sm shrink-0">
                        {item.amt}
                      </div>
                      <div className="flex-1 h-px bg-white/10" />
                      <p className="text-white/60 text-sm text-right max-w-[180px]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 flex gap-6 text-center">
                  <div className="flex-1">
                    <p className="text-white font-bold text-sm">501(c)(3)</p>
                    <p className="text-white/40 text-xs">Tax-deductible</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-bold text-sm">Secure</p>
                    <p className="text-white/40 text-xs">via PayPal</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-bold text-sm">Receipt</p>
                    <p className="text-white/40 text-xs">Emailed to you</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-28 overflow-hidden">
        <Image
          src={siteImages.homeCtaBanner}
          alt="Gymnast on parallel bars"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/90 via-[#0D1B2A]/75 to-[#0D1B2A]/60" />
        <FadeIn className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h2 className="text-white text-4xl sm:text-5xl font-bold mb-6">
            Ready to reach the next level?
          </h2>
          <p className="text-white/70 text-lg mb-10">
            Sign up today. Mentee sign-ups are free and require parental
            consent. We handle the matching — you focus on gymnastics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold px-10 py-4 rounded-md text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-[#C9A84C]/30 hover:shadow-xl"
            >
              Sign Up Now
            </Link>
            <Link
              href="/donate"
              className="border border-white/40 hover:border-white text-white font-semibold px-10 py-4 rounded-md text-base transition-all duration-200 hover:scale-105 active:scale-95 hover:bg-white/10"
            >
              Donate
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
