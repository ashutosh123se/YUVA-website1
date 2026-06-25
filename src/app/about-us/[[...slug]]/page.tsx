import {
  AboutUsPage,
  createComingSoonMetadata,
  createStaticParams,
} from "@/lib/coming-soon-page";

export const generateMetadata = createComingSoonMetadata("about-us");
export const generateStaticParams = createStaticParams("about-us");
export default AboutUsPage;
