export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`section-divider mx-auto w-full max-w-3xl opacity-70 ${className}`}
      aria-hidden="true"
    />
  );
}
