import ProjectSearch from "./ProjectSearch";
import ProjectPreview from "./ProjectPreview";
import { Category, Contribution } from "./Contribution";
import { LockKeyhole, Phone } from "lucide-react";
import Link from "next/link";
import { ArrowRight, Download, Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/profile";
import type { Project } from "@/lib/projects";
import { Cover, ProjectScreen } from "./Cover";
export function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} aria-label="GitHub" title="GitHub">
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.08c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.23-1.61-1.23-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5.01-1.23-5.01-5.44 0-1.2.43-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.51 0c2.1-1.42 3.03-1.13 3.03-1.13.6 1.51.22 2.63.1 2.91.71.77 1.14 1.76 1.14 2.96 0 4.22-2.57 5.16-5.02 5.43.39.34.74 1.01.74 2.04v3.05c0 .29.2.64.76.53A11 11 0 0 0 12 1Z" />
        </svg>
      </a>
      <a href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn">
        <svg
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm3.2 3a1.94 1.94 0 1 0 0 3.88 1.94 1.94 0 0 0 0-3.88ZM4.5 9.3h3.4V20H4.5Zm5.6 0h3.25v1.47c.6-1.02 1.68-1.75 3.26-1.75 3.36 0 3.99 2.16 3.99 5V20h-3.4v-5.3c0-1.27-.04-2.76-1.77-2.76-1.78 0-2 1.36-2 2.67V20H10.1Z"
          />
        </svg>
      </a>
      <a href={"mailto:" + profile.email} aria-label="Email Yash" title="Email">
        <Mail size={22} />
      </a>
    </div>
  );
}
export function Resume() {
  return (
    <a className="btn secondary" download href={profile.resume}>
      <Download size={17} />
      Download Resume
    </a>
  );
}
export function Cards({
  items,
  featured = false,
  search = false,
}: {
  items: Project[];
  featured?: boolean;
  search?: boolean;
}) {
  const cards = items.map((p) => (
    <ProjectPreview
      key={p.slug}
      slug={p.slug}
      content={
        <>
          <Category project={p} />
          <h2 id={p.slug + "-title"}>{p.name}</h2>
          <p>{p.overview ?? p.summary}</p>
          <ProjectScreen project={p} />
          <h3>My contribution</h3>
          <Contribution project={p} />
          {p.overview && <p className="preview-impact">{p.outcome}</p>}
          <h3>Technology</h3>
          <Tags tags={p.stack} />
          {p.repo && (
            <div className="section-links">
              <a className="link" href={profile.github + "/" + p.repo}>
                View code on GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          )}
          {p.kind !== "Personal" && !p.repo && (
            <div className="private">
              <LockKeyhole size={15} />
              Private project · Source code unavailable
            </div>
          )}
        </>
      }
    >
      <Cover slug={p.slug} featured={featured} />
      <div className="card-body">
        {!featured && <Category project={p} />}
        <h3>{p.name}</h3>
        <p>{featured ? (p.highlight ?? p.summary) : p.summary}</p>
        <Tags tags={p.featuredStack ?? p.stack.slice(0, 3)} />
      </div>
    </ProjectPreview>
  ));
  return search ? (
    <ProjectSearch
      index={items.map((p) =>
        [
          p.name,
          p.stage,
          p.kind,
          p.focus,
          p.summary,
          p.problem,
          p.outcome,
          p.role,
          ...(p.work ?? []).flat(),
          ...p.topics,
          ...p.stack,
          p.kind === "Professional" ? "pucho.ai" : "",
          p.kind === "Internship" ? "infopulse" : "",
        ]
          .join(" ")
          .toLowerCase(),
      )}
    >
      {cards}
    </ProjectSearch>
  ) : (
    <div className="cards">{cards}</div>
  );
}
export function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="tags">
      {tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function SectionHead({
  title,
  href,
  label,
}: {
  title: string;
  href: string;
  label: string;
}) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      <Link className="link" href={href}>
        {label}
        <ArrowRight size={17} />
      </Link>
    </div>
  );
}
export function PageTitle({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="page-title">
      <h1>{title}</h1>
      <p>{desc}</p>
    </div>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <h2>Get in touch</h2>
          <a className="link" href={"mailto:" + profile.email}>
            {profile.email}
            <ArrowUpRight size={17} />
          </a>
          <a
            className="link phone"
            href={"tel:" + profile.mobile.replaceAll(" ", "")}
            aria-label={"Call Yash at " + profile.mobile}
          >
            <Phone size={16} />
            {profile.mobile}
          </a>
        </div>
        <Socials />
      </div>
    </footer>
  );
}
