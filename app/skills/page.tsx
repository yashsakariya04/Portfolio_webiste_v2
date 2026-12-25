import { PageTitle, Tags } from "@/components/Shared";
import { findProject } from "@/lib/projects";
import {
  BrainCircuit,
  Database,
  Cloud,
  PanelsTopLeft,
  CodeXml,
  ScanEye,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
export const metadata = { title: "Skills" };
const areas = [
  {
    title: "AI & agents",
    icon: BrainCircuit,
    tags: ["LLMs", "AI agents", "LangGraph", "LangChain", "Gemini", "Groq"],
    ids: [
      "multilingual-voice-ai",
      "justice-ai",
      "ai-action-assistant",
      "job-search",
    ],
  },
  {
    title: "Backend & APIs",
    icon: CodeXml,
    tags: ["Python", "FastAPI", "Flask", "MCP", "PostgREST", "JWT"],
    ids: ["ai-action-assistant", "hrms", "sales-os"],
  },
  {
    title: "Data & retrieval",
    icon: Database,
    tags: ["PostgreSQL", "RAG", "Graph RAG", "Embeddings", "Redis", "SQL"],
    ids: ["market-intelligence-os", "sales-os", "hrms", "rag-pipeline"],
  },
  {
    title: "Cloud & delivery",
    icon: Cloud,
    tags: ["Docker", "Dokploy", "CI/CD", "AWS EC2", "RDS", "Git"],
    ids: ["ai-action-assistant", "market-intelligence-os"],
  },
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    tags: ["React", "Next.js", "TypeScript", "JavaScript", "i18n"],
    ids: ["jantri-os", "tenderos", "market-intelligence-os", "prepmaster"],
  },
  {
    title: "Machine learning & vision",
    icon: ScanEye,
    tags: ["YOLO", "OpenCV", "ByteTrack", "OCR", "NLP"],
    ids: [
      "visionops-ai",
      "footfall-analytics",
      "road-damage",
      "tenderos",
      "anihealth",
      "image-classifier",
    ],
  },
];
export default function Skills() {
  return (
    <>
      <PageTitle
        title="Skills"
        desc="Open an area to see how I’ve applied it in projects."
      />
      <div className="areas">
        {areas.map(({ title, icon: Icon, tags, ids }) => (
          <details key={title}>
            <summary>
              <span>
                <Icon size={24} />
                {title}
                <ChevronDown size={20} />
              </span>
              <Tags tags={tags} />
            </summary>
            <div>
              {ids.map((id) => (
                <Link key={id} href={"/work/" + id}>
                  <span className="link">
                    {findProject(id)?.name}
                    <ArrowUpRight size={17} />
                  </span>
                  <p>{findProject(id)?.summary}</p>
                </Link>
              ))}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
