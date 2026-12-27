"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X, Mail, Download, Layers, BriefcaseBusiness } from "lucide-react";
import { profile } from "@/lib/profile";
const items = [
  ["Explore my projects", "/work", BriefcaseBusiness],
  ["View skills", "/skills", Layers],
  ["Download Resume", profile.resume, Download],
  ["Contact me", "/contact", Mail],
] as const;
function Bot() {
  return (
    <svg viewBox="0 0 80 84" aria-hidden="true">
      <defs>
        <linearGradient id="shell" x2=".22" y2="1">
          <stop stopColor="white" />
          <stop offset=".54" stopColor="#f7fbff" />
          <stop offset="1" stopColor="#c6d9ff" />
        </linearGradient>
        <linearGradient id="visor" x2=".4" y2="1">
          <stop stopColor="#2f5190" />
          <stop offset="1" stopColor="#091735" />
        </linearGradient>
      </defs>
      <g stroke="#3766da" strokeWidth="2.3">
        <path d="M40 16V9" />
        <circle cx="40" cy="7" r="4.2" fill="#649cff" />
        <rect x="5" y="28" width="70" height="18" rx="8" fill="#5284ff" />
        <rect x="23" y="50" width="34" height="28" rx="14" fill="url(#shell)" />
        <path
          d="M11 37Q11 14 31 14H49Q69 14 69 37V41Q69 58 40 58T11 41Z"
          fill="url(#shell)"
        />
        <rect
          x="17"
          y="23"
          width="46"
          height="29"
          rx="14"
          fill="url(#visor)"
          stroke="#aecfff"
        />
        <ellipse
          cx="17"
          cy="64"
          rx="5"
          ry="9"
          transform="rotate(28 17 64)"
          fill="url(#shell)"
        />
        <g className="hand">
          <ellipse
            cx="63"
            cy="61"
            rx="5"
            ry="9"
            transform="rotate(32 63 61)"
            fill="url(#shell)"
          />
        </g>
      </g>
      <g className="eyes" fill="#6eebff">
        <rect x="27" y="31" width="6" height="10" rx="3" />
        <rect x="47" y="31" width="6" height="10" rx="3" />
      </g>
      <path
        d="M36 42q4 4 8 0"
        fill="none"
        stroke="#91edff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path fill="#3766da" d="M40 60l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" />
    </svg>
  );
}
export default function Guide() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null),
    root = useRef<HTMLDivElement>(null);
  const [pos, move] = useState<{ x: number; y: number } | null>(null);
  const drag = useRef({ x: 0, y: 0, dx: 0, dy: 0, moved: false });
  useEffect(() => {
    function resize() {
      move(null);
      setOpen(false);
    }
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    window.addEventListener("resize", resize);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  function close() {
    setOpen(false);
    anchor.current?.focus();
  }
  return (
    <div
      className="guide"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <button
        className="bot"
        ref={anchor}
        aria-label="Portfolio guide"
        aria-controls="shortcuts"
        aria-expanded={open}
        style={
          pos
            ? { left: pos.x, top: pos.y, right: "auto", bottom: "auto" }
            : undefined
        }
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          const box = e.currentTarget.getBoundingClientRect();
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            dx: e.clientX - box.left,
            dy: e.clientY - box.top,
            moved: false,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const d = drag.current;
          if (!d.moved && Math.hypot(d.x - e.clientX, d.y - e.clientY) < 6)
            return;
          d.moved = true;
          setOpen(false);
          move({
            x: Math.max(
              4,
              Math.min(
                innerWidth - e.currentTarget.offsetWidth - 4,
                e.clientX - d.dx,
              ),
            ),
            y: Math.max(
              4,
              Math.min(
                innerHeight - e.currentTarget.offsetHeight - 4,
                e.clientY - d.dy,
              ),
            ),
          });
        }}
        onClick={(e) => {
          if (e.detail === 0 || !drag.current.moved) setOpen(!open);
        }}
      >
        <Bot />
      </button>
      <aside id="shortcuts" aria-label="Portfolio shortcuts" hidden={!open}>
        <strong>Portfolio guide</strong>
        <button aria-label="Close guide" onClick={close}>
          <X size={18} />
        </button>
        {items.map(([label, path, Icon]) =>
          path === profile.resume ? (
            <a key={path} href={path} download onClick={close}>
              <Icon />
              {label}
            </a>
          ) : (
            <Link href={path} key={path} onClick={() => setOpen(false)}>
              <Icon />
              {label}
            </Link>
          ),
        )}
        {pos && (
          <button
            className="reset"
            onClick={() => {
              move(null);
              close();
            }}
          >
            Reset position
          </button>
        )}
      </aside>
    </div>
  );
}
