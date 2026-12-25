"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, X } from "lucide-react";
export default function ProjectPreview({
  slug,
  children,
  content,
}: {
  slug: string;
  children: React.ReactNode;
  content: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const href = "/work/" + slug;
  return (
    <>
      <Link
        className="card"
        href={href}
        prefetch={false}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            !dialog.current?.showModal
          )
            return;
          event.preventDefault();
          dialog.current.showModal();
          dialog.current.querySelector(".preview-body")?.scrollTo(0, 0);
        }}
      >
        {children}
      </Link>
      <dialog
        className="preview"
        ref={dialog}
        aria-labelledby={slug + "-title"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div>
          <button
            type="button"
            className="dismiss"
            aria-label="Close project"
            onClick={() => dialog.current?.close()}
          >
            <X size={21} />
          </button>
          <div
            className="preview-body"
            tabIndex={0}
            role="region"
            aria-label="Project details"
          >
            {content}
          </div>
          <div className="preview-footer">
            <Link
              className="btn"
              href={href}
              prefetch={false}
              onClick={() => dialog.current?.close()}
            >
              Read case study <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
