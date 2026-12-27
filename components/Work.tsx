import Link from "next/link";
import { projects, filters, findProject } from "@/lib/projects";
import { PageTitle, Cards } from "./Shared";
export function Work({ type = "all" }: { type?: (typeof filters)[number][0] }) {
  const assistant = findProject("ai-action-assistant");
  const ordered = assistant
    ? [
        ...projects.slice(0, 4),
        assistant,
        ...projects.slice(4).filter((p) => p !== assistant),
      ]
    : projects;
  const list = ordered.filter(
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
      <div className="section-links">
        <Link className="link" href="/experience">
          See where I did this work
        </Link>
        <Link className="link" href="/skills">
          Explore skills by area
        </Link>
      </div>
    </>
  );
}
