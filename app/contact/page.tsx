import { profile } from "@/lib/profile";
import { PageTitle, Resume } from "@/components/Shared";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import CopyEmail from "./CopyEmail";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <div className="contact">
      <PageTitle
        title="Get in touch"
        desc="I’m open to AI engineering, solution architecture and forward deployed roles. Call or email me to discuss a project or opportunity."
      />
      <div className="contact-box">
        <div className="mail">
          <a href={"mailto:" + profile.email}>
            <Mail />
            {profile.email}
          </a>
          <CopyEmail />
        </div>
        <a
          href={"tel:" + profile.mobile.replaceAll(" ", "")}
          aria-label={"Call Yash at " + profile.mobile}
        >
          <span className="mobile-contact">
            <Phone size={21} />
            {profile.mobile}
          </span>
          <ArrowUpRight />
        </a>
        <a href={profile.linkedin}>
          LinkedIn <ArrowUpRight />
        </a>
        <a href={profile.github}>
          GitHub <ArrowUpRight />
        </a>
      </div>
      <Resume />
    </div>
  );
}
