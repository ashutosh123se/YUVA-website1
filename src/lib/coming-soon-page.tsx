import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PAGES, titleFromSlug, type SectionKey } from "@/lib/routes";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

function createComingSoonPage(section: SectionKey) {
  return async function ComingSoonRoute({ params }: PageProps) {
    const { slug } = await params;
    const { title, sectionLabel } = titleFromSlug(section, slug);

    return (
      <SiteLayout>
        <ComingSoon title={title} sectionLabel={sectionLabel} />
      </SiteLayout>
    );
  };
}

export function createComingSoonMetadata(section: SectionKey) {
  return async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const { title } = titleFromSlug(section, slug);
    return { title };
  };
}

export function createStaticParams(section: SectionKey) {
  return function generateStaticParams() {
    const prefix = `/${section}`;
    return PAGES.filter((p) => p.path.startsWith(prefix) && p.path !== prefix)
      .map((p) => ({
        slug: p.path.slice(prefix.length + 1).split("/"),
      }));
  };
}

export const AboutUsPage = createComingSoonPage("about-us");
export const ActivismPage = createComingSoonPage("activism");
export const AcademyPage = createComingSoonPage("academy");
export const JoinUsPage = createComingSoonPage("join-us");
export const DonatePage = createComingSoonPage("donate");
