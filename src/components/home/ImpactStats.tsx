import {
  IconCampaigns,
  IconDonors,
  IconMeals,
  IconVolunteers,
} from "@/components/icons/LineIcons";
import { AnimatedCounter, Stagger, StaggerItem } from "@/components/ui/Motion";

const stats = [
  { icon: IconMeals, value: "100k", label: "Meals per Year", delay: 0 },
  { icon: IconVolunteers, value: "8.6k", label: "Amazing Volunteers", delay: 0.05 },
  { icon: IconDonors, value: "78", label: "Monthly Donors", delay: 0.1 },
  { icon: IconCampaigns, value: "1,372+", label: "Successful Campaigns", delay: 0.15 },
];

export function ImpactStats() {
  return (
    <section className="relative z-20 -mt-20 md:-mt-24 pb-2">
      <div className="container-yuva">
        <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="card-premium group relative overflow-hidden px-5 py-8 md:py-10 text-center bg-surface/95 backdrop-blur-xl">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-yuva-red to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center" />
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-yuva-red/12 to-gold/8 border border-yuva-red/15 group-hover:scale-110 transition-transform duration-500">
                  <stat.icon className="w-7 h-7 text-yuva-red" />
                </div>
                <AnimatedCounter
                  value={stat.value}
                  className="font-display text-[clamp(1.75rem,4vw,3rem)] font-extrabold text-ink leading-none mb-2 tabular-nums block"
                />
                <span className="text-[11px] md:text-xs font-semibold text-slate uppercase tracking-[0.14em]">
                  {stat.label}
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
