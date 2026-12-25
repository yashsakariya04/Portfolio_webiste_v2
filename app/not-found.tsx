import Link from "next/link";
import { PageTitle } from "@/components/Shared";
export default function NotFound() {
  return (
    <>
      <PageTitle
        title="Page not found"
        desc="This link doesn’t lead to a portfolio page."
      />
      <Link className="btn" href="/">
        Return to overview
      </Link>
    </>
  );
}
