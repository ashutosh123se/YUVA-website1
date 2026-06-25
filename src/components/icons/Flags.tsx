export function MauritiusFlag({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" fill="#EA2839" />
      <rect y="5.33" width="24" height="5.34" fill="#1A206D" />
      <rect y="10.67" width="24" height="5.33" fill="#FFD500" />
      <rect width="8" height="8" fill="#00A551" />
    </svg>
  );
}

export function IndiaFlag({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="5.33" fill="#FF9933" />
      <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
      <rect y="10.67" width="24" height="5.33" fill="#138808" />
      <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.5" />
    </svg>
  );
}
