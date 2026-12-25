"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { profile } from "@/lib/profile";
export default function CopyEmail() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Copied");
    } catch {
      setStatus("Select the email address to copy it manually.");
    }
    setTimeout(() => setStatus(""), 3000);
  }
  return (
    <button
      type="button"
      onClick={copy}
      title="Copy email"
      aria-label="Copy email"
    >
      {status === "Copied" ? <Check size={18} /> : <Copy size={18} />}
      <span role="status">{status}</span>
    </button>
  );
}
