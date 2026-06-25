import { SiteLayout } from "@/components/layout/SiteLayout";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Articles } from "@/components/home/Articles";
import { Causes } from "@/components/home/Causes";
import { Events } from "@/components/home/Events";
import { Hero } from "@/components/home/Hero";
import { Mission } from "@/components/home/Mission";
import { Pillars } from "@/components/home/Pillars";
import { TrustMarquee } from "@/components/home/TrustMarquee";
import { VideoSection } from "@/components/home/VideoSection";

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <TrustMarquee />
      <Mission />
      <SectionDivider className="my-0" />
      <Pillars />
      <Causes />
      <VideoSection />
      <Events />
      <SectionDivider className="my-0" />
      <Articles />
    </SiteLayout>
  );
}
