import {initGlassScrollActivity} from "./glassScrollActivity.js";
import {isAppTheme,themeDefinition} from "./themeCatalog.js";
// App chrome theme (light/dark). The <html data-theme> attribute is the source
// of truth — index.html sets it before first paint. This module changes it and
// keeps explicit choices in sync with other tabs; tokens.css does the
// actual theming. Orthogonal to the canvas ☾ invert (opentakeoff_dark), which
// is a per-sheet work-mode preference that flows into the marked-set export.

const KEY = "opentakeoff_theme";
const EVT = "opentakeoff:theme";

function apply(t) {
  document.documentElement.setAttribute("data-theme", t);
  document.querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", themeDefinition(t)?.browserColor || "#121c2c");
  window.dispatchEvent(new CustomEvent(EVT, { detail: t }));
}

export function getTheme() {
  const theme=document.documentElement.getAttribute("data-theme");
  return isAppTheme(theme)?theme:"light";
}

export function setTheme(next) {
  if(!isAppTheme(next))return getTheme();
  apply(next);
  try { localStorage.setItem(KEY, next); } catch { /* private mode — session-only */ }
  return next;
}

// Preserve the legacy Light/Dark toggle for existing callers.
export function toggleTheme(){return setTheme(getTheme()==="dark"?"light":"dark");}

// Subscribe React state to any theme change (toggle, OS flip, other tab).
// Returns the unsubscribe fn, so it can be a useEffect body directly.
export function onThemeChange(fn) {
  const h = (e) => fn(e.detail);
  window.addEventListener(EVT, h);
  return () => window.removeEventListener(EVT, h);
}

// Call once at startup. The pre-paint initializer defaults new users to dark;
// an explicit choice made in another tab syncs here via `storage`
// (which never fires in the tab that set it, so no double-apply).
export function initTheme() {
  initGlassScrollActivity();
  window.addEventListener("storage", (e) => {
    if (e.key === KEY && isAppTheme(e.newValue)) apply(e.newValue);
  });
}
