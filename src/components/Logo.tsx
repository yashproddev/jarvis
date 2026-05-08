export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <rect x="2" y="2" width="28" height="28" rx="7" fill="var(--bg-card)" stroke="var(--border-strong)" />
      <circle cx="16" cy="16" r="9" stroke="var(--accent)" strokeWidth="1.5" opacity="0.4" />
      <circle cx="16" cy="16" r="5" stroke="var(--accent)" strokeWidth="1.5" opacity="0.7" />
      <circle cx="16" cy="16" r="2" fill="var(--accent)" />
      <line x1="16" y1="4" x2="16" y2="7" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="25" x2="16" y2="28" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="4" y1="16" x2="7" y2="16" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="25" y1="16" x2="28" y2="16" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
