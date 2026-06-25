import { SocialIcon } from "@/components/icons/SocialIcons";
import { SOCIAL_LINKS } from "@/lib/navigation";

export function UtilityBar({ overlay = false }: { overlay?: boolean }) {
  return (
    <div
      className={`hidden md:block text-[12px] border-b transition-colors duration-300 ${
        overlay
          ? "border-white/10 text-white/80"
          : "bg-ink border-white/8 text-white"
      }`}
    >
      <div className="container-yuva flex items-center justify-between gap-4 py-1.5">
        <div className="flex items-center gap-4 min-w-0">
          <a href="tel:+23052525556" className="hover:text-white transition-colors whitespace-nowrap">
            <span className="text-yuva-red font-semibold">MU</span>{" "}
            <span className={overlay ? "text-white/65" : "text-stone"}>+230 5252 5556</span>
          </a>
          <span className="text-white/15">|</span>
          <a href="tel:+919819984575" className="hover:text-white transition-colors whitespace-nowrap">
            <span className="text-yuva-red font-semibold">IN</span>{" "}
            <span className={overlay ? "text-white/65" : "text-stone"}>+91 98199 84575</span>
          </a>
          <span className="hidden lg:inline text-white/15">|</span>
          <a
            href="mailto:secretariat@yuva.info"
            className={`hidden lg:inline hover:text-white transition-colors truncate ${
              overlay ? "text-white/65" : "text-stone"
            }`}
          >
            secretariat@yuva.info
          </a>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.icon}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={`transition-colors ${
                overlay ? "text-white/50 hover:text-white" : "text-stone hover:text-white"
              }`}
            >
              <SocialIcon icon={link.icon} className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
