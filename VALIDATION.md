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
