interface IconProps {
  className?: string;
}

function iconCls(size: string, className = "") {
  return `${size} shrink-0 ${className}`.trim();
}

export function IconMeals({ className = "" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 14v10M12 12v12M16 10v14M20 12v12M24 14v10" strokeLinecap="round" />
      <path d="M6 26h20" strokeLinecap="round" />
      <ellipse cx="16" cy="8" rx="8" ry="3" />
    </svg>
  );
}

export function IconVolunteers({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="10" r="4" />
      <circle cx="22" cy="12" r="3.5" />
      <path d="M4 26c0-4.4 3.6-8 8-8s8 3.6 8 8M18 26c0-3.3 2.7-6 6-6" strokeLinecap="round" />
    </svg>
  );
}

export function IconDonors({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="8" width="20" height="18" rx="2" />
      <path d="M6 14h20M11 6v4M21 6v4" strokeLinecap="round" />
      <path d="M14 18h4M16 16v4" strokeLinecap="round" />
    </svg>
  );
}

export function IconCampaigns({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 6v20l10-5 10 5V6L16 11 6 6z" strokeLinejoin="round" />
      <path d="M16 11v15" />
    </svg>
  );
}

export function IconEducation({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 6L4 12l12 6 12-6-12-6z" strokeLinejoin="round" />
      <path d="M8 15v6c0 2.2 3.6 4 8 4s8-1.8 8-4v-6" strokeLinecap="round" />
      <path d="M26 12v8" strokeLinecap="round" />
    </svg>
  );
}

export function IconEmployment({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="12" width="20" height="14" rx="2" />
      <path d="M12 12V10a4 4 0 018 0v2" strokeLinecap="round" />
      <path d="M6 18h20" />
    </svg>
  );
}

export function IconEmpowerment({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="16" cy="10" r="4" />
      <path d="M8 26c0-4.4 3.6-8 8-8s8 3.6 8 8" strokeLinecap="round" />
      <path d="M22 14l3 3-3 3M10 14l-3 3 3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconHealth({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 28s-10-6.5-10-14a6 6 0 0110-4.5A6 6 0 0126 14c0 7.5-10 14-10 14z" strokeLinejoin="round" />
      <path d="M13 14h6M16 11v6" strokeLinecap="round" />
    </svg>
  );
}

export function IconLocation({ className = "" }: IconProps) {
  return (
    <svg className={iconCls("w-5 h-5", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function IconPhone({ className = "" }: IconProps) {
  return (
    <svg className={iconCls("w-5 h-5", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6.5 4h3l1.5 5-2 1.5a11 11 0 005 5L17.5 14l5 1.5v3a2 2 0 01-2.2 2 17 17 0 01-15.3-15.3A2 2 0 016.5 4z" strokeLinejoin="round" />
    </svg>
  );
}

export function IconEmail({ className = "" }: IconProps) {
  return (
    <svg className={iconCls("w-5 h-5", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" strokeLinejoin="round" />
    </svg>
  );
}

export function IconArrow({ className = "" }: IconProps) {
  return (
    <svg className={iconCls("w-4 h-4", className)} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconChevron({ className = "" }: IconProps) {
  return (
    <svg className={iconCls("w-4 h-4", className)} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMenu({ className = "" }: IconProps) {
  return (
    <svg className={iconCls("w-6 h-6", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export function IconClose({ className = "" }: IconProps) {
  return (
    <svg className={iconCls("w-6 h-6", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

export function IconPlay({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg className={iconCls("w-8 h-8", className)} viewBox="0 0 32 32" fill="currentColor">
      <path d="M10 6l18 10-18 10V6z" />
    </svg>
  );
}
