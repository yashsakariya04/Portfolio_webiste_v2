import Link from "next/link";
import {
  MessagesSquare,
  PanelsTopLeft,
  CodeXml,
  CloudCheck,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";
const stages = [
  [
    MessagesSquare,
    "Discover",
    "I map business processes with clients and identify where work gets stuck.",
    "ERP assessment",
    "enterprise-erp",
  ],
  [
    PanelsTopLeft,
    "Design",
    "I turn requirements into user journeys, data models and a phased roadmap.",
    "Valuation logic",
    "jantri-os",
  ],
  [
    CodeXml,
    "Build",
    "I connect AI workflows to backend APIs, databases and dashboards.",
    "AI research",
    "market-intelligence-os",
  ],
  [
    CloudCheck,
    "Deploy",
    "I package services, document releases and deploy applications.",
    "AWS deployment",
    "ai-action-assistant",
  ],
  [
    RefreshCw,
    "Improve",
    "I run demos, investigate feedback and fix issues in production.",
    "Tender discovery",
    "tenderos",
  ],
] as const;
export default function Lifecycle() {
  return (
    <section className="lifecycle">
      <h2>From discovery to delivery</h2>
      <ol>
        {stages.map(([Icon, title, copy, example, slug]) => (
          <li key={slug}>
            <Icon />
            <h3>{title}</h3>
            <p>{copy}</p>
            <Link className="link" href={"/work/" + slug}>
              {example}
              <ArrowUpRight size={15} />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
