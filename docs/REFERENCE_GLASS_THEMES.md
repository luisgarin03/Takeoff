# Light Glass and Dark Glass

Two independent appearance choices match the light and dark material direction of https://glassyui.com/components/glass-header and its Panel, Button, Input, Scroll Area and Segmented Control components. The reference site was opened and its actual Change appearance button toggled in both directions. Reference screenshots are saved under web/output/playwright/glassy-reference-* and glassy-button-reference-*.

## Source adaptation

Published MIT registry material tokens were read from https://glassyui.com/r/glass-header.json and the other component registries. The exact neutral base palette is #faf9f7 / #222224 for light and #1c1c1e / #f5f5f7 for dark, with #0067d9 prominent actions. referenceGlass.css adapts the published palette, system font stack, 16px recessed fields, 24px cards, pill shapes, slab shadows, rim highlights, header tint/brightness and focus treatment to existing app elements. App control dimensions and handlers remain in place. This is a source-derived material adaptation, not a copy of the documentation site's page layout or decorative artwork. Generated per-element refraction lenses and draggable segmented-indicator physics are not installed; selection remains the app's existing behavior. No React/Tailwind upgrade or new dependency/provider was introduced.

The five existing glass stylesheets share their chrome selectors with the new theme IDs using equal-specificity aliases. Reversing only those aliases exactly reproduces their prior contents. Existing Light, Dark, Halcyon Glass and White Glass remain independently selectable. New-theme overrides are scoped and screen-only. Document paper, plan/3D rendering surfaces, calibrated geometry, user color palettes, account/payment integration logic and storage keys remain unchanged. The existing prepaint preference recognizes both additions.

## Scrolling and accessibility

Scroll containers retain native browser scrolling. One passive capture listener adds a visibility marker only in Light Glass or Dark Glass; it clears 600ms after scrolling stops. Thin native scrollbars also appear on hover/focus. Tests cover the two new modes, no effect in old modes, duplicate initialization protection and the hide delay. Reduced motion, forced colors and no-backdrop-filter fallbacks are included. Frost is restricted to chrome instead of rendering canvases or large tables.

## QA

22 theme/component cases cover shared menus/controls, Appearance, materials, estimates, Whiteboard, Calendar, signed-out Email, assistant settings, project metadata, Property Map controls and 3D settings. Browser screenshots and approximate composited text-contrast reports are in web/output/. Native theme choice, reload restoration and scroll markers were checked. Intentional gradient branding and user palette text are excluded from chrome contrast findings. Authenticated account flows and complete external imagery are outside this visual QA. Property-map attribution keeps its light background and dark text.

License: docs/licenses/GLASSY_UI_LICENSE.txt. Full release check and Cloudflare deployment identifiers are reported in chat.

Release validation: 1,637 tests passed, plus TypeScript, ESLint and branding-validated production build. A prior full run hit the existing intermittent Drive deduplication assertion; the isolated 20-test Drive suite and full rerun passed without Drive-code edits. The real /auth page was separately checked in both new themes: measured body colors exactly match the reference modes, primary buttons are #0067d9 with white text, and inputs have a 16px radius. Real wheel scrolling moved Appearance from 0 to 200px while the visibility marker appeared and then cleared. Existing-theme CSS was verified byte-equivalent after reversing only the added selector aliases.
