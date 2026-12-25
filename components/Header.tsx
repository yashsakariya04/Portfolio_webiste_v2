"use client";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/profile";
export default function Header() {
  const path = usePathname(),
    [open, setOpen] = useState(false),
    toggle = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
  }
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={close}>
          <span aria-hidden="true" />
          {profile.name}
        </Link>
        <div className="tools">
          <Link className="btn dark" href="/contact" onClick={close}>
            Get in touch <ArrowUpRight size={17} />
          </Link>
          <button
            ref={toggle}
            className="toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="menu" className={open ? "open" : ""} aria-label="Main">
          {nav.map(([text, href]) => (
            <Link
              key={href}
              onClick={close}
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
