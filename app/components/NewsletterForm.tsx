"use client";

export default function NewsletterForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
      <input
        type="email"
        placeholder="Your email"
        className="flex-1 bg-white/10 border border-white/20 rounded-md px-3 py-2 text-sm text-white placeholder-white/40 outline-none focus:border-[#C9A84C] transition-colors min-w-0"
      />
      <button
        type="submit"
        className="bg-white/10 hover:bg-[#C9A84C] hover:text-[#0D1B2A] text-white text-sm font-semibold px-3 py-2 rounded-md transition-colors shrink-0"
      >
        →
      </button>
    </form>
  );
}
