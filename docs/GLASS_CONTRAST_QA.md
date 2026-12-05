# Glass theme text contrast QA

Fixed the Halcyon Measure/Markup menu regression: the legacy non-Dark rule independently forced nested menu spans to black. Glass-only selectors now allow labels and icons to inherit their readable foreground. Existing Light/Dark rules are unchanged.

Additional fixes cover canvas zoom controls, primary actions, authentication modes/Google sign-in, signed-out Email action, project metadata submit, assistant Save, estimate toolbar, material-list waste/pricing labels, Calendar palette and selected/today states. Halcyon chrome uses white text on dark action surfaces; White Glass uses dark text on pale surfaces and white on dark actions. Documents, plan/3D surfaces, calibrated geometry, condition colors, and semantic data palettes are not filtered or recolored.

## Browser coverage

22 theme/component checks across Halcyon Glass and White Glass: menus/shared controls, Appearance, material list, estimate editor, Whiteboard, Calendar, Email gate, assistant settings, project metadata dialog, Property Map controls, and 3D settings. The real /auth page was separately inspected in both themes. Screenshots and machine-readable audit results are under web/output/playwright/contrast-* and web/output/contrast-audit-verified.log (local QA artifacts).

After corrections, no chrome text contrast findings remained in the sampled components. The scan composites ancestor backgrounds and supports browser color(srgb) values, excludes disabled controls and document surfaces, and is supplemented by screenshot inspection. Intentional gradient-clipped branding and the user-colored Terracotta test label are excluded from chrome findings. This is a sampled contrast audit, not a claim of complete WCAG certification.

Authenticated mailbox contents, billing transactions, cloud account actions, and external map imagery were not exercised. The property map check covers its controls/loading view. Existing integration logic is unchanged. Full npm run check is required before deployment.

## Full glass surfaces follow-up

A shared glassSurfaces stylesheet now provides translucent panel/control fills, inner rim highlights, restrained reflections, and glass selected states throughout both themes. Appearance, tool menus, floating chrome, component legends, and 3D settings receive bounded background frosting; nested fields and table contents do not add their own blur passes. Document paper, plan canvases, WebGL rendering surfaces, and palette swatches are excluded. Unsupported backdrop-filter environments use higher-opacity surfaces. Chrome dimensions and app behavior are unchanged. The existing 22-case browser audit was rerun with the new surfaces and selected-control contrast corrected before release.
