# SpaceLab EPS — working overview

450 Wh nominal team target. Spectrometer, thermal demand and recharge requirements TBD. COTS prototype; no space-grade requirement. Solid arrows: power. Dashed arrows: representative monitoring/control. Battery block does not imply a separate enclosure.

```mermaid
flowchart TD
    PV["Solar array — 60 W EOL target; 52 W sim case"]
    EXT["External / lander supply — Availability and interface TBD"]
    CTRL["EPS supervisor — Telemetry, safe states, interlocks"]
    CHG["MPPT + solar charger — Current / recharge time TBD"]
    EXTC["External conditioning — Voltage / protection TBD"]
    BAT["Battery + pack protection — 450 Wh nominal; configuration TBD"]
    BUS["Source routing / main bus — Bidirectional battery path; bus TBD"]
    PDU["Protected distribution — Switched branches + current sensing"]
    MOT["Mobility drivers / motors — 4–6 wheels; peak current TBD"]
    RAIL["DC–DC rails — Voltage / current / efficiency TBD"]
    HEAT["Heater + thermal interlock — Average / peak power and limits TBD"]
    AV["Avionics + communications — OBC, navigation, radio"]
    SPEC["Protected science branch — Spectrometer type / power TBD"]
    PV --> CHG
    EXT --> EXTC
    CHG --> BUS
    EXTC --> BUS
    BAT <--> BUS
    BUS --> PDU
    PDU --> MOT
    PDU --> RAIL
    PDU --> HEAT
    RAIL --> AV
    RAIL --> SPEC
    CTRL -.-> PDU
    BAT -.-> CTRL
    CTRL -.-> HEAT
```
