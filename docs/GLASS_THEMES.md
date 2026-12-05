# Glass appearance themes

Appearance → App theme now offers Light, Dark, Halcyon Glass, and White Glass.
The latest user instruction replaces the supplied dark/colored visual direction with white glass and monochrome controls. White Glass therefore has no accent picker. Other themes retain their saved accent and logo settings.

## Implementation

Reuses the source-owned Button, icon library, Appearance dialog, theme storage/events, and glass panel selectors. No template, provider, dependency, or third-party branding was installed. ThemeCatalog, ThemeSelect, themeSelect.css, halcyon-glass.css and white-glass.css register and style the choices independently. theme.js and theme-init.js preserve the existing existing theme preference key and prepaint behavior.

Styles are screen-only and scoped by data-theme. High specificity is intentional to override existing Light fallback rules without editing existing stylesheets. White Glass uses neutral white translucent panels, graphite text/actions, gray focus/selection treatments, and static white reflections. Only compact menus/toolbars receive backdrop blur, with opaque fallback and reduced-motion support. No filters are applied to PDF canvases, models, measurement geometry or large tables. Document paper and user palettes remain unchanged.

## Verification

Local browser: all four theme choices switch and persist; White Glass survives reload. Appearance dropdown and actual material-list editor were visually inspected. Screenshots: web/output/playwright/white-glass-selector.png and white-glass-materials.png. Existing Halcyon screenshots are in the same output directory. Full check includes TypeScript, ESLint, tests and branding-validated production build. Two focused tests cover theme registration, monochrome literals, absence of renderer color filters and prepaint restore for all choices. Existing React Router future warnings and pre-existing lint/chunk-size warnings remain.

Authenticated Calendar/Email workflows and native app restarts were not exercised. No changes were made to their integration logic. The marketing website is outside deployment scope.

## Release evidence

All 1,636 tests passed in the complete check, with no TypeScript or lint errors; existing warnings remain. One prior run encountered an intermittent Drive save-deduplication assertion; its isolated 20-test suite and the full rerun passed without changes to Drive code. SHA-256 checks confirm all ten protected baseline files (existing theme styles, entrypoint, Whiteboard, Calendar, Email, brand icons, and fence layout) are unchanged.

Additional local screenshots cover Whiteboard, Calendar, signed-out Email, and 3D controls. No browser page errors occurred. Calendar palette overrides apply to chrome/date navigation only; event colors remain application data. Active 3D controls use neutral backgrounds and readable dark text. The 3D fixture was in Exclude mode; modeled-fence behavior was not revalidated.

Local theme commit: 41f2e9a (followed by the contrast polish commit). GitHub push initially required additional approval; the user approved the specified destination and the commits were pushed successfully. Final implementation commit: ffd3132. Cloudflare worker takeoff version: db0ce00d-8c10-4c82-8fcf-425ded5cebcf. Production: https://app.estimating.studio/. HTTP 200, correct title and exact new entry bundle verified. All four themes restored correctly after reload in the production guest browser; White Glass accent and Calendar chrome are neutral. No application page errors occurred. The existing Cloudflare analytics beacon is blocked by the site CSP; security policy was not relaxed for this cosmetic change.
