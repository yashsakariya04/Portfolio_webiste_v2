"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { Expand, X, ZoomIn, ZoomOut } from "lucide-react";

type Props = {
  name: string;
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
};

export default function ScreenViewer({
  name,
  src,
  width,
  height,
  caption,
  alt,
}: Props) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const image = (
    <Image unoptimized src={src} width={width} height={height} alt={alt} />
  );
  return (
    <>
      <button
        type="button"
        className="screen-open"
        aria-haspopup="dialog"
        aria-label={"Expand " + name + " preview. " + caption}
        onClick={() => viewer.current?.showModal()}
      >
        {image}
        <span>
          {caption}
          <Expand size={16} aria-hidden="true" />
        </span>
      </button>
      <dialog
        ref={viewer}
        className="screen-viewer"
        aria-label={name + " interface"}
        onClose={() => setZoomed(false)}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
      >
        <div className="screen-bar">
          <div>
            <strong>{name}</strong>
            <span>{caption}</span>
          </div>
          <button
            type="button"
            aria-label={zoomed ? "Fit to screen" : "Zoom in"}
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            type="button"
            aria-label="Close image"
            onClick={() => viewer.current?.close()}
          >
            <X />
          </button>
        </div>
        <div
          className={"screen-pan" + (zoomed ? " zoomed" : "")}
          tabIndex={zoomed ? 0 : undefined}
          role="region"
          aria-label="Project image"
        >
          {image}
        </div>
      </dialog>
    </>
  );
}
