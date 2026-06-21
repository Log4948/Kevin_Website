import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/app/config/images";

// noindex — these pages are unlisted, shared only via direct link
export const metadata = {
  robots: "noindex, nofollow",
};

// Sample mentor data — replace with database calls once Supabase is wired up
const mentors: Record<string, MentorData> = {
  "alex-carter": {
    name: "Alex Carter",
    title: "NCAA All-American | University of Michigan",
    photo: "https://images.unsplash.com/photo-1725381082437-c0b08fab794a?auto=format&fit=crop&w=800&q=80",
    videoUrl: "",
    bio: "Alex competed for four years at the University of Michigan, earning All-American honors on the parallel bars and high bar. Originally from Des Moines, Iowa, Alex went on to compete at the national level post-collegiately and now brings that experience directly to athletes looking to reach the next level. Alex specializes in helping gymnasts manage competition anxiety, refine technique on apparatus work, and navigate the college recruiting process.",
    credentials: [
      "NCAA Division I All-American — Parallel Bars",
      "Big Ten Conference Champion",
      "USA Gymnastics Junior National Team Alumnus",
      "USAG Safe Sport Certified",
    ],
    specialties: ["Parallel Bars", "High Bar", "Mental Performance", "College Recruiting"],
    location: "Central Time (Iowa / Remote)",
    availability: "Weekday evenings & Saturday mornings",
    rates: "Intro call: Free | Sessions: Contact for rates",
    trialSession: true,
  },

  "logan-mckeown": {
    name: "Logan McKeown",
    title: "NCAA Gymnast | University of Michigan",
    photo: siteImages.mentorLogan,
    videoUrl: "",
    bio: "Logan McKeown is a gymnast at the University of Michigan specializing in parallel bars and pommel horse. Born and raised in Austin, Texas, Logan graduated from Lake Travis High School in the top 2% of his class before earning his spot on Michigan's NCAA Division I program. As a junior national-level competitor, Logan qualified to the US Championships and finished 10th in the all-around and 5th on pommel horse at JO Nationals. At Michigan, he has posted scores above 14.000 on parallel bars and earned Academic All-Big Ten recognition — excelling on and off the floor. Logan is a Computer Science major and brings a detail-oriented, analytical mindset to his mentoring. Whether you're dialing in a specific skill, preparing for competition, or figuring out the college recruiting process, Logan has been through it and can help you navigate it.",
    credentials: [
      "NCAA Division I Gymnast — University of Michigan",
      "Academic All-Big Ten",
      "CGA Academic All-American",
      "2021 US Championship Qualifier — 6th Parallel Bars, 9th Pommel Horse",
      "2021 JO Nationals — 10th All-Around, 5th Pommel Horse",
      "7-time National Qualifier",
      "USAG Safe Sport Certified",
    ],
    specialties: ["Parallel Bars", "Pommel Horse", "College Recruiting", "Mental Performance"],
    location: "Central Time (Austin, TX / Ann Arbor, MI / Remote)",
    availability: "Flexible — contact to schedule",
    rates: "Intro call: Free | Sessions: Contact for rates",
    trialSession: true,
  },

  "kevin-chow": {
    name: "Kevin Chow",
    title: "National Champion | University of Michigan",
    photo: siteImages.mentorKevin,
    videoUrl: "",
    bio: "Kevin Chow is one of the most decorated junior pommel horse specialists in the country and a current NCAA gymnast at the University of Michigan. A native of West Des Moines, Iowa, Kevin graduated as Valedictorian of Valley High School's Class of 2023 — and brought that same dedication to his gymnastics career, becoming Pommel Horse National Champion in 2022 and earning National Silver Medals in 2021 and 2023. A 4-time Regional Champion, Kevin has built his elite foundation through relentless discipline and a deep technical understanding of the sport. At Michigan, he has competed on pommel horse at the highest collegiate level, posting a career-best 14.100. As a four-time Academic All-American and recipient of the Silver Cord Service Award, Kevin knows how to excel in the classroom and the gym. He mentors with the same precision and thoughtfulness that defines his gymnastics.",
    credentials: [
      "NCAA Division I Gymnast — University of Michigan",
      "National Pommel Horse Champion (2022)",
      "National Pommel Horse Silver Medalist (2021, 2023)",
      "4-time Regional Champion (2021–2023)",
      "Valedictorian — Valley High School, Class of 2023",
      "4-time Academic All-American",
      "Silver Cord Service Award",
      "USAG Safe Sport Certified",
    ],
    specialties: ["Pommel Horse", "Artistic Gymnastics", "Discipline & Mental Toughness", "College Recruiting"],
    location: "Central Time (Des Moines, IA / Ann Arbor, MI / Remote)",
    availability: "Flexible — contact to schedule",
    rates: "Intro call: Free | Sessions: Contact for rates",
    trialSession: true,
  },
};

type MentorData = {
  name: string;
  title: string;
  photo: string;
  videoUrl: string;
  bio: string;
  credentials: string[];
  specialties: string[];
  location: string;
  availability: string;
  rates: string;
  trialSession: boolean;
};

export default async function MentorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mentor = mentors[slug];

  if (!mentor) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Unlisted notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-10 text-sm text-amber-800 flex items-start gap-3">
        <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        <span>
          This profile is <strong>private and unlisted</strong>. It was shared with you directly by Next Level Gymnastics staff. Please do not share this link publicly.
        </span>
      </div>

      {/* Profile header */}
      <div className="flex flex-col sm:flex-row gap-8 items-start mb-12">
        <div className="relative w-40 h-40 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
          <Image
            src={mentor.photo}
            alt={mentor.name}
            fill
            className="object-cover"
            sizes="160px"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-[#0D1B2A] mb-2">{mentor.name}</h1>
          <p className="text-[#C9A84C] font-semibold mb-4">{mentor.title}</p>
          <div className="flex flex-wrap gap-2">
            {mentor.specialties.map((s) => (
              <span
                key={s}
                className="bg-[#0D1B2A]/5 text-[#0D1B2A] text-xs font-medium px-3 py-1 rounded-full border border-[#0D1B2A]/10"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {/* Bio + credentials */}
        <div className="md:col-span-2 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-4">About {mentor.name}</h2>
            <p className="text-gray-600 leading-relaxed">{mentor.bio}</p>
          </div>

          {mentor.videoUrl && (
            <div>
              <h2 className="text-xl font-bold text-[#0D1B2A] mb-4">Introduction Video</h2>
              <div className="aspect-video rounded-xl overflow-hidden bg-gray-100">
                <iframe
                  src={mentor.videoUrl}
                  className="w-full h-full"
                  allowFullScreen
                  title={`${mentor.name} introduction video`}
                />
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xl font-bold text-[#0D1B2A] mb-4">Credentials & Certifications</h2>
            <ul className="space-y-2">
              {mentor.credentials.map((c) => (
                <li key={c} className="flex items-start gap-3 text-gray-600">
                  <span className="text-[#C9A84C] font-bold mt-0.5">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
            <h3 className="font-bold text-[#0D1B2A] mb-4">Details</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-gray-400 uppercase tracking-wider text-xs font-semibold mb-1">Location / Time Zone</p>
                <p className="text-gray-700">{mentor.location}</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase tracking-wider text-xs font-semibold mb-1">Availability</p>
                <p className="text-gray-700">{mentor.availability}</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase tracking-wider text-xs font-semibold mb-1">Rates</p>
                <p className="text-gray-700">{mentor.rates}</p>
              </div>
              {mentor.trialSession && (
                <div className="bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-lg p-3">
                  <p className="text-[#0D1B2A] font-semibold text-xs">Free intro discovery call available</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-[#0D1B2A] rounded-xl p-6 text-center">
            <p className="text-white font-bold mb-2">Ready to connect?</p>
            <p className="text-white/60 text-sm mb-5">
              Send us a message and we&apos;ll set up your intro discovery call with {mentor.name}.
            </p>
            <Link
              href="/contact"
              className="block w-full bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] font-semibold py-3 rounded-md transition-colors text-sm"
            >
              Get in Touch to Book a Call
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
