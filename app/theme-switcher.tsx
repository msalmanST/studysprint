"use client";

import { useSyncExternalStore } from "react";
import { parseTheme, THEME_KEY, THEMES, type ThemeId } from "@/lib/themes";

const EVENT = "studysprint-themechange";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

const current = () => parseTheme(document.documentElement.dataset.theme);

function choose(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(THEME_KEY, id);
  } catch {
    // Storage blocked: the theme still applies for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, current, () => "paper" as ThemeId);
  return (
    <label className="flex items-center gap-2 text-sm text-ink-soft">
      Theme
      <select
        value={theme}
        onChange={(e) => choose(parseTheme(e.target.value))}
        className="min-h-11 rounded-lg border border-line bg-sheet px-2 py-1 text-base text-ink"
      >
        {THEMES.map((t) => (
          <option key={t.id} value={t.id}>{t.label}</option>
        ))}
      </select>
    </label>
  );
}
