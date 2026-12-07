# Validation — revision 0.4

- JavaScript syntax checked with Node.
- Unique HTML IDs and initial Overview tab visibility checked.
- 16 engineering functions retained; pack protection and thermal interlock are grouped in the overview.
- All overview edges reference existing nodes.
- Browser Mermaid export function produces the exact same source as build.py.
- Graph import validation accepts current data and rejects an invalid edge.
- Energy example: 450 Wh × 0.64 = 288 Wh usable before any extra discharge factor; 14 h × (4.2 + 0.31) W = 63.14 Wh. No positive solar surplus returns no recharge time.
- No active 260 Wh allocation remains in the viewer; historical change is retained in the source register.
- Static overview SVG rendered with Sharp and visually inspected for text and edge layout.
- Full browser interaction testing was unavailable in this environment; not claimed.
- Simulation code is unchanged. Simulation assumptions are shown as context, not validated requirements.

## Revision 0.5

- Node JavaScript syntax check and unique HTML ID check passed.
- Actual calculator code passed a DOM-harness regression test (`test-efficiency.cjs`): decimal defaults, manual button clicks, pending states, previous-result deltas, invalid and empty fields, integer-only device counts, zero solar surplus, saved-model reload and export guards.
- The former half-watt input constraint rejects all three simulation decimal defaults; the updated constraints accept them.
- 450 → 500 Wh at 64% accessible capacity changes usable delivery 288 → 320 Wh, with a +32 Wh displayed delta.
- A real browser is not available; browser layout and interaction testing remain unverified.
