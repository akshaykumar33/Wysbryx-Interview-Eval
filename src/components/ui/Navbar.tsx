"use client";

import Image from "next/image";

type View = "intake" | "scorecard" | "profile" | "analytics" | "directory";

export function Navbar({ onViewChange }: { onViewChange: (view: View) => void }) {
  return (
    <button
      type="button"
      onClick={() => onViewChange("directory")}
      className="clay-bar fixed left-4 top-4 z-50 flex h-13 cursor-pointer items-center gap-2 rounded-2xl px-4 text-xl font-extrabold tracking-tight sm:left-8"
    >
      <Image src="/logo.svg" alt="" width={28} height={28} unoptimized />
      Wysbryx
    </button>
  );
}
