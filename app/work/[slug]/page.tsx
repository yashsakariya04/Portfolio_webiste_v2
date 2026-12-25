import { Contribution, Category } from "@/components/Contribution";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  LockKeyhole,
  ArrowDown,
} from "lucide-react";
import { projects, findProject, filters } from "@/lib/projects";
import { Tags } from "@/components/Shared";
import { ProjectScreen } from "@/components/Cover";
import { Work } from "@/components/Work";
import { profile } from "@/lib/profile";
type Props = { params: Promise<{ slug: string }> };
const groups = filters.slice(1);
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...projects.map(({ slug }) => ({ slug })),
    ...groups.map(([slug]) => ({ slug })),
  ];
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = findProject(slug);
  const title = p?.name ?? groups.find(([id]) => slug === id)?.[1] + " work";
  return {
    title,
    description: p?.summary,
    openGraph: { title: title + " | " + profile.name, description: p?.summary },
  };
}
export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const group = groups.find(([key]) => key === slug);
  if (group) return <Work type={group[0]} />;
  const p = findProject(slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="detail">
      <Link className="link" href="/work">
        <ArrowLeft size={17} />
        All work
      </Link>
      <div className="page-title">
        <Category project={p} />
        <h1>
          {p.name}
          <span>.</span>
        </h1>
        <p>{p.summary}</p>
        <Tags tags={p.stack} />
      </div>
      <ProjectScreen project={p} />
      <div className="split">
        <section>
          <h2>Problem</h2>
          <p>{p.problem}</p>
          {p.discovery && (
            <>
              <h3>Requirements & design</h3>
              <p>{p.discovery}</p>
            </>
          )}
        </section>
        <section>
          <h2>My contribution</h2>
          <Contribution project={p} />
        </section>
      </div>
      <figure>
        <figcaption>
          {slug === "enterprise-erp" ? "Modernization plan" : "Architecture"}{" "}
          <small>Conceptual flow</small>
        </figcaption>
        <ol>
          {p.flow.map((item, i) => (
            <li key={item}>
              {i > 0 && (
                <>
                  <ArrowRight size={18} />
                  <ArrowDown size={18} />
                </>
              )}
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </figure>
      <div className="split">
        <section>
          <h2>Tradeoff</h2>
          <p>{p.decision}</p>
          {p.check && (
            <>
              <h3>What to test</h3>
              <p>{p.check}</p>
            </>
          )}
        </section>
        <section>
          <h2>Impact</h2>
          <p>{p.outcome}</p>
        </section>
      </div>
      {slug === "enterprise-erp" && (
        <Link className="link phase-link" href="/work/cpms">
          See the implementation in progress <ArrowRight size={17} />
        </Link>
      )}
      {slug === "cpms" && (
        <Link className="link phase-link" href="/work/enterprise-erp">
          Explore the ERP modernization plan <ArrowRight size={17} />
        </Link>
      )}
      <div className="evidence">
        {p.repo ? (
          <a className="link" href={profile.github + "/" + p.repo}>
            View code on GitHub <ArrowUpRight size={17} />
          </a>
        ) : p.kind !== "Personal" ? (
          <span>
            <LockKeyhole size={16} />
            Client/company project — source private.
          </span>
        ) : null}
        <a className="link" href={profile.resume} download>
          Download résumé
        </a>
      </div>
      <Link className="link" href={"/work/" + next.slug}>
        Next project · {next.name} <ArrowRight size={17} />
      </Link>
    </article>
  );
}
