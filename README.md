# SpaceLab EPS Engineering Explorer — draft 0.5

Light-theme, offline-capable engineering reference. Open `index.html` in a modern browser. No server, dependencies, account or API key is required.

## Views

- Overview: clickable offline SVG with the same topology as the exported Mermaid source; click a block to inspect its current allocation and open questions, or enter full engineering detail. Slider zoom with scrolling.

- Architecture: drag to pan, wheel or buttons to zoom; system → functions → candidate electronics. Use the dropdown to jump directly to a function.
- Component register: COTS prototype candidates, separate flight research, cell/array/connector trades. Device limits are not approved operating points.
- Packaging: exact module-organization drawing and illustrative generated packaging render. Neither is a fabrication drawing.
- Open decisions: evidence needed for each function.
- References: document hierarchy and literature.
- Team editing: instructions, model import/export and standalone HTML export.

## Team editing and persistence

Select a function and click Edit proposal. Changes remain in that browser session only until you export. There is no collaboration backend, autosave, shared database or automatic GitHub synchronization.

Export model JSON after editing. Put the exported file at `model.json`, then run:

    python3 build.py

Commit BOTH `model.json` and the rebuilt `index.html`. Review changes in a pull request. Edit `template.html` for layout/functionality; the JSON is the engineering model. A standalone HTML export includes the current session's model and can be opened separately. Resolve competing edits in Git before merging; import replaces the current browser model.

## Suggested GitHub organization

Use a lab-owned repository, e.g. `rover-electrical`, with these files in an `eps-explorer` folder. If this is a dedicated Pages repository, place the folder CONTENTS at the repository root. Invite team members as collaborators. Use Issues for open requirements and pull requests for reviewed changes. GitHub is versioned collaboration, not simultaneous document editing.

For public viewing, after the lab decides to publish, configure GitHub Pages to deploy the branch and root containing `index.html`. This package does not publish anything and contains no automatic deployment action.

GitHub Free supports Pages from public repositories. Other plans support Pages from private repositories, but a private source repository does not by itself make its website private. Private site access requires an eligible GitHub Enterprise Cloud organization configuration. For team-only material, keep the repository private and open the downloaded file, or use an approved authenticated university host.

Official documentation checked 7 Dec 2026:
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site

## Engineering authority

The supplied mission baseline remains the controlling document, with Pedro's explicitly recorded 7 Dec 2026 team update changing the battery working target from approximately 260 Wh to **450 Wh nominal**. Spectrometer type/model is undecided; current thermal and recharge requirements are TBD. Historical load allocations are retained as context and require reconciliation, not silently accepted as updated requirements.

The new simulation archive uses **445 Wh nominal / 285 Wh usable**, a 7S5P LG MJ1 case, 52 W full-sun delivered solar power, and a 5 W / 12 V spectrometer placeholder. Keep these distinct from selected hardware and from the earlier 60 W EOL solar target. The 450 Wh target does not mean 450 Wh usable. Pack configuration, bus voltage and science rails remain TBD. Shared versus separate battery enclosure is an open trade.

F01–F16 are a proposed function decomposition, not a verified mapping to the previous eight sheets or the baseline's existing sixteen blocks. The proposed five-card packaging is a separate physical grouping. Battery sensing/protection sits at the pack; the thermal-interface card provides control/interface functions with heater and sensors on the enclosure.

## Component evidence

Prototype shortlist retained from the handbook: BQ25756, BQ76952, LM5164, TPS54560B, TPS2663, INA228 and LTC4359. Product operating limits were checked against linked manufacturer pages on 7 Dec 2026. Full datasheet design, radiation, thermal, procurement, failure and circuit qualification reviews are not complete.

Flight-oriented slide entries are separately identified. TPS7H5001-SP supply range is the controller's bias voltage, not a solar-input rating. TIDA-010931 is a reference design, not a complete approved flight pack protector. ST/Renesas part names are retained as an unverified research list; prior ratings or exclusivity claims are not adopted.

No supercapacitor bank is assumed. No source ORing device is placed as a one-way element in the required bidirectional battery connection. Regenerative motor energy and cold-charge inhibit must be resolved together. A commercial cell or converter is not a qualified flight assembly.

## Files

- `index.html`: standalone viewer with embedded reviewed model and concept image.
- `model.json`: editable engineering data.
- `template.html`: source of the viewer.
- `build.py`: builds index.html using Python standard library only.
- `eps-module-organization.svg`: exact vector organization drawing, suitable for slides and editing in a vector editor.
- `packaging-concept.png`: generated illustration, not exact component geometry.
- `VALIDATION.md`: checks and remaining verification limits.

The module illustration may not reproduce an exact board or connector count. Treat the SVG/model as the authoritative proposed grouping, and the render as appearance only.

## Revision 0.3

Current component policy: space-grade parts are NOT required for this COTS prototype. Archived flight research, including AZUR cell options, is hidden by default. Commercial silicon panels / PV simulation are included for prototype validation; their terrestrial power ratings do not establish mission EOL compliance. LM76005 is an added synchronous buck comparison candidate, not a selected replacement.

Battery packaging is explicitly open: shared warm enclosure versus separate insulated box. The generated image remains an earlier illustration of the separate-box option only.

Efficiency lab adds adjustable shadow/recharge, conversion-path and quiescent-power calculations. Assumptions are at a common distribution bus and are not validated efficiencies or baseline changes. Scenario settings export in model.analysis. Do not count already-included losses twice.

## Revision 0.4

Adds a simplified default overview and downloadable Mermaid source, updates the battery target to 450 Wh nominal, introduces the undecided spectrometer branch, and marks thermal/recharge requirements open. No simulation code is modified.

`model.json.overview` is the single source for diagram topology. The HTML draws an offline SVG directly from it; `build.py` generates `SpaceLab_EPS_Overview.mmd` and a Markdown diagram for GitHub. This avoids an online Mermaid renderer dependency. Mermaid viewers choose their own layout. Edit the graph in model.json and rebuild to keep both synchronized.

The efficiency calculator starts with the updated 450 Wh target and illustrative simulation-derived inputs (64% accessible capacity, 4.2 W heating, 0.31 W other shadow loads, 52 W solar, 11.38 W operating load, 95% charging). The 14 h shadow interval is only a scenario. A 100% battery-to-bus multiplier avoids adding extra losses to already battery-side loads; it is not a physical efficiency claim. These inputs do not establish mission requirements.

Older imported JSON models retain the current overview if their overview field is absent; inspect historical allocations before using them. Files named v02 retain their original filenames to preserve team links; the internal revision is 0.5.

## Revision 0.5 — explicit calculation workflow

Efficiency inputs now accept decimal precision (except the integer device count). This fixes a regression where simulation defaults 4.2 W, 0.31 W and 11.38 W failed the old half-watt HTML step constraints and blocked all results.

Edit inputs, then click **Calculate scenario**. A pending notice marks previous results as outdated. Successful calculations show six summary metrics, changes since the previous calculation, and a completion counter, then bring the summary into view. Invalid entries are highlighted and explained without overwriting the previous valid results. JSON/HTML export calculates pending valid inputs first, and pauses with a visible error if they are invalid. No autosave or shared-project update is introduced.

Run `node test-efficiency.cjs` for the calculator regression checks. The test executes the actual HTML calculator script with a minimal DOM/constraint harness; it does not claim real-browser layout coverage.
