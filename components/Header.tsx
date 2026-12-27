"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, profile } from "@/lib/profile";
export default function Header() {
  const path = usePathname();
  return (
    <header>
      <div className="wrap bar">
        <Link href="/" className="brand">
          <span aria-hidden="true" />
          {profile.name}
        </Link>
        <div className="tools">
          <Link
            className="btn dark"
            href="/contact"
            aria-current={path === "/contact" ? "page" : undefined}
          >
            Get in touch <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <nav aria-label="Main">
          {nav.map(([text, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                (href === "/" ? path === "/" : path.startsWith(href))
                  ? "page"
                  : undefined
              }
            >
              {text}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
