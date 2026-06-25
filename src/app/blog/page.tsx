import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { SiteLayout } from "@/components/layout/SiteLayout";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <SiteLayout>
      <ComingSoon title="Blog" sectionLabel="BLOG" />
    </SiteLayout>
  );
}
