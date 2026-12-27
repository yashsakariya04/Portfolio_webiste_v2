import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { Cards, Resume, SectionHead, Socials } from "@/components/Shared";
import Portrait from "@/components/Portrait";
import Lifecycle from "@/components/Lifecycle";
import { profile, metrics } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";
import "./overview.css";

export const metadata = pageMetadata(
  "Yash Sakariya | AI Solution Architect & Forward Deployed Engineer",
  "Yash Sakariya builds AI agents, retrieval systems and backend applications with clients at Pucho.ai in Gujarat, India. Explore 23 engineering projects and download his Resume.",
  "/",
);
const shortcuts = [
  {
    label: "Experience",
    detail: "Pucho.ai · Infopulse Technology",
    path: "/experience",
    Icon: BriefcaseBusiness,
  },
  {
    label: "Skills",
    detail: "Python · FastAPI · React · AI agents",
    path: "/skills",
    Icon: CodeXml,
  },
  {
    label: "About me",
    detail: "Gujarat, India · Ganpat University",
    path: "/about",
    Icon: UserRound,
  },
];
const featuredCount = 4;
const groups = [
  ["Professional", "Company projects"],
  ["Internship", "Internship"],
  ["Personal", "Personal & academic"],
] as const;
export default function Home() {
  return (
    <div className="overview">
      <section className="hero">
        <div className="intro">
          <div className="status">
            <i />
            Available for AI opportunities
          </div>
          <h1>{profile.name}</h1>
          <p className="role">
            {profile.title} <b>/</b> {profile.role}
          </p>
          <p className="blurb">
            At {profile.company} in Gujarat, India, I turn client requirements
            into AI agents, retrieval systems and backend applications.
          </p>
          <div className="buttons">
            <a href="#selected" className="btn">
              Explore work <ArrowDown size={17} />
            </a>
            <Resume />
            <Socials />
          </div>
          <div className="metrics">
            {metrics.map(({ amount, text, href }) => (
              <Link key={text} href={href}>
                <strong>{amount}</strong>
                <p>{text}</p>
              </Link>
            ))}
          </div>
        </div>
        <Portrait />
      </section>
      <nav className="profile-links" aria-label="Explore my profile">
        {shortcuts.map(({ label, detail, path, Icon }) => (
          <Link key={path} href={path}>
            <span>
              <Icon size={21} />
            </span>
            <div>
              <strong>{label}</strong>
              <p>{detail}</p>
            </div>
            <ArrowUpRight size={18} />
          </Link>
        ))}
      </nav>
      <section id="selected">
        <SectionHead
          title="Featured projects"
          href="/work"
          label={`View all ${projects.length} projects`}
        />
        <Cards items={projects.slice(0, featuredCount)} featured />
        <div className="section-links">
          <Link className="link" href="/work/ai-action-assistant">
            AI Action Assistant case study <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <Lifecycle />
      <section className="more-projects">
        <SectionHead
          title="More projects"
          href="/work"
          label="Search & filter"
        />
        <div>
          {groups.map(([kind, label]) => (
            <section key={kind}>
              <h3>{label}</h3>
              {projects
                .slice(featuredCount)
                .filter((p) => p.kind === kind)
                .map((p) => (
                  <Link key={p.slug} prefetch={false} href={"/work/" + p.slug}>
                    {p.name}
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
