import Lifecycle from "@/components/Lifecycle";
import { PageTitle, Resume } from "@/components/Shared";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, findProject } from "@/lib/projects";
export const metadata = { title: "Experience" };
const roles = [
  {
    when: "Jul 2026 – Present",
    where: "Pucho.ai",
    title: "AI Solution Architect",
    scope:
      "I work directly with clients on four projects as a Forward Deployed Engineer. I advise stakeholders on technical options, map business processes and work with engineers to turn requirements into user journeys, data models and delivery plans. I build the frontend and backend, connect AI workflows to APIs and troubleshoot production issues.",
    details:
      "In 2026, I built six business platforms spanning market research, tenders, sales, land valuation, craft production and voice outreach. I prepare product and technical documentation, run demos and support releases. I deployed five client apps through Dokploy CI/CD.",
    projects: projects
      .filter((p) => p.kind === "Professional")
      .map((p) => p.slug),
  },
  {
    when: "Feb – Jul 2026",
    where: "Infopulse Technology · Ahmedabad",
    title: "AI/ML Intern",
    scope:
      "I built an assistant for email, calendars and web search. I added a confirmation step for external actions and nine MCP tools for Claude Desktop and Cursor.",
    details:
      "I deployed the assistant with Docker on AWS EC2 and RDS. I also worked on a voice interface for tool use and knowledge retrieval.",
    projects: projects
      .filter((p) => p.kind === "Internship")
      .map((p) => p.slug),
  },
  {
    when: "Jul – Sep 2025",
    where: "IBM SkillsBuild · CSRBOX",
    title: "Agentic AI Trainee",
    scope: "Training in agentic AI.",
    details: "",
    projects: [],
  },
  {
    when: "2022 – 2026",
    where: "Ganpat University · U. V. Patel College of Engineering",
    title: "B.Tech in Computer Engineering",
    scope: "AI specialization · 8.39 CGPA",
    details: "",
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
              <p>{role.scope}</p>
              {role.details && <p>{role.details}</p>}
              {role.projects.length > 0 && (
                <div className="related">
                  {role.projects.map((id) => (
                    <Link key={id} className="link" href={"/work/" + id}>
                      {findProject(id)?.name} <ArrowUpRight size={16} />
                    </Link>
                  ))}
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
