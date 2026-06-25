import {
  DonatePage,
  createComingSoonMetadata,
  createStaticParams,
} from "@/lib/coming-soon-page";

export const generateMetadata = createComingSoonMetadata("donate");
export const generateStaticParams = createStaticParams("donate");
export default DonatePage;
