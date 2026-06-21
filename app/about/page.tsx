import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/app/config/images";

export const metadata = {
  title: "About | Next Level Gymnastics",
  description:
    "Our mission, story, and values — Next Level Gymnastics is a 501(c)(3) non-profit connecting NCAA gymnasts with the next generation of young athletes.",
};

const values = [
  {
    title: "Accessibility",
    desc: "Elite mentorship shouldn't be limited to athletes at well-resourced gyms. We remove barriers so every serious gymnast can access NCAA-level guidance.",
  },
  {
    title: "Safety First",
    desc: "Youth protection is non-negotiable. All mentee sign-ups require parental consent. All mentors pass background checks and adhere to our strict code of conduct.",
  },
  {
    title: "Whole Athlete",
    desc: "We mentor the whole athlete — skills, mindset, nutrition, competition prep, and life after gymnastics. Real development goes beyond the gym floor.",
  },
  {
    title: "Authentic Connection",
    desc: "We match carefully. A good mentor relationship is built on trust and genuine compatibility, not just scheduling convenience.",
  },
];

const steps = [
  {
    n: "01",
    title: "Submit a sign-up",
    desc: "A parent or guardian submits a sign-up form on behalf of their athlete — it takes under five minutes.",
  },
  {
    n: "02",
    title: "We review your goals",
    desc: "Our team reviews the athlete's goals, level, discipline, and personality to identify the right mentor.",
  },
  {
    n: "03",
    title: "We make the match",
    desc: "We introduce you to your mentor via a private profile link — no public browsing required.",
  },
  {
    n: "04",
    title: "Free intro call",
    desc: "You connect for a no-commitment discovery call. Ask questions, share goals, and see if it's a great fit.",
  },
  {
    n: "05",
    title: "Begin the journey",
    desc: "If it's the right match, schedule regular sessions and watch your athlete grow.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-72 flex items-center justify-center overflow-hidden">
        <Image
          src={siteImages.aboutHero}
          alt="Gymnast on rings"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0D1B2A]/80" />
        <div className="relative z-10 text-center px-4">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-2">
            Who We Are
          </p>
          <h1 className="text-white text-4xl sm:text-5xl font-bold">About Next Level</h1>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-6 text-center">
            Our Mission
          </p>
          <blockquote className="text-[#0D1B2A] text-2xl sm:text-3xl font-light leading-relaxed italic border-l-4 border-[#C9A84C] pl-8">
            &ldquo;To empower the next generation of gymnasts by connecting them
            with NCAA and elite athletes who provide mentorship, guidance, and
            authentic support — in a safe, structured, and inclusive
            environment.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
              Our Story
            </p>
            <h2 className="text-4xl font-bold text-[#0D1B2A] mb-6 leading-tight">
              Why we exist.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              Gymnastics is one of the most demanding sports in the world. The
              physical requirements are extraordinary — but the mental and
              emotional demands are just as significant. Young gymnasts face
              pressure, fear, burnout, and uncertainty about their futures with
              little support outside their immediate coaches and family.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              Next Level Gymnastics exists to change that. We believe every
              serious gymnast deserves access to someone who&apos;s been there —
              who knows what it feels like to train at 6am, compete under the
              lights, push through setbacks, and build a life around this sport.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We are a{" "}
              <strong className="text-[#0D1B2A]">
                501(c)(3) non-profit organization
              </strong>{" "}
              founded on the belief that the most powerful guidance comes from
              someone who has already walked the path.
            </p>
          </div>
          <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={siteImages.aboutStory}
              alt="Gymnast at competition"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
              What Drives Us
            </p>
            <h2 className="text-4xl font-bold text-[#0D1B2A]">
              Our core values.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-1 bg-[#C9A84C] mb-4 rounded-full" />
                <h3 className="font-bold text-[#0D1B2A] text-lg mb-3">
                  {v.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
          Who We Serve
        </p>
        <h2 className="text-3xl font-bold text-[#0D1B2A] mb-6">
          Every gymnast. Every level.
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-4">
          We serve gymnasts of all levels — from recreational athletes dreaming
          of their first competition to serious competitors with eyes on college
          scholarships. Every athlete deserves access to high-level mentorship
          regardless of their gym&apos;s resources or geographic location.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed">
          We also believe in protecting young athletes. All mentee sign-ups for
          athletes under 18 require signed parental or guardian consent before
          any one-on-one contact with a mentor. Our{" "}
          <Link href="/safety" className="text-[#0D1B2A] font-semibold border-b border-[#C9A84C] hover:text-[#C9A84C] transition-colors">
            Youth Safety Policy
          </Link>{" "}
          is core to everything we do.
        </p>
      </section>

      {/* How It Works */}
      <section className="bg-[#0D1B2A] py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-3">
              The Process
            </p>
            <h2 className="text-4xl font-bold text-white">How it works.</h2>
          </div>
          <div className="space-y-0">
            {steps.map((s) => (
              <div
                key={s.n}
                className="flex gap-6 items-start border-b border-white/10 py-7 last:border-0"
              >
                <div className="text-[#C9A84C] font-bold text-xl w-10 shrink-0 pt-0.5">
                  {s.n}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {s.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0D1B2A] mb-4">
            Be part of the mission.
          </h2>
          <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
            Whether you&apos;re a family looking for mentorship, a gymnast wanting
            to give back, or someone who wants to support the program
            financially — there&apos;s a place for you here.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/donate"
              className="bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold px-8 py-4 rounded-md transition-colors"
            >
              Donate to the Program
            </Link>
            <Link
              href="/signup"
              className="bg-[#0D1B2A] hover:bg-[#1B2D40] text-white font-semibold px-8 py-4 rounded-md transition-colors"
            >
              Sign Up as a Mentee
            </Link>
            <Link
              href="/contact"
              className="border border-gray-300 hover:border-[#0D1B2A] text-[#0D1B2A] font-semibold px-8 py-4 rounded-md transition-colors"
            >
              Become a Mentor
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
