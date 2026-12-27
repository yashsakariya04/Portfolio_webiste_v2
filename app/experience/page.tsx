import Lifecycle from "@/components/Lifecycle";
import { PageTitle, Resume } from "@/components/Shared";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, findProject } from "@/lib/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Experience",
  "See Yash Sakariya’s client delivery and AI engineering work at Pucho.ai, his AI/ML internship at Infopulse Technology and his engineering training.",
  "/experience",
);
const roles = [
  {
    when: "Jul 2026 – Present",
    where: "Pucho.ai",
    title: "AI Solution Architect / Forward Deployed Engineer",
    points: [
      "Worked directly with clients on four FDE projects, mapping business processes and working with stakeholders on requirements, demos and delivery plans.",
      "Designed data models and built frontend and backend workflows across six business platforms in 2026, including market research, tenders and craft production.",
      "Integrated agent workflows and retrieval with application APIs, documented technical decisions and troubleshot production issues.",
      "Deployed five client applications through Dokploy CI/CD and supported their releases.",
    ],
    projects: [
      "market-intelligence-os",
      "tenderos",
      "enterprise-erp",
      "sales-os",
    ],
    allProjects: "/work/professional",
  },
  {
    when: "Feb – Jul 2026",
    where: "Infopulse Technology · Ahmedabad",
    title: "AI/ML Intern",
    points: [
      "Built a search, email and calendar assistant with a confirmation step for external actions.",
      "Exposed nine MCP tools for Claude Desktop and Cursor and deployed the assistant with Docker on AWS EC2 and RDS.",
      "Prototyped a voice interface for tool use and knowledge retrieval.",
    ],
    projects: projects
      .filter((p) => p.kind === "Internship")
      .map((p) => p.slug),
  },
  {
    when: "Jul – Sep 2025",
    where: "IBM SkillsBuild · CSRBOX",
    title: "Agentic AI Trainee",
    scope: "Training in agentic AI.",
    projects: [],
  },
  {
    when: "2022 – 2026",
    where: "Ganpat University · U. V. Patel College of Engineering",
    title: "B.Tech in Computer Engineering",
    scope: "AI specialization · 8.39 CGPA",
    projects: [],
  },
];
export default function Experience() {
  return (
    <>
      <PageTitle
        title="Experience"
        desc="My work spans client discovery, AI architecture, backend development and production deployment."
      />
      <div className="timeline">
        {roles.map((role) => (
          <section key={role.title}>
            <span>{role.when}</span>
            <div>
              <h2>{role.title}</h2>
              <strong>{role.where}</strong>
              {role.points ? (
                <ul className="timeline-points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p>{role.scope}</p>
              )}
              {role.projects.length > 0 && (
                <div className="related">
                  {role.projects.map((id) => (
                    <Link key={id} className="link" href={"/work/" + id}>
                      {findProject(id)?.name} <ArrowUpRight size={16} />
                    </Link>
                  ))}
                  {role.allProjects && (
                    <Link className="link" href={role.allProjects}>
                      All company projects <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
      <Resume />
      <Lifecycle />
    </>
  );
}
