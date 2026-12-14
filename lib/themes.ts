export const THEMES = [
  { id: "paper", label: "Paper" },
  { id: "night", label: "Night" },
  { id: "sage", label: "Sage" },
  { id: "dusk", label: "Dusk" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
export const DEFAULT_THEME: ThemeId = "paper";
export const THEME_KEY = "studysprint-theme";

export function parseTheme(value: string | null | undefined): ThemeId {
  return THEMES.find((t) => t.id === value)?.id ?? DEFAULT_THEME;
}
