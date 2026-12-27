import { Work } from "@/components/Work";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Work",
  "Explore Yash Sakariya’s 23 projects across client delivery, internships and independent work, including AI agents, enterprise systems and backend engineering.",
  "/work",
);
export default function Page() {
  return <Work />;
}
