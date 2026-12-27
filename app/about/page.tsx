import { PageTitle, Resume } from "@/components/Shared";
import Stack from "@/components/Stack";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "About",
  "Meet Yash Sakariya, an AI Solution Architect in Gujarat, India. Read about his approach to client work, education at Ganpat University and community experience.",
  "/about",
);
export default function About() {
  return (
    <>
      <div className="about">
        <div>
          <PageTitle
            title="About me"
            desc="I’m Yash, an AI Solution Architect at Pucho.ai based in Gujarat, India."
          />
          <p>
            I work with the people who use the software. I join requirements
            calls, show working demos and use their feedback to decide what
            needs to change before a release.
          </p>
          <p>
            One design question comes up often. Which parts of a workflow need
            AI? In my land-rate assistant, a language model reads the question
            in English, Gujarati or Gujlish. A rules engine handles every
            calculation.
          </p>
          <div className="buttons">
            <Link className="btn" href="/work/jantri-os">
              Explore Jantri OS <ArrowRight size={17} />
            </Link>
            <Resume />
          </div>
        </div>
        <Stack />
      </div>
      <div className="split">
        <section>
          <h2>Education & training</h2>
          <p>
            I graduated from Ganpat University’s U. V. Patel College of
            Engineering in 2026 with a B.Tech in Computer Engineering, an AI
            specialization and an 8.39 CGPA.
          </p>
          <p>
            I also trained in agentic AI with IBM SkillsBuild through CSRBOX
            from July to September 2025.
          </p>
        </section>
        <section>
          <h2>Community & leadership</h2>
          <p>
            As ISA co-lead, I worked on technical documentation. I coordinated
            more than ten community events with NSS and spent two years teaching
            village students through GVM Social Club.
          </p>
        </section>
      </div>
      <div className="section-links">
        <Link className="link" href="/contact">
          Get in touch <ArrowRight size={16} />
        </Link>
      </div>
    </>
  );
}
