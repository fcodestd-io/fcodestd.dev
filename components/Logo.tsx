type LogoProps = {
  dark?: boolean;
  className?: string;
};

export default function Logo({ dark = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="9"
          fill="#FF5A1F"
          stroke="#15130F"
          strokeWidth="3"
        />
        <path
          d="M12 26V10h12M12 18h8"
          stroke="#15130F"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect
          className="cursor-blink"
          x="22"
          y="23"
          width="6"
          height="3.4"
          rx="1"
          fill="#15130F"
        />
      </svg>
      <span
        className={`text-xl font-extrabold leading-none tracking-tight ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        Fcode
        <span className="font-mono text-[0.7em] font-medium text-flame">
          .Dev
        </span>
      </span>
    </span>
  );
}
