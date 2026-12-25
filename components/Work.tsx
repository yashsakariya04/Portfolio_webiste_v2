import Link from "next/link";
import { projects, filters } from "@/lib/projects";
import { PageTitle, Cards } from "./Shared";
export function Work({ type = "all" }: { type?: (typeof filters)[number][0] }) {
  const list = projects.filter(
    (p) =>
      type === "all" ||
      p.kind.toLowerCase() === type ||
      p.topics.includes(type),
  );
  return (
    <>
      <PageTitle
        title="Work"
        desc="Explore my client projects, internship work and personal experiments in AI and backend engineering."
      />
      <nav aria-label="Filter projects" className="filters">
        {filters.map(([key, label]) => (
          <Link
            key={key}
            href={key === "all" ? "/work" : "/work/" + key}
            scroll={false}
            aria-current={key === type ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <section aria-label="Projects">
        <h2 className="sr-only">Projects</h2>
        <Cards key={type} items={list} search />
      </section>
    </>
  );
}
