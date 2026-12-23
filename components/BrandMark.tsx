export function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
      <path d="M11 23V11h12M41 11h12v12M53 41v12H41M23 53H11V41" stroke="currentColor" strokeWidth="4" strokeLinecap="square" />
      <path d="M23 41 41 23" stroke="var(--ink)" strokeWidth="3.5" />
      <circle cx="23" cy="41" r="3.5" fill="currentColor" />
      <circle cx="41" cy="23" r="3.5" fill="currentColor" />
    </svg>
  );
}
