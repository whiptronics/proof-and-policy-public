// The reader's appearance choice: Light (the default), Match my device, Dark or Crimson, in the order Settings lists them.
// Light, Dark and Crimson are data-theme on <html>; Match my device is no data-theme, so the device decides. styles.css
// holds the palettes. public/theme.js applies the saved choice, or Light, before the first paint (a same-origin file,
// because the site's Content-Security-Policy allows no inline script); lib/theme.test.ts keeps it in step with this
// file. The website's /read/ text pages carry no script, so its prerender sets them to Light.
export const THEMES = ["light", "system", "dark", "crimson"] as const;
export type Theme = (typeof THEMES)[number];

export const THEME_LABELS: Record<Theme, string> = { system: "Match my device", light: "Light", dark: "Dark", crimson: "Crimson" };

/** The one browser-storage key this choice uses, named like the saved-analysis keys (lib/analysis.ts, lib/saved.ts). */
export const THEME_KEY = "alcohol-dashboard.theme.v1";

/** The header color (--surface) of each appearance, for <meta name="theme-color">; the test checks it against styles.css. */
export const THEME_COLOR = { light: "#ffffff", dark: "#1d3549", crimson: "#171113" } as const;

const isTheme = (v: unknown): v is Theme => typeof v === "string" && (THEMES as readonly string[]).includes(v);

/** The saved choice; anything missing, unknown or unreadable (blocked storage) is the default, "light". */
export function readTheme(storage: Pick<Storage, "getItem"> | null): Theme {
  try {
    const v = storage?.getItem(THEME_KEY);
    return isTheme(v) ? v : "light";
  } catch {
    return "light";
  }
}

/** True on a first visit: storage works and holds no choice yet. Settings then shows its one-time hint. */
export function firstVisit(storage: Pick<Storage, "getItem"> | null): boolean {
  try {
    return !!storage && storage.getItem(THEME_KEY) === null;
  } catch {
    return false;
  }
}

/** Save the choice, "system" included, so a saved key also marks the first visit as past. Returns false when the
 *  browser refuses; the choice still holds on this page. */
export function writeTheme(storage: Pick<Storage, "setItem"> | null, t: Theme): boolean {
  try {
    if (!storage) return false;
    storage.setItem(THEME_KEY, t);
    return true;
  } catch {
    return false;
  }
}

/** Paint a choice: the attribute, and the address-bar color (each meta keeps its own media query for "system"). */
export function applyTheme(doc: Document, t: Theme) {
  if (t === "system") doc.documentElement.removeAttribute("data-theme");
  else doc.documentElement.setAttribute("data-theme", t);
  for (const m of doc.querySelectorAll('meta[name="theme-color"]')) {
    const own = (m.getAttribute("media") ?? "").includes("dark") ? THEME_COLOR.dark : THEME_COLOR.light;
    m.setAttribute("content", t === "system" ? own : THEME_COLOR[t]);
  }
}
