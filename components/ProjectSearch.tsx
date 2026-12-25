"use client";
import { Children, useState } from "react";
import { Search, X } from "lucide-react";
export default function ProjectSearch({
  children,
  index,
}: {
  children: React.ReactNode;
  index: string[];
}) {
  const [q, set] = useState("");
  const terms = q.toLowerCase().trim().split(/\s+/);
  const visible = Children.toArray(children).filter((_, i) =>
    terms.every((t) => index[i]?.includes(t)),
  );
  return (
    <>
      <div className="searchbar">
        <Search size={19} />
        <input
          type="search"
          value={q}
          placeholder="Search projects or technologies"
          aria-label="Search projects or technologies"
          onChange={(e) => set(e.target.value)}
        />
        {q && (
          <button aria-label="Clear search" onClick={() => set("")}>
            <X size={18} />
          </button>
        )}
      </div>
      <div className="result" role="status">
        {visible.length === 1 ? "1 project" : visible.length + " projects"}
      </div>
      {visible.length ? (
        <div className="cards">{visible}</div>
      ) : (
        <div className="empty">
          No matching projects.{" "}
          <button className="link" onClick={() => set("")}>
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
