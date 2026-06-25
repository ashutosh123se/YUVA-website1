import {
  AcademyPage,
  createComingSoonMetadata,
  createStaticParams,
} from "@/lib/coming-soon-page";

export const generateMetadata = createComingSoonMetadata("academy");
export const generateStaticParams = createStaticParams("academy");
export default AcademyPage;
