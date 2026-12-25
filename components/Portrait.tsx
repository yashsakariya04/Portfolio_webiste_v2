import Image from "next/image";
import photo from "@/app/yash.jpg";
import { BrainCircuit, Database, CodeXml } from "lucide-react";
export default function Portrait() {
  return (
    <div className="portrait">
      <div className="photo">
        <Image
          src={photo}
          alt="Yash Sakariya"
          sizes="(max-width:740px) 132px, (max-width:1024px) 300px, 410px"
          preload
        />
      </div>
      <span>
        <BrainCircuit />
        AI Agents
      </span>
      <span>
        <Database />
        RAG
      </span>
      <span>
        <CodeXml />
        Backend
      </span>
    </div>
  );
}
