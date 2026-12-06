# OpenTakeoff

The empty Plan Set landing page uses React Bits Color Bends behind the onboarding panel, with the shared animated ESTIMATING wordmark in place of the blueprint icon. It stays off PDF and Whiteboard workspaces, pauses in hidden tabs, and stays still with reduced motion enabled.

A browser-based construction takeoff canvas. See [the project brief](AGENT_BRIEF.md), [feature map](FEATURES.md), and [user guide](docs/USER_GUIDE.md).

## Features

**Gate placement from 2D Count:** choose single swing, double swing, or top-rolling slide gate, set its opening width, then click the matching Chain-link, Ornamental, or Wood fence edge in 2D. Wood supports single and double swing gates. The gate appears at the clicked location in the 3D model; gate types and quantities stay grouped with their fence condition. See [gate placement and fence standards research](docs/GATE_PLACEMENT_AND_STANDARDS.md).

In the 3D Fence Generator, select a fence run or a drawing, note, or measurement, then choose **Focus** or press `F` to center and zoom on it while keeping the current view direction. With nothing selected, Focus frames the model.

Chain-link rail quantities in the 3D Components panel show total LF and the equivalent 21 ft stock-unit count (rail LF ÷ 21). Ornamental and Guardrail quantities are unchanged.

New users start with the black/dark interface; an explicit light or dark choice remains saved in the browser. Windows desktop installs register `.otk` project files with the OpenTakeoff blueprint icon.

The star beside the top page selector opens a compact quick-access list of bookmarked pages. It includes manual page stars and pages automatically bookmarked by saved markups, and reopens closed bookmarked pages directly.

After plans are first added to a newly created project, OpenTakeoff starts one background all-plans search using the built-in default scope keywords. It adds the resulting marks without opening the Find panel or changing the current page. Reopening an existing project does not restart this automatic search.

PDF Find search jobs—including highlight rectangles, colors, and shown/hidden state—autosave with the project and return after a browser refresh or project reopen.

**Text selection:** choose the **Select text** rail tool or press `Shift+T`. PDFs with embedded text support ordinary drag selection and copying. On flattened, scanned, or image-only sheets, activating the tool runs local full-page OCR and builds a selectable text layer over the drawing. If no readable full-page text is found, drag a box around the desired text to use the editable **Text extractor** and its **Copy text** action.

- Centered landing card with Open Recent project shortcuts, including saved author and last-modified details.

Project sharing is currently hidden in the app. Its implementation is retained behind `SHARING_UI_ENABLED` for future use.

- Responsive workspace controls, viewport-sized Cloud and User Guide windows, and stacked project details on phones. Narrow screens retain every toolbar control with vertical scrolling.

**Share from Google Drive:** each local project row has Share. Select the original `.otk` and supporting files with Google Picker, enter a recipient email, and grant read/download access. Google sends sharing emails for newly granted access; the Cloud inbox shows invitations. Recipients select files, download them from the sender's Drive into their own desktop-synced Drive folder, and open the imported project. Requires [sharing setup](docs/DRIVE_SHARING.md).

**Theme & logo** provides live logo colors, Shimmer/Solid/Pulse/Morph/Rainbow effects, brightness, speed, and light/dark appearance controls.

Cursor theme offers Default (original grayscale), Red, Blue, Pink, Orange, Purple, Green, and Yellow. It changes immediately and saves in this browser independently of logo colors; Reset logo keeps the cursor choice. Drawing, text, pan, and resize retain their cursor roles. Busy cursors use the included static fallbacks.

The User Guide includes a clickable topic index, visual control references, and app screenshots, with scrolling contained inside the guide.

The toolbar **User Guide** opens a centered, internally scrolling manual with button references. The live canvas zoom percentage sits immediately to its left so magnification remains visible across toolbar tabs. **Project → Open Recent** expands saved workspace links.

The **Project** menu creates named projects with an optional submission date and status. Those details travel with browser autosaves, cloud saves, and portable `.otk` project archives.

**Post foundations:** the 3D component legend shows fence height plus foundation depth (for example, a 6 ft fence with a 3 ft foundation is 9 ft overall) and adds a **Concrete foundations** quantity in cubic yards. The 3D model places a scaled cylindrical foundation beneath each generated fence post and Guardrail support. **Concrete foundations** settings are per condition; automatic sizing uses 18 in diameter × 3 ft depth through 6 ft fence height, 18 in × 4 ft at 8 ft, 18 in × 4.5 ft at 10 ft, 30 in × 5 ft above 10 ft and below 36 ft, and 30 in × 12.5 ft from 36–46 ft. Guardrail defaults to 18 in × 3 ft. Turn off **Use recommended foundation sizing** to enter a custom diameter and depth. The volume uses π × radius² × depth for every unique generated post footing and Guardrail support footing; it does not add waste.

**Fence Material Calculator:** open it from the Project menu, the canvas rail, or the calculator button on a Takeoffs condition. Seven rule-driven calculators cover privacy, board-on-board, chain-link, vinyl, ornamental aluminum, temporary fence, and post/concrete work. The selected calculator includes an isometric fence preview with live length, height, panel, post, and gate context. The active condition's LF or EA quantity is imported automatically; results update instantly, can be saved as browser-wide presets, and selected material lines can be added to the condition's existing Supporting Materials estimate. Project-specific calculator values autosave and travel with local, cloud, and `.otk` project saves.

**Floating calculator:** open the calculator button on the right canvas rail for a draggable, persistent calculator. Enter feet and inches directly in expressions such as `10' - 4"`; answers with length units display as feet and inches. It supports standard arithmetic, parentheses, square, square root, reciprocal, and memory keys. The expression engine uses the open-source [mathjs](https://github.com/josdejong/mathjs) library under Apache-2.0.

**Property Map Takeoff:** open **Project → Property Map Takeoff** to locate a U.S. address, view USGS aerial imagery, and measure distance, area, and counts. Measurements save in this browser and can be exported as CSV. **View in Google Maps** opens the same address in Google Maps as a separate reference view; measurements in OpenTakeoff use USGS imagery.

**3D Fence Generator:** open the generator from the takeoff rail to visualize calibrated Linear and Polyline runs as chain-link, ornamental, Wood, or Guardrail fence. Assign a fence type, configure automatic post spacing, fabric, rails, gates, and individual fittings, and choose a split plan-and-3D view or a dedicated 3D view. Toggle **Plan** to see the calibrated PDF sheet beneath the fence. Use **LF & counts** in the 3D toolbar to show or hide edge measurement and component-count labels across all visible fence conditions. Collapse the settings sidebar to give the model more room. Scrolling advances the perspective camera by a fixed distance per wheel movement, so it stays responsive up close; right-drag pans at a fixed world distance per pixel. Choose **Fly** to navigate with W/A/S/D and mouse-look; use the **Speed** slider (10× by default, adjustable from 1× to 50×) or press `-` / `=` while flying. Space/C moves vertically, Shift adds a 3× boost, and Escape returns to orbit. If the browser blocks mouse lock, click-drag in the 3D view to look around. Toggle **Color map** to color components and show matching 3D callouts. The settings list and upper-right viewport legend group quantities under collapsible fence-condition headings, with each condition calculated separately. The viewport legend lists only nonzero components with matching colors and LF or count values; chain-link connections distinguish **3-way posts** and **4-way posts**, with larger intersections listed as **5-way+ posts**. Use its eye button to hide or reopen the legend. Use **LF** or **SF** to switch fabric quantity; rails always show LF. Fabric and rail quantities display as **LF** without a redundant “ft” prefix. Component eye buttons control that component type across conditions, while condition visibility switches hide or show the matching fence geometry. Shared Polyline posts render and count once; extruding again from a shared junction reuses its post ID, and nearby saved junction anchors snap back to their Polyline vertex so the corner and 3-way/4-way post do not both count. Legacy shared-post links are matched only when their points are within two sheet pixels, preventing copied IDs from joining distant runs. Fabric unit and component visibility settings save with the takeoff IDs. Wall labels show Chain-link LF and nonzero line-post counts, Ornamental LF and panel counts, Guardrail route LF, and Wood fixed-fence LF and gate-opening counts. Use **Measure** to click two ground points for a distance; nearby fence points snap under the cursor. Use **Draw** to drag a saved line on the ground or **Note** to place and save a text label. Click a drawing, note, or completed measurement in the 3D view to select it; a red **×** appears beside the selection to delete it. **Drawings & notes** lists saved annotations. The last focused sheet page restores after refresh. The workspace reports its own layout quantities and can export Blender-ready GLB, glTF, OTK3D project archives, standalone browser HTML, PNG, and CSV. In **Export**, choose whether to include saved drawings, notes, and the current measurement, and whether to include a quantity summary. Quantities appear in the browser HTML and PNG, and are embedded as metadata in 3D model and OTK3D exports; **Quantities CSV** always contains the quantity table. GLB, glTF, OTK3D, and HTML exports include the ground plan when **Plan** is on; the standalone HTML viewer loads its 3D engine from a CDN and requires an internet connection.

**Procedural Wood Fence:** choose **Wood** for a condition to create privacy boards, evenly spaced pickets, two or three backer rails, shared square posts, caps, fasteners, concrete footings, and gravel beds. The defaults use a 6 ft height and balanced bays up to 8 ft; choose shorter final bays or edit the condition's lumber, post, finish, footing, and optional component settings. Single and double swing gates can be placed from the 2D Count tool; generated leaves pivot independently, include diagonal compression braces and hardware, and leave openings in the fixed fence. Per-condition quantities distinguish fixed fence LF from gate-opening LF and count the generated panels, rails, pickets, posts, footings, and other configured parts. Wood geometry checks flag angled connections that cannot be represented by the square-post layout. These are configurable estimating defaults; verify dimensions and hardware for the selected product before ordering.

**Ornamental 3D Fence:** assign **Ornamental** from **Fence type** to generate a separate square-post, rail, and picket layout alongside any chain-link conditions. Settings are shared by each stable condition on the selected sheet and saved with the project. Configure fence height, bottom clearance, maximum panel span, picket spacing, 2 or 3 rails, member sizes, finish color, and the supported swivel angle. By default, straight sections use the specified maximum span and leave any remainder as a shorter final bay; choose **Symmetric bays** to distribute the section evenly instead. Explicit connected Polyline junctions share one post, while visual crossings do not. The same generated panels, posts, gate leaves, and brackets drive the viewport, color map, material quantities, and exports. Each condition group includes a color-coded Ornamental panels count from its generated panel IDs. In the 2D page, Ornamental edge labels show LF and generated panel counts; end posts use perpendicular T-bars, intermediate posts and corners use circles, 3-way posts use triangles, and 4-way posts use squares. Chain-link edge labels show LF and line-post counts. Add single or double swing gates on a straight edge, set the opening offset and width, and move each leaf around its own hinge pivot. Material quantities report fixed fence LF, panel count, total rail LF including gate leaves, pickets including gates, post types; straight intermediate ornamental supports count as Panel posts, with no line-post classification, flat and swivel brackets, gates, hinges, latches, keepers, drop rods, and caps. These are configurable estimating assumptions; confirm product-specific dimensions and hardware against the selected manufacturer's submittal. Standalone HTML uses a Safari import-map compatibility shim and a mobile-sized plan texture; it still needs internet access to load its 3D engine.

**Guardrail 3D:** choose **Guardrail** in the per-condition fence type selector to show a procedural W-beam along calibrated takeoff paths. Supports station every 6 ft across connected turns; amber-yellow visual markers appear only at open ends. The 2D page marks each open end with a yellow line perpendicular to its route. The quantity row is the calibrated plan path in LF and stays independent of support spacing and visibility. [TxDOT quantity-rule research](docs/GUARDRAIL_QUANTITY_RESEARCH.md) records the separate bid measurement boundaries for steel rail, transitions, terminals, cable barrier, and concrete barrier; this phase does not calculate those bid quantities.

**Connected Polyline selection:** in Select, clicking any branch highlights the whole connected Polyline. Move, copy, duplicate, flip, relabel, transfer, and delete apply to its connected runs together; vertex handles remain on the clicked run for point editing.

Polyline vertices and endpoints carry persistent unique node IDs. A junction shared by connected runs uses the same node ID in each run, so editing and post counting can recognize it as one point. Generated 3D posts, rails, gate parts, and fittings carry namespaced component and instance IDs; the model metadata and quantity rows use those IDs to identify components and count shared posts once.

In full **3D** mode, the 2D canvas toolbar is hidden and a dedicated 3D header holds the camera views, navigation, markup, plan, color map, speed, and projection controls. **Split** mode keeps the 2D toolbar available.

In **Split** mode, drag the vertical divider to resize the plan and 3D preview. The divider stays between 25% and 75%; focus it and use the arrow keys for keyboard resizing.

**Fence configuration:** choose a condition and open **3D Fence Generator** from the canvas rail. Choose **Chain-link**, **Ornamental**, **Wood**, **Guardrail**, or another fence type in that condition's 3D settings; settings, visibility, and generated quantities are managed there per condition and sheet. Chain-link post types, spacing, and 2D post symbols follow those settings. The former 2D Chain-Link Fence Posts calculator and standalone Ornamental panel layout have both been removed to prevent competing settings and quantity totals. Older ornamental assignments and panel spans migrate into the 3D condition settings when a project loads. **Measure > Polyline** (`J`) can start in open space or branch from an existing Polyline only. Select a Polyline point and click its nearby **Extrude** button, or click directly on the Polyline path, to start a connected branch. Linear measurements are not valid extrusion sources and show a message when selected. Branches share junction nodes: moving a connected point reshapes every joined run, and deleting a Polyline removes its connected runs and posts together. Neither fence configuration changes source lines or measured LF.

**Whiteboard Chain-Link Materials Calculator:** open Whiteboard **Add → Chain-Link Materials Calculator**, directly below **Estimate Document**, to turn fence runs and construction details into an editable supplier material breakdown. Calculate concrete from each post type's hole diameter and depth, estimated post counts, bag yield, and extra allowance. Add supplier-specific rows and download a formatted, paginated supplier PDF.

Each condition can also choose **No mark** (the default), repeating **circle** markers, or repeating **X** markers for its Linear takeoffs. The optional markers make same-color conditions distinguishable on the canvas and exported marked PDFs without changing geometry, calibration, or LF totals.

Fresh workspaces start with **Chain Link Fence**, **Wood Fence**, and **Aluminum Fence** conditions when the user's reusable condition library is empty. Existing projects and saved library templates remain unchanged.

The live Takeoff summary uses the active condition's line color on its left edge, so the current measurement color stays visible while drawing and reviewing totals.

While tracing a Linear measurement, every new vertex receives a brief drafting-marker confirmation and the connected segment draws into place. The effect stays lightweight and is disabled when reduced motion is requested.

Drawing tools use thin dark-cobalt full-page crosshair guides so the active horizontal and vertical alignment remains visible over bright plan sheets.

Each condition row in the Takeoffs panel includes a page-pin dropdown. It lists every distinct page where that condition has measurements in loaded PDF/page order, using the known sheet name, and opens the selected page directly. The control is disabled until the condition is used.

Each condition row also includes an **eye** button. Turn it off to hide that condition's measurement graphics, linked automatic callouts, and linked chain-link post overlay from the live plan, downloaded page, printed plan, Marked Set PDF, and page imported to Whiteboard. The condition, quantities, and Report totals stay intact; turn the eye back on to restore the graphics. Existing projects default every condition to visible.

Changing the active condition only affects new measurements. To move an existing measurement, select it, click the on-canvas **Transfer to condition** button beside the selected measurement, then click the destination condition in the Takeoffs panel. Clicking elsewhere or pressing Escape cancels; completed transfers can be undone.

Local **Save project** reuses a previously selected file handle only for that same project; **New project…** starts with a fresh named save destination. After plans are imported into a named local project without a destination, the save prompt can create the first complete `.otk` immediately or **Save later** can return to the project while browser recovery storage protects the work. The app continues its fast browser recovery save after edits, then coalesces portable-file updates until 30 seconds of idle time once a destination exists, with a two-minute maximum wait during continuous work. Expensive archive rebuilding runs only while the app is otherwise idle. **Save.. → Choose a new location / Save as** always chooses a new destination. Google Drive projects use a stable-ID-backed, human-readable `Estimate save data/Projects/<Project Name>/` folder (existing tagged project folders retain their location) containing `<Project Name>.otk`, with `PDFs/` and `Assets/` created only when those separate files are needed.

Cloud Projects now provides scoped folder navigation, persistent project authors, complete-folder ZIP export under **This project → Download Locally**, and opening through a user-selected Google Drive for desktop folder. See [workflow and validation](docs/CLOUD_PROJECT_LIBRARY.md) for browser support, export limits and deployment requirements.

**Optional Google Drive files:** connect Drive separately in Cloud > Profile, new saves from This project use Drive for the project archive, original PDFs and board assets. Supabase remains authoritative for users, state and sharing; an authenticated Edge Function serves private file chunks to authorized members. Existing Supabase/local projects stay unchanged. Downloads verify file identity and stop on cancellation or an account change, including during the final local cache write. This saves Storage capacity, but proxy transfers still use Supabase egress. Backend setup and live acceptance are required: [Drive setup and implementation report](docs/GOOGLE_DRIVE_STORAGE.md).

**Optional Supabase cloud:** email/password accounts and Google sign-in on the web, private cloud projects, version-checked saves, sharing, and original-file storage alongside the existing local autosave and `.otk` backups. Configure `web/.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; never use a secret/service-role key. Database and email setup are required before cloud use. Google credentials stay in Supabase; the current Android wrapper retains email sign-in until native OAuth return support is added. See [Supabase setup and implementation report](docs/SUPABASE_SETUP.md).

Portable projects: **Project > Save project** asks for a filename and opens a Save As location picker in supported browsers (otherwise a named download). Once a supported browser grants a retained file handle, background portable saves update that same `.otk` without reopening the picker or interrupting drawing. The handle is retained per project and reused after reopening when write permission remains granted; background work never triggers a permission prompt. The single file contains the plan PDFs, takeoff data, scales, markups, RFIs, tabs, and revisions. **Project > Open project** restores it into a separate local workspace without replacing the currently saved project.

Projects whose full plan set exceeds the 1 GB portable limit can use **Project > Save.. > Marked pages only**. The compact `.otk` keeps full-quality PDF content for measured pages, pages with markups/notes, and page bookmarks—including pages referenced by saved revisions—while omitted pages become tiny placeholders that preserve the original page numbers. Reopening shows a clear compact-project notice. **Import missing files** accepts the original folder, PDFs, or a ZIP and restores only exact filename/size/hash matches, so existing measurements cannot be attached to a different drawing revision.

When a local multipage PDF is added to the Whiteboard, choose **Separate pages** to place every PDF page as its own card, or **All pages in one** to keep a single card with page navigation. A one-page PDF imports immediately without showing the choice.

Longer plan loads and renders, Find scans, exports, and project saves share a white four-bar loading indicator, so work in progress is visible until the operation finishes.

Transient canvas and desktop-update notifications use one compact, rounded toast surface in light and dark themes. Loading toasts include the animated four-bar app loader, with the saved theme accent applied to the loader and toast edge.

Takeoff-to-Whiteboard imports replace their loading notification with a clear success or failure result after the Whiteboard finishes ingesting the generated plan file, including when the board was already open.

**Project > Download this page** exports the complete current sheet as a lightweight one-page PDF with its takeoff lines, notes, and markups, without the automatic condition/quantity labels or a report cover. Before downloading, choose **Compact**, **Balanced**, or **HD** and compare the estimated file-size range. Compact and Balanced retain readable construction-plan text with progressively lighter compression; HD preserves the smallest callouts at the largest safe resolution. Oversized HD sheets are fitted automatically to the browser-safe 16-megapixel raster ceiling instead of failing. The completed size is reported after export. The visible plan is flattened to a bounded page image, leaving source OCR/search text, hidden text, fonts, forms, annotations, metadata, and complex resources behind. Long markup captions wrap into bounded 12-point multi-line boxes with a translucent paper background, so they stay readable instead of running across or beyond the page. The estimating canvas uses those same sheet-relative text, box, stroke, and arrowhead dimensions: zoom enlarges the plan and its markup together, making the live placement an honest preview of the downloaded PDF. Visible Find jobs are included as keyword highlights in their selected colors. In side-by-side view, it uses the last-clicked sheet.

**Sheet and file navigation:** the current-sheet selector groups every loaded PDF as a collapsible set and nests its pages directly underneath, so large multi-file projects no longer become one flat page list followed by a separate file list. The active PDF opens automatically and the currently displayed page keeps a condition-color highlight in the nested list; expand or collapse any other PDF without navigating away. Use the trash control beside a file's page count to remove that PDF from the current project while retaining its takeoffs and markups. Star individual pages in the nested list or sheet tabs, and star complete PDF headers independently. Pages with saved markups are bookmarked automatically and show a blue pencil instead of a star; removing the final markup removes the pencil while preserving any manual bookmark underneath. Favorite PDFs stay first without changing their internal page order. Manual favorites survive closed tabs or temporarily unavailable files, autosave, restore with revisions, and travel with portable project files; pencil markers derive from the project's saved markups.

Use the keyboard **Left Arrow** and **Right Arrow** keys to run the same previous/next page actions shown around the current-page selector in the Sheets toolbar. Navigation stays within the active PDF and pauses while typing, using a menu or dialog, drawing an unfinished measurement, or viewing sheets side by side.

In **Select** mode, takeoff markups render and hit-test above the PDF's selectable text. Clicking an overlapping note, callout, cloud, arrow, or highlight selects the markup first; PDF text remains selectable anywhere no markup occupies the pointer location.

Completed **Linear**, **Curved Line**, and **Surface Area** measurements can be extended in place: select either endpoint diamond, choose **Continue from this end**, and trace the added segments. Finishing preserves the original condition and wall settings, recalculates the same measurement, and records the extension as one undoable edit.

The Markup menu includes **Draw** for opaque freehand plan ink. Click its disclosure row to expand the color-and-brush widget directly beneath Draw, choose from the shared ten-color construction palette, set the brush from 1–24 px, then press and drag on the sheet. The selected color and size are remembered in the browser. Draw strokes scale with the plan, can be selected and moved like other markups, participate in Undo/Redo and project saves, and are included in downloaded pages, Marked Set PDFs, and pages imported to Whiteboard.

The Markups panel follows the canvas selection: the matching row receives a clear selected treatment and scrolls into view, with its color, line style, weight, text, and RFI controls immediately available. Clicking a panel row also selects that markup on the canvas. A selected text-note leader shows a blue endpoint handle; drag that handle to repoint the arrow without moving its text box. Use the red × beside the selected arrow tip, or the × in its Markups row, to remove only the leader while keeping the text box. Markup creation, deletion, movement, text/style changes, and leader placement, repointing, or removal share the chronological Undo/Redo history with takeoff shapes.

Dragging a callout or a text note with a leader moves the note end while keeping the arrow tip anchored to the plan target. The leader stretches or shortens during the drag, and undo restores the prior placement.

Count takeoffs use the same condition-colored square with a white outline on the live canvas, downloaded pages, Marked Set PDFs, and pages imported to Whiteboard; export never substitutes a circle.

**PDF text search:** click **Find** in the sheet toolbar or press `Ctrl+F` (`⌘F` on Mac). A non-modal panel opens at the right below the toolbar and fills the available height without starting a scan. Drag its header to move it; the panel stays within the screen, and its Find, Help, and close buttons remain clickable. Search controls start expanded; use the arrow beside Matching pages to collapse or expand them. The collapsible **Plans to search** list starts with every loaded PDF checked; uncheck any plans to exclude them. **Find in all plans** scans only the checked plans, minimizes the panel, and keeps searching in the background; a progress control can reopen Find, and the panel returns automatically when the scan finishes. Enter comma-separated terms or use the scope suggestions. **Find in this PDF set** searches every page in the focused PDF file, and **Find in this page** searches only the focused sheet. Keywords use whole-word boundaries, so **gate** does not match inside **aggregate** or **gated**. Every run becomes a separately controlled Search marks job with its own editable highlight color, show/hide control, and remove button; these job rows expand without a nested scrollbar, and repeated matches across visible jobs are deduplicated. **Unmark all pages** hides every job without deleting it, and **Remove all** clears the completed searches. The PDF remains available for pan, zoom, and drawing while the panel stays open. Results are grouped into a clickable page list with the keywords and match counts found on each page, and the previous/next buttons move between matching pages. **Hide 1 match pages** removes one-match pages from that list and its navigation without deleting marks; the corresponding Show control restores them. **Rank** sorts the remaining list from the pages with the most matches to the fewest; clicking it again restores plan order. **Download JSON File** saves the complete latest search—not the currently filtered list—with ranked pages and PDFs, keyword totals, exact matched text and bounded context, available normalized coordinates, page size/label metadata, and deterministic construction categories. Zero-match PDFs remain in the document ranking, and no PDF is rescanned for the download. Visible highlights are also included by **Project > Download this page** in their selected colors. Open the panel's **Help** tab for usage guidance, or close it with × or the active **Find** toolbar button. Pages with no usable selectable text can fall back to local, in-browser OCR; choose Automatic, Ask first, or Off under **Project > PDF opening & OCR**.

**Fast PDF opening:** new imports and saved projects use Fast auto-detect by default. Previously verified plans reuse their compatibility result, while a new or unverified plan checks only its first page instead of blocking on an every-page render. Later pages are validated when opened. Choose **Project > PDF opening & OCR** to switch to **Verify every page** for a stricter import/startup check. Compatibility results are stored alongside the local plan or cloud sheet manifest and are discarded when that PDF is replaced.

**ChatGPT Project Assistant (optional):** triple-click or triple-tap the app logo, then open the **AI** drawer from **Experimental tools** to find both ChatGPT choices in one place. **Open ChatGPT ↗** launches the regular `chatgpt.com` experience in a new browser tab using the user's existing ChatGPT account; it does not require or modify the API assistant. **Project Assistant** opens a familiar browser-style chat over Project, Sheets, Takeoff, Whiteboard, Report, and calculator views. The resizable panel has a normal message composer, prompt suggestions, New chat, a collapsible Project context section, compact conversation options, and left/right docking. It uses the official OpenAI Responses API through a Google-authenticated Netlify function; `OPENAI_API_KEY` and `OPENAI_MODEL` are server-only and are never placed in the browser bundle, local storage, IndexedDB, or `.otk` files. The estimator explicitly chooses Current page, Selected elements, Current PDF set, measured/bookmarked pages, or Entire project context. The browser sends conversation text and only the bounded structured results of tools the model requests—never an entire source PDF. Client metadata is excluded unless enabled. Selectable PDF text and the existing local Find/OCR workflow remain in the browser; the assistant can ask that workflow to mark keywords without uploading pages. OpenTakeoff's existing totals engine remains authoritative. Bookmark, metadata, SOW, and RFI changes appear as approval cards, reject stale project revisions, and provide an immediate assistant Undo. Chat persistence is opt-in and backward-compatible; no project indexing or vector store is used. Leave either server variable unset to disable the feature cleanly. For local testing use Netlify Dev rather than the plain Vite server, and review [the user guide](docs/USER_GUIDE.md#15a-chatgpt-project-assistant) for privacy, citations, approvals, cost, and troubleshooting.

**Whiteboard:** arrange reference PDFs, images, and editable notes in a separate pan/zoom workspace with zoom up to 400%. Its top toolbar uses the same compact 58px frame and subtle workspace border as the estimating toolbar; PDF detail, item count, save state, and zoom use the same compact monospaced status treatment as the Takeoff header. Selecting a file, note, arrow, or rectangle places a red **Remove** action at the top-right of that object instead of adding a delete control to the toolbar; the button stays the same readable screen size while the board zoom changes. Paste clipboard text, images, or supported files directly onto the board. Ten inline swatches label each file or note header independently; click its selected swatch again to restore the original header. Edit note titles inline, and keep note-body colors separate. These changes autosave with the board and travel inside `.otk` and cloud project files.

While viewing a plan, use **Sheets > Import to Whiteboard** to place only the currently focused page on the Whiteboard. OpenTakeoff preserves that original PDF page as vector content and adds its measured takeoff lines, saved markups/notes, and visible Find highlights over it before importing the one-page working PDF. Imported Takeoff pages receive a full plan-scale board footprint, become selected, and open fitted large in the Whiteboard viewport instead of shrinking into a whole-board overview; this also provides substantially more close-up range before the 400% zoom ceiling. This avoids compressing the plan before Whiteboard export, so HD output retains the source's fine text and linework. Text notes and markup captions stay upright on source pages carrying 90°, 180°, or 270° PDF rotation. Protected or unusually large pages fall back to the maximum-detail HD raster. Automatic colored condition and quantity labels are omitted so they do not duplicate notes you add manually.

Every Whiteboard can contain multiple compact, movable Scope of Work panels sized in proportion to its plan cards. Their plan-scale type, row height, padding, and branding header stay compact on the board and use the same dimensions in PDF exports, so the worksheet does not visually overpower an adjacent construction sheet. Use **SOW panel** in the toolbar to add a blank panel, or use the duplicate button in a panel footer to create an independent copy beside the original; the adjacent × deletes only that panel. Each panel footer has its own editable name, so different scopes stay visible at the same time instead of reusing one worksheet. A panel header is one framed section with the Beitzell Fence Company logo centered on the left and an editable takeoff-title field centered on the right. Both sides use matching horizontal inset spacing on screen and in PDF exports. Drag the divider between them to resize the logo area independently. The default title is **FENCE TAKEOFF**; the former fixed “Project Estimating Worksheet” subtitle is not shown. The **SOW** section heading below the frame is editable too. Hover the logo to choose a custom PNG/JPEG/WebP/GIF/BMP logo or restore the default. Drag the header to position a panel or drag either side resize handle to change its saved width. **+ Line Item** creates a color-coded description, while **+ Title** creates a simple bold black heading without color controls. Click a line item's color dot to open the full palette; it may extend beyond the panel edge so every swatch and the custom-color control remain visible. Titles and line items can be edited, converted to uppercase with their **AA** action, duplicated, deleted, and reordered together. Their text fields enable the browser's English spelling, grammar, and autocorrect assistance; right-click underlined text for available corrections. Wrapping occurs between complete words on screen and in PDF exports. All panels, names, logos, titles, colors, ordering, widths, and board positions use the normal undo/redo and project save paths. Full-board, paginated, and selected-area PDF exports include every panel at its saved position while omitting editor-only controls.

Completing a takeoff measurement automatically maintains one final line per condition in the first Whiteboard SOW panel in the format `[combined measurement] - condition name`. Additional measurements for that condition update the same line instead of adding duplicates. The value uses the same role-aware arithmetic and condition multiplier as the live condition total; waste remains report/order-only. Linear totals sum their precise LF first and then round the final combined value up to the next whole foot without changing the precise takeoff quantity. The line uses the condition color. Each condition row also has an **Auto** callout toggle, enabled by default. When enabled, each new measured segment receives its own persistent plan text box and arrow showing `[measurement] - condition name`; when disabled, new measurements skip that plan note while the combined Whiteboard SOW total continues updating. Turning the toggle off does not delete existing callouts. The condition total and existing callouts stay synchronized when geometry, quantity, condition assignment, condition name, or condition color changes; deleting a takeoff updates the total and removes that segment's callout, while deleting the condition's final takeoff removes its automatic SOW line. Undo restores both. Manual SOW rows and manually duplicated automatic rows remain independent. New documentation is still created only at a completed-measurement commit, not while creating a condition, previewing points, copying/pasting, or loading a project.

Draw colored arrows or transparent outline rectangles over whiteboard references by choosing the matching tool, selecting one of the ten palette colors, and dragging in any direction. Switch back to **Select and move** to click an arrow shaft/head or rectangle edge, drag the whole drawing, adjust its visible handles, or delete it. Drawings keep a generous invisible hit target without making the exported stroke heavier. They participate in the board's undo/redo, autosave, `.otk`/cloud persistence, and PDF export; older projects continue to open normally. The bottom-left **Draw > Markup > Arrow** tool remains the separate arrow workflow for plan sheets.

Select a pasted or imported image and choose **Crop** to trim it with eight edge/corner handles. The outside area dims while editing; **Apply** commits one undoable crop and **Cancel** restores the exact previous view. Cropping is non-destructive: the original attachment stays embedded, crop metadata survives save/reload, and the image can be cropped again without creating replacement blobs. Whiteboard PDF export includes only the visible cropped portion.

**Markup shortcuts:** assign a custom **Ctrl+key** binding to each markup tool from its **Draw > Markup** menu. Bindings are unique per key, can be cleared, and stay in the current browser rather than changing saved project files. Ctrl+F and existing undo/copy/paste/duplicate chords remain reserved.

**Whiteboard PDF:** use **Export whiteboard as PDF** for one custom-sized page fitted to all note cards, attachment content, arrows, and rectangles, including offscreen items. Use **Export whiteboard as pages** for a multi-page Letter-landscape PDF that is easier to share or print while preserving the same board arrangement. **Select Content to Export** opens the persistent **PDF Export Pages** manager: use **Add Area** to draw any number of custom world-coordinate rectangles, or **Select Pages** and click a PDF/image card to add its exact content bounds and current PDF page. Exact-page entries stay linked when their card moves and can capture several pages from one multipage card. Rename/reorder/duplicate/delete pages, choose each page's paper size, orientation, and Standard/High/Maximum quality, preview the result, then download all entries in order as one PDF. Export selections survive normal project saves, pan/zoom never changes their geometry, overlapping regions are allowed, and their outlines and page labels are visible only while the manager is open. The outlines, labels, handles, and manager controls stay out of the PDF. Custom pages are rendered sequentially and independently, with progress and cancellation, so several distant or very large selected areas are never combined into one giant raster. The legacy full-board exports retain their shared **Compact**, **Balanced**, and **HD** selector and size estimates. Every mode includes note titles, header colors, swatches, note-body colors, text, drawing shapes, and only the visible portion of cropped images. Attached PDF pages are flattened into bounded JPEG page images, and imported images are re-encoded/downsampled when useful, so source OCR, hidden text, fonts, forms, annotation data, metadata, and complex PDF resources do not make the shared file unnecessarily heavy. Notes and SOW panels are freshly rendered at the selected quality; Whiteboard arrows and rectangles remain sharp vector overlays. All content is clipped at page or selected-area edges without stretching.

Whiteboard PDF attachments have a **PDF detail** slider and **Refresh** action for sharper previews on demand; detail changes only sharpness, so PDF/image content, notes, and drawings keep identical board coordinates in single-page, paginated, and selected-area exports. High-resolution renders are bounded to protect browser memory.

Measure construction plans with existing canvas tools, snapping, and reports. The **45°** angle lock is optional and off by default; turn it on when you want straight segments to align to the 45° family. The optional **Trackpad** control adds relative touch or mouse aiming and tap-to-place without covering the target with your finger. At overview zoom, each finished sheet also has a local preview raster; its Diagnostics control is adjustable from 10–100% of the base raster (50% default), while the full-resolution sheet remains available for normal and detailed viewing.

The responsive drawers provide larger workspaces, adapt to phones and tablets, and share expanding condition-name inputs with the toolbar. Long measurement hover details wrap into a bounded card. Canvas Text notes edit directly in their annotation box with a large, resizable multiline field, accept line breaks, and wrap automatically (Enter for a new line; Ctrl+Enter to place). Each text box also has a leader-arrow control that stays proportional to the note while zooming: arm it, click the plan point the note should identify, and the same leader is retained in marked-page PDFs and Whiteboard imports. Startup uses the attributed Uiverse rain background and Blueprint app icon.

## What's in the box

The React app is in `web/`. Its virtual trackpad reuses canvas coordinates, snapping, and measurement handlers. Trackpad Settings provides a session-only Show toggle plus live width (50–100vw), height (40–150px), and opacity (35–100%) controls; it defaults to 75vw × 60px at 90% opacity. No extra dependency or persistence is required.

Web/PWA, Android and iOS launchers, and Windows Electron installer assets are included. Artwork credits ship at `/credits.html`; see [third-party notices](THIRD-PARTY-NOTICES.md).

Run `npm install` and `npm run dev` in `web/` with Node 24; validate with `npm run check`.

Selecting **Locate Google Drive Folder** now immediately displays that selected local folder’s actual files and subfolders. Use breadcrumbs, Up, Refresh folder, and search to navigate within the selected folder. Double-click a folder or `.otk`, or select it and choose Open folder/Open project. Other file types are listed without launching them. **Cloud Projects** returns to the cloud library. Local listings work offline and do not require Drive folder-list API deployment; they show file modification times and saved project editor metadata. Opening a selected `.otk` uses the normal local importer and does not automatically bind it to a cloud version.

Cloud Projects starts with Sign in/Create account when signed out. After sign-in, an accessible previously selected source folder reopens; otherwise choose a source folder. The cloud project list is loaded only after choosing **Browse cloud library instead** or **Cloud Projects** in the local browser.

Each `.otk` row in the selected local folder has an **Open project** button to open that file directly.

The selected-folder browser puts `.otk` files first, then folders ordered newest first. **Last modified** shows the filesystem timestamp for a file; a folder shows its **Latest file change**, the newest timestamp found recursively inside it (the browser cannot read the folder’s own Windows timestamp). Empty/inaccessible folders show Unknown. **Modified by** uses `project_metadata.lastModifiedByName/lastModifiedByEmail` recorded on new authenticated saves, independently of the original author. Older files and files edited outside the app may not identify an editor; no identity is guessed. Scanning reads file metadata and only inflates project manifests, not PDF/image assets, with depth/entry limits; reading synced archives may trigger Google Drive hydration.

**Create New Source Folder:** in the source-folder screen, choose a parent location in your Google Drive for desktop mount. Confirm creation of the fixed `Estimate save data/Projects` structure. If the source already exists, choose **Use Existing Folder**, **Choose Another Location**, or **Cancel**. Successful creation/reuse automatically remembers the source and opens Projects; no second Locate action is needed. Cancellation before confirmation creates nothing. Creation and remembered-source setup access only the chosen parent and immediate Projects listing, without a recursive drive scan. The browser remembers a directory handle rather than a hard-coded drive letter. It cannot reliably verify that the selected location is synced by Google Drive.

When signed in, your account avatar and display name appear beside the ESTIMATING logo. Select either to open Profile, view your email, edit your display name, or log out. The default name/photo come from Google account metadata; a saved display name takes precedence. Missing or unavailable photos use initials.

Report appearance includes Blueprint, Forest, Graphite, and Classic Paper presets, plus custom JSON theme import and Reset.

Open-sheet tabs live in the Sheets toolbar; schedule import is available from Draw → Measure → Schedule.

### Estimating toolbar and account

Project, Sheets, and Takeoff tabs organize the existing toolbar without resetting
the estimate. The logo and account stay outside the tabs. Profile includes account
cards and a Subscription section with configurable $40/$50/$60 monthly plans.
Production builds can connect Supabase accounts to RevenueCat-backed Apple In-App
Purchase and desktop/web checkout, with a server-owned license row and an opt-in
launch gate. When enabled, editing requires internet, an active subscription,
and the account's single active-computer lease. Offline, unsubscribed, and
second-computer sessions remain available for viewing and export in read-only
mode. See [launch authentication, billing, and installers](docs/LAUNCH_AUTH_AND_BILLING.md)
and the [toolbar integration notes](docs/TOOLBAR_SUBSCRIPTIONS.md).

**Owner-controlled app updates:** signed Windows installations check the public
`luisgarin03/Takeoff` GitHub release feed at startup and every four hours. Users choose
when to download and must confirm **Restart and install**; the app never installs an
update silently. Pushing a version tag such as `v0.2.0` runs the guarded Windows release
workflow, signs the NSIS installer, and publishes the installer, block map, and
`latest.yml` update metadata. iOS releases continue through App Store Connect and the
App Store review/update channel.

The **Takeoff** tab also contains the live condition summary. It shows the armed condition, scale/drawing guidance, current condition totals, visible shape count, and zoom without covering the plan canvas. The card wraps with the other Takeoff controls on narrower screens.

Starting a scale-dependent measurement on an unscaled sheet opens a large centered **Set the scale first** dialog instead of relying on the small status line. Its scale dropdown offers the detected plan scale, every standard scale, and **Calibrate two points…**; the guidance reminds estimators to compare the choice with the printed plan dimension. Count and markup tools remain available without a scale because they do not calculate real-world area or length.

Experimental Takeoff features stay in a hidden floating panel so the everyday toolbar and canvas rail remain balanced for deployment. Quickly click or tap the unchanged ESTIMATING logo three times to toggle **Experimental tools**. The panel contains the working Report, Zone, AI, Revisions, Render settings, and Command line controls; close it with × or Escape.

Theme panel: choose any interface accent color with the Accent color picker. The choice previews immediately, saves in this browser, and applies to buttons, highlights, focus rings, and sliders in light and dark mode. Reset accent restores the default blue. Logo, cursor, and takeoff condition colors remain separate.

The hatch pattern picker opens above the canvas and stays within the window, including when used in the toolbar or docked conditions panel.

After sign-in, a welcome screen replaces the automatic Drive folder prompt. Free accounts see a view-only message and Get Premium opens subscription options; active subscribers see a welcome-back message.

User Guide is now in the top bar, immediately left of the profile, and stays available across toolbar tabs.

The Find panel's **Help** tab explains every search, suggestion, navigation, and highlight control. The panel opens below the toolbar and fills the available height to the bottom edge; its search controls start expanded and can be collapsed with the arrow beside **Matching pages**.


### Print plans

Choose **Print...** in the project dropdown to open the centered print panel with a left settings sidebar, fixed bottom actions, and a large page preview on the right. Select the current page, all pages, or individual pages across loaded files. Choose Compact/Balanced/HD quality, paper size (including original sheet size), automatic/portrait/landscape layout, and margins. Toggle markups/notes, takeoff measurements, and grayscale independently. **Prepare preview** creates a PDF containing only the selected plan pages, in plan order, with no cover. **Print...** opens the browser print dialog for printer, copies, and duplex settings; choose matching paper and 100% scaling for the prepared layout. The prepared PDF can also be opened in a new tab. Plans fit within the chosen margins without stretching, which can change drawing scale. Print output uses white paper and excludes temporary Find highlights. Close or Cancel stops preparation after the current page. All processing stays in your browser.


### Unified save settings

The project dropdown now has one **Save..** entry. Its centered panel explains **Full project** (all available plans and project content) and **Marked pages only** (a separate smaller copy retaining measured, marked, or bookmarked pages). Edit the filename or choose **Choose a new location / Save as**. **Create a dated backup copy** adds a timestamp and preserves the active save destination. For an already compact project, saving preserves only available content; restore missing originals before making a complete source-plan backup.


Text and number fields and multiline text areas share a consistent gray outline, rounded corners, and padding, with a visible keyboard-focus ring and backgrounds matching the app theme.

Text-field styling also covers dates, times, editable labels, and text areas. Fields use compact vertical padding, gray upper/left borders, and softer lower/right borders. Light mode uses white fields; dark mode uses charcoal fields with light text.

The Takeoff toolbar summary card contains the editable active condition name, multiplier, and waste allowance. The separate appearance row now contains only appearance controls. Waste still affects report order quantities only, and the docked condition editor retains its existing controls.

The condition summary shows its editable name once; the totals section displays quantities without repeating that name.

The bottom-left Draw dropdown is 40 pixels wider to the right than the standard rail menu and fills the available height from the bottom of the top toolbar to the viewport edge. Its tools scroll inside the panel only when they exceed that space; the adjacent Edit dropdown retains its compact sizing.

The sheet selector and previous/next controls sit in the top header immediately after Takeoff, available with either toolbar tab open or collapsed.

The Sheets tab strip shows bookmarked pages when any are available, including automatic markup bookmarks, in plan order. With no bookmarks it shows open sheets. The overflow menu retains access to other open pages; bookmarking is separate from closing a tab.

Importing the focused plan page to Whiteboard automatically bookmarks the source page after the import succeeds, so it remains easy to find in the bookmarked pages list.

Plan set PDF headers show the filename in normal text with a page count. A separate **Erase** button on the right removes the PDF using the existing removal confirmation and affected-page preview.

Conditions opens as a centered panel over an undimmed canvas, retaining Takeoffs, Library, Materials, and Columns. Close with ×, Escape, or outside the panel; the canvas no longer shrinks when it opens. Panel tab/filter state survives reopening.

Hatch previews use independent SVG patterns so selecting a condition or hiding its toolbar does not hide matching hatch swatches elsewhere.

**+ Condition** opens a centered New condition dialog instead of a browser prompt. Enter a condition name, then choose **Add condition** or press Enter. Cancel or Escape dismisses it without adding anything.

The estimating toolbar, condition controls, and Markups/Stamps/RFIs drawer use solid shadcn-inspired surfaces, compact tabs, flat fields, and neutral borders in light and dark mode. Takeoff palette colors remain unchanged.

**Project Data..** combines project details and the plan set. Edit the project name, submission/due date, and status at the top and choose **Save details**; manage PDFs and select pages below. The former Edit project details menu entry now opens this combined panel.

Subscription verification reads protected Supabase entitlements through the existing billing integration. RevenueCat payment synchronization is configured separately; missing subscription records do not grant paid access.
Project calendar displays local project due dates and read-only Google Calendar events. Click an event to view its date, location, notes, links, and attachments in a detail card; app events expose edit/delete controls when you have editing access.

Calendar bid details: click an event for the tall scrolling bid card. With editing access, use the pencil or Take meeting notes to enter project, client/GC, contact, due time, amount, folder, document links, original invitation, location, and notes. Project fields travel with project metadata; app-event fields save in the event description. Google events remain read-only. Missing information is shown as Not added.

Stripe sandbox subscriptions: Estimating Pro is $40/month or $400/year through test-only Stripe Checkout. See [setup and test guide](docs/STRIPE_SANDBOX.md). No real card charges are enabled.

Calendar authorization restores the calendar and current project after Google approval. The hosted app currently uses Stripe test mode: every active Stripe sandbox subscription grants Pro editing so the full membership experience can be tested without real charges. Disable sandbox access before switching to live billing; see [billing test setup](docs/LAUNCH_AUTH_AND_BILLING.md).

Load sample plan waits for PDF import to complete and reports download/import errors with a retryable button. Sign in with editing access in the current browser before importing a sample.

The empty workspace landing card includes a Sign in button that opens the account login form.

Google sign-in requests read-only Google Calendar access during the initial consent flow and saves the connection for Calendar.

Connected Google calendars load automatically when Calendar opens; each account's calendar visibility selections are remembered in this browser.

Google Calendar imports preserve each event's background and foreground assignment. Individual event colors take precedence over the calendar default, and built-in Eucalyptus and Banana events use the same presentation colors as Google Calendar's month view.


Google Calendar editing: approve editing access in Calendar Settings. Use + Google event to create events; open an event and choose Edit to change dates, location, description, Google color from a visible swatch palette, recurrence, attendees, reminders, visibility, availability, or RSVP. Saving sends the selected event color to Google Calendar; Calendar default removes the event override. The editor supports duplicate, move, and confirmed deletion; recurring occurrences and the full series are separate edit choices. Drag and resize writable Google events to reschedule. Manage Google calendars in Settings provides creation, renaming, colors, quick-add, availability, preferences, sharing, and confirmed secondary-calendar deletion. Google account permissions are enforced on the server and stale event changes are rejected with version checks. Invitation/update emails are opt-in. Existing read-only authorizations continue to display events until editing permission is approved. Administrative ownership transfer, primary-calendar clearing, and webhook channel management are not exposed in the app.

Google event descriptions are edited as readable text rather than HTML source.

Login and sign-up switch between cards on one /auth page, sharing the branded card and animated background. Guests can continue in view-only mode.

Signed-out users start on the unified authentication page. Successful sign-in opens the plan landing screen in read-only exploration mode; PDFs and the sample open in a temporary in-memory workspace.

Read-only workspaces display red **Read only mode** text in the top toolbar with an **Upgrade** button that opens membership plans (or sign-in for guests). If license verification fails, the status explains whether the app needs a refreshed sign-in, an approved origin, or a server retry; an expired sign-in is refreshed and retried once.

Verified Pro subscriptions automatically leave read-only exploration and open the editable workspace; the toolbar avatar displays a PRO badge. In the hosted Stripe test deployment, any active sandbox subscription also grants a server-owned editing session so users can experience Pro without a real charge.

New accounts receive a free 30-day trial from signup, without a payment card. The toolbar shows trial days remaining and Upgrade. Trial dates are server-owned and do not reset on login, reinstall, or checkout. At expiry editing is disabled unless an active subscription is verified. Existing paid subscriptions take priority; existing accounts are not backfilled.

**Visual symbol search:** Select a reference symbol in the plan preview, search the current page/PDF/all loaded plans locally, review thumbnail suggestions, and add selected matches as an undoable count batch. Includes similarity adjustment, quarter-turn rotations, preview zoom, and duplicate-count protection.

The login and sign-up screens use white action buttons and a gray mode selector with dark text in light theme.

Login now returns to the requested project or workspace. Read-only status displays the license-server reason and provides Retry license check; failed license checks time out after 20 seconds.

Accounts without an active subscription receive one 30-day free trial. Existing trial dates are preserved. The workspace and Profile show a live days/hours/minutes/seconds countdown; hover over it for the exact local end date and time. Editing becomes read-only when the trial expires.

Read-only toolbar messages use compact wording and truncate to fit. Hover over the message for full license details; Retry checks the license again.

Successful sign-in opens the workspace directly without a Welcome or Continue screen. Sign-in errors still open Profile for recovery.

When a previous browser login holds the editing license, choose Use here in the toolbar to transfer editing to the current session. The server verifies the active subscription or trial before transferring; the previous session becomes read-only on its next license check.

A fresh email, Google, or verified-code login automatically revokes other login sessions and transfers the editing license. Restoring a session or refreshing a token does not take over. Previously open app sessions sign out on their next license check, normally within 45 seconds while visible.

New users choose Start 30-day trial in the workspace toolbar or Subscription panel. The server starts the 30-day clock on activation, preserves existing trial dates, and prevents restarts. After expiry, the workspace is view-only unless a subscription is active.

Upgrade and Start 30-day trial use compact outlined buttons matching the Condition control, with neutral backgrounds and theme-aware text.

Subscription plans are always expanded in Profile and membership settings, with no Subscription or Hide plans toggle.

Symbol search selects its reference directly on the main PDF canvas at the current zoom. Drag a tight box to open search settings and results; Select symbol on plan chooses another reference, and Escape cancels selection.

Symbol search marks selected matches with red outline rectangles only. It does not create counts, conditions, text notes, or arrows. Undo removes the outline batch.

Hide matches / Show matches in the top toolbar toggles symbol-search red boxes without deleting them. Hidden boxes are also excluded from print and export. Adding a new batch shows matches again.

Fixed invisible symbol-search outlines caused by incompatible SVG bounds. Existing saved outlines now render, and new outlines use the standard bounds format.

Symbol search verifies all reference ink pixels and scores ink intersection over union, penalizing extra text and linework rather than rewarding shared white space. Existing outlines are unchanged; rerun search to obtain results with the stricter scoring.

Clear search in Symbol search removes suggestions and all symbol-match outline boxes. A matching toolbar action clears boxes without reopening the dialog. Undo restores removed boxes.

Symbol search opens as a bottom drawer and immediately activates reference-box selection on the PDF above it. The drawer stays open during selection, search, and outline review. Select symbol on plan starts another selection; Cancel exits selection without closing the drawer.

During symbol reference selection, scroll to zoom around the pointer and hold Space while dragging, or middle-drag, to pan. A normal left drag selects the symbol. The bottom drawer stays open.

Symbol search now compares individual painted PDF vector objects by path geometry instead of flattened page pixels. Overlapping text and separate graphics are excluded. Select a complete object; when several fit, the largest enclosed object is used. Scans and symbols split or batched into unrelated PDF objects may not match; original CAD layers are not reconstructed.

Each symbol-search run keeps its outlines in a separate numbered group with its own color. The bottom drawer lists groups with Show/Hide and Delete search controls. Group names and colors save with the project; Undo restores a deleted group. Clear all searches removes all groups.

Symbol search splits batched PDF drawing commands into individual subpaths, allowing repeated squares along fence lines to be selected independently. Closed polygon matching handles different start corners, winding direction, and rectangle versus line-path encodings.

Symbol search also extracts individual reusable PDF images and image-mask placements, including repeated symbol batches, without comparing the flattened background.

Symbol search offers Click a shape and Drag a box reference-selection modes. Click selection chooses the smallest PDF object under the pointer and highlights its bounds in blue. Both modes preserve PDF content and support pan and zoom.

In Click a shape reference selection, hovering previews the shape bounds in amber; clicking selects it in blue. Hover preview clears during panning, zooming, or leaving the selection area.

The Symbol search drawer uses the shared shadcn-style Button component with outline, primary, and ghost variants, neutral light/dark surfaces, compact controls, and consistent focus states.

The Symbol search drawer has Search and Help tabs. Selection guidance, navigation shortcuts, matching limits, and group-management instructions are in Help; search settings and results stay in Search.

Completed symbol searches automatically add colored outlines and clear the reference preview. The drawer no longer shows suggestion cards, checkboxes, or an outline confirmation button. The Select tool activates so users can click individual outlines and press Delete or Backspace; Undo restores deletions.

Symbol search groups use a Search marks list with Marked visibility toggles, color swatches, scope and reference details, match/page totals, individual red remove controls, and Remove all. New search details persist with project outlines.

Whiteboard > Add > Estimate Document creates an editable Beitzell Fence estimate with the company logo, rose table headers, burgundy labels, automatic current date, and a cryptographic UUID proposal number. Enter customer, project, rep, activity amounts, expiration and acceptance details; Save estimate generates a PDF with automatic totals. Edit estimate reopens its fields, and the document saves and exports with the board. Activity overflow is rejected instead of clipped.

Estimate Document editing uses the white branded estimate page itself, with borderless editable fields in the address, dates, sales, project, activities, amounts and acceptance positions. The logo, rose headers, burgundy labels and automatic total remain visible while filling out the document; Save and Cancel are outside the paper.

Estimate activities automatically continue onto additional branded pages. The editor supports up to 200 activities; total and acceptance labels appear only on the final page. Saved PDFs include all activity pages and page numbers.


Whiteboard Supplier list includes 11 default companies with official website/contact links and logos. Open from the toolbar or Add menu; search or add custom suppliers (saved in this browser).


Cloudflare hosting: the `takeoff` Worker serves `https://app.estimating.studio`. See [deployment notes](docs/CLOUDFLARE_DEPLOYMENT.md) for the shared production branch, build settings, and office/home sync workflow.


App branding is ESTIMATING across authentication, workspace/Whiteboard headers, browser tabs, installed web-app metadata and native display names.
# Cloudflare production and office/home sync

This checkout deploys the OpenTakeoff app to Cloudflare Workers.

- Repository: `https://github.com/luisgarin03/Takeoff.git`
- Production URL: `https://app.estimating.studio`
- Shared office/home branch: `production/cloudflare-app`
- Cloudflare Worker: `takeoff`
- Cloudflare build root: `web`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy --assets ./dist` (reads compatibility date and Worker settings from `web/wrangler.jsonc`)

Use one PC at a time. Before editing on either machine, check `git status --short --branch`, switch to `production/cloudflare-app`, and run `git pull --ff-only`. Commit and push completed work to that branch before starting on the other PC. The other PC then pulls the branch with `--ff-only`; do not cherry-pick or edit divergent copies of the same files at the same time.

On a fresh home-PC clone, run:

```powershell
git switch --track -c production/cloudflare-app origin/production/cloudflare-app
```

Run `npm run check` from `web` before pushing. After pushing, verify Cloudflare shows a successful build for that commit and that the production `takeoff` Worker is serving its resulting version. A failed build or a mismatch between the build status and Wrangler output does not prove the intended commit is live; inspect the deployment and active traffic before calling the versions synchronized. Keep secrets out of Git; `web/.env.local` is local-only.


**Chain-link end-post marks:** the 2D canvas draws end posts as thick T bars perpendicular to the fence run, while corner, 3-way, and 4-way posts keep their distinct symbols.


White Glass is available in Appearance → App theme. It uses neutral white glass chrome without colored accents.


Glass themes show the live 3D scene behind the translucent desktop settings panel.


Glass themes include explicit text contrast for nested tool menus, navigation controls, Calendar, authentication, and document-editor chrome.


Glass themes apply translucent surfaces, rim highlights and restrained reflections consistently to app chrome.


Appearance now includes independent Light Glass and Dark Glass themes adapted from the published Glassy UI material styles, alongside the existing four themes.


Glass toolbar backgrounds are clipped to their rounded outline while dropdown menus remain portaled outside.


Glass top toolbars use a 96% opaque tint with an inset 2px white outline for improved plan-background readability.
