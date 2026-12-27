"use client";

import React, { memo } from "react";
import { Table as TableIcon, Folder, Search, Sun, Moon, Sparkles, UserPlus } from "lucide-react";

type View = "intake" | "scorecard" | "profile" | "analytics" | "directory";

interface FloatingRightActionDockProps {
  activeView: View;
  onViewChange: (view: View) => void;
  savedCount: number;
  onOpenSaved: () => void;
  onReset: () => void;
  onGenerate: () => void;
  onOpenSearch: () => void;
  isGenerating: boolean;
  theme: string | undefined;
  onToggleTheme: () => void;
  mounted: boolean;
}

/** Main navigation: across the top on a computer, along the bottom within thumb reach on a phone. */
export const FloatingRightActionDock = memo(function FloatingRightActionDock({
  activeView,
  onViewChange,
  savedCount,
  onOpenSaved,
  onReset,
  onGenerate,
  onOpenSearch,
  isGenerating,
  theme,
  onToggleTheme,
  mounted,
}: FloatingRightActionDockProps) {
  const dark = mounted && theme === "dark";
  const items = [
    { label: "Candidates", icon: TableIcon, onClick: () => onViewChange("directory"), current: activeView === "directory" },
    { label: "New", icon: UserPlus, onClick: onReset, current: activeView === "intake" },
    { label: "Saved", icon: Folder, onClick: onOpenSaved, note: savedCount },
    { label: "Search", icon: Search, onClick: onOpenSearch },
    { label: dark ? "Light" : "Dark", icon: dark ? Sun : Moon, onClick: onToggleTheme },
  ];
  // A report needs scores, so the button only appears while a candidate is being scored.
  const canGenerate = activeView === "scorecard" || activeView === "profile";

  return (
    <>
      <nav
        aria-label="Main"
        className="clay-bar fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex justify-between gap-1 rounded-3xl p-1.5 md:inset-x-auto md:bottom-auto md:right-8 md:top-4 md:rounded-2xl"
      >
        {items.map(({ label, icon: Icon, onClick, current, note }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            aria-current={current ? "page" : undefined}
            className="dock-item flex min-h-11 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl px-2 text-xs font-semibold md:flex-row md:gap-2 md:rounded-xl md:px-3 md:text-sm"
          >
            <Icon className="h-5 w-5 md:h-4 md:w-4" aria-hidden />
            <span>
              {label}
              {note ? <span className="ml-1 tabular-nums">({note})</span> : null}
            </span>
          </button>
        ))}
      </nav>
      {canGenerate && (
        <button
          type="button"
          onClick={onGenerate}
          disabled={isGenerating}
          className="clay-accent fixed bottom-24 right-4 z-40 flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl px-5 text-base font-bold md:bottom-6 md:right-8"
        >
          <Sparkles className="h-5 w-5" aria-hidden />
          {isGenerating ? "Writing report" : "Create report"}
        </button>
      )}
    </>
  );
});
