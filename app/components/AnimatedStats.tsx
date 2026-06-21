"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { value: "50+", label: "NCAA Mentors" },
  { value: "100%", label: "Background Checked" },
  { value: "501(c)(3)", label: "Non-Profit" },
  { value: "All Levels", label: "Welcome" },
];

function StatItem({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/);
    if (!match || !isInView) {
      setDisplay(value);
      return;
    }
    const target = parseInt(match[1]);
    const suffix = match[2];
    const duration = 1400;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * target) + suffix);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, value]);

  return (
    <div ref={ref}>
      <p className="text-[#C9A84C] text-2xl font-bold tabular-nums">{display}</p>
      <p className="text-white/60 text-sm mt-1">{label}</p>
    </div>
  );
}

export default function AnimatedStats() {
  return (
    <section className="bg-[#0D1B2A] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <StatItem key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
