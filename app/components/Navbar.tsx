"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoIcon from "./LogoIcon";

const links = [
  { label: "About", href: "/about" },
  { label: "Safety", href: "/safety" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-[#0D1B2A]/98 backdrop-blur-md border-white/15 shadow-lg shadow-black/20"
          : "bg-[#0D1B2A]/95 backdrop-blur-sm border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <LogoIcon size={36} />
            <span className="text-white font-bold text-lg tracking-tight group-hover:text-[#C9A84C] transition-colors duration-200">
              Next Level <span className="text-[#C9A84C]">Gymnastics</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex flex-1 items-center justify-center gap-7">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-white/80 hover:text-[#C9A84C] text-sm font-medium transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/donate"
              className="bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] text-sm font-bold px-5 py-2 rounded-md transition-all duration-200 hover:scale-105 active:scale-95 shadow-md hover:shadow-[#C9A84C]/30 hover:shadow-lg"
            >
              Donate
            </Link>
            <Link
              href="/signup"
              className="border border-white/40 hover:border-white text-white text-sm font-semibold px-4 py-2 rounded-md transition-all duration-200 hover:scale-105 active:scale-95 hover:bg-white/10"
            >
              Get Matched
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 flex flex-col justify-center items-center w-9 h-9 gap-1.5"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <motion.div
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-5 h-0.5 bg-white origin-center"
            />
            <motion.div
              animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.15 }}
              className="w-5 h-0.5 bg-white"
            />
            <motion.div
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-5 h-0.5 bg-white origin-center"
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="md:hidden bg-[#0D1B2A] border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pb-5">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-white/80 hover:text-[#C9A84C] text-sm font-medium border-b border-white/5 transition-colors"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.05 + 0.05, duration: 0.2 }}
                className="mt-4 flex flex-col gap-3"
              >
                <Link
                  href="/donate"
                  onClick={() => setOpen(false)}
                  className="block text-center bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0D1B2A] text-sm font-bold px-4 py-3 rounded-md transition-colors active:scale-95"
                >
                  Donate
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="block text-center border border-white/40 text-white text-sm font-semibold px-4 py-3 rounded-md transition-colors active:scale-95"
                >
                  Get Matched
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
