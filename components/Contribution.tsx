import type { Project } from "@/lib/projects";
export function Contribution({ project }: { project: Project }) {
  if (!project.work) return <p>{project.role}</p>;
  return (
    <dl className="tasks">
      {project.work.map(([label, detail]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Category({ project: p }: { project: Project }) {
  return (
    <small>
      {p.kind === "Professional"
        ? "Pucho.ai"
        : p.kind === "Internship"
          ? "Infopulse · Internship"
          : "Personal & academic"}
      {p.ongoing ? " · In progress" : p.stage ? " · " + p.stage : ""}
    </small>
  );
}
