export default function LogoIcon({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Next Level Gymnastics logo mark"
    >
      {/* Navy circle */}
      <circle cx="30" cy="30" r="30" fill="#0D1B2A" />

      {/* Thin gold ring accent */}
      <circle cx="30" cy="30" r="27" stroke="#C9A84C" strokeWidth="1" fill="none" opacity="0.4" />

      {/* Gymnast in straddle jump / victory pose */}
      {/* Head */}
      <circle cx="30" cy="11" r="4.5" fill="#C9A84C" />
      {/* Left arm — raised up-left */}
      <line x1="30" y1="17" x2="8"  y2="12" stroke="#C9A84C" strokeWidth="3.5" strokeLinecap="round" />
      {/* Right arm — raised up-right */}
      <line x1="30" y1="17" x2="52" y2="12" stroke="#C9A84C" strokeWidth="3.5" strokeLinecap="round" />
      {/* Torso */}
      <line x1="30" y1="17" x2="30" y2="36" stroke="#C9A84C" strokeWidth="3.5" strokeLinecap="round" />
      {/* Left leg — straddle */}
      <line x1="30" y1="36" x2="13" y2="52" stroke="#C9A84C" strokeWidth="3.5" strokeLinecap="round" />
      {/* Right leg — straddle */}
      <line x1="30" y1="36" x2="47" y2="52" stroke="#C9A84C" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
