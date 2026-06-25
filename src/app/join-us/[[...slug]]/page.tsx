import {
  JoinUsPage,
  createComingSoonMetadata,
  createStaticParams,
} from "@/lib/coming-soon-page";

export const generateMetadata = createComingSoonMetadata("join-us");
export const generateStaticParams = createStaticParams("join-us");
export default JoinUsPage;
