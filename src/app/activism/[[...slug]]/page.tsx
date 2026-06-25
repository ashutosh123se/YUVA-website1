import {
  ActivismPage,
  createComingSoonMetadata,
  createStaticParams,
} from "@/lib/coming-soon-page";

export const generateMetadata = createComingSoonMetadata("activism");
export const generateStaticParams = createStaticParams("activism");
export default ActivismPage;
