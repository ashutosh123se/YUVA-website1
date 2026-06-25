import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { SiteLayout } from "@/components/layout/SiteLayout";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <SiteLayout>
      <ComingSoon title="Contact Us" sectionLabel="CONTACT" />
    </SiteLayout>
  );
}
