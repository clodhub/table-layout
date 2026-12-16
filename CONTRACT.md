# Table layout component

## Purpose and facilities
`table-layout` puts people around a table. Given a seat count (2 to 9) and an area it returns where each seat, its hidden cards, its open cards and its stake go, where the deck, burn pile, five board cards and pot go, and how big the cards are, for three screen classes: a phone-shaped portrait table box (positions placed so nothing overlaps at any count), a wide landscape table whose seats sit at equal distances round an oval and are turned to face out, and a television layout with fixed upright seats. Seat 0 is always the viewer's, at the bottom, and the others follow clockwise. The geometry is pure and has no game words; seats and the middle show whatever the application passes in.

Facilities: `table-layout` (Seat, card, stake and middle-row positions for 2 to 9 seats on portrait, landscape and television screens).

## User inputs
No installer settings. The application passes the seat count, the screen size, whether it is a television, and optionally a turn (a fraction of a lap) to spin a landscape table.

## Artefacts and dependencies
`component.json` maps every `implementation/` source into `components/table-layout/`:

- `implementation/android/src/main/java/com/clodhub/tablelayout/OvalTable.kt` -> `components/table-layout/android/src/main/java/com/clodhub/tablelayout/OvalTable.kt`
- `implementation/android/src/main/java/com/clodhub/tablelayout/PlacedSeats.kt` -> `components/table-layout/android/src/main/java/com/clodhub/tablelayout/PlacedSeats.kt`
- `implementation/android/src/main/java/com/clodhub/tablelayout/TableColours.kt` -> `components/table-layout/android/src/main/java/com/clodhub/tablelayout/TableColours.kt`
- `implementation/android/src/main/java/com/clodhub/tablelayout/TableLayout.kt` -> `components/table-layout/android/src/main/java/com/clodhub/tablelayout/TableLayout.kt`
- `implementation/apple/Sources/PlacedSeats.swift` -> `components/table-layout/apple/Sources/PlacedSeats.swift`
- `implementation/apple/Sources/TableColours.swift` -> `components/table-layout/apple/Sources/TableColours.swift`
- `implementation/apple/Sources/TableLayout.swift` -> `components/table-layout/apple/Sources/TableLayout.swift`
- `implementation/apple/Sources/TableView.swift` -> `components/table-layout/apple/Sources/TableView.swift`
- `implementation/web/index.ts` -> `components/table-layout/web/index.ts`
- `implementation/web/layout.ts` -> `components/table-layout/web/layout.ts`
- `implementation/web/placed-seats.ts` -> `components/table-layout/web/placed-seats.ts`
- `implementation/web/table-layout.css` -> `components/table-layout/web/table-layout.css`
- `implementation/web/table-view.ts` -> `components/table-layout/web/table-view.ts`
- `implementation/web/theme.ts` -> `components/table-layout/web/theme.ts`

Dependencies: none.
`tools.lock.json` pins verification tools: node 26.14, python3 3.12, swiftc 6.4, xcrun 72, kotlinc 2.4, java 26.0. Licence: `Apache-2.0` (`LICENCE`, `NOTICE`).

## Provided interfaces
- `interfaces/table-layout.json` defines `table-layout` (com.clodhub/table-layout) version 2.0.0.

## Required interfaces
- `theme` (com.clodhub/theme) version 2.0.0, supplied by the recipe or application.
- `controls` (com.clodhub/controls) version 2.0.0, supplied by the recipe or application.

## Integration
Web: import web/index.ts and link table-layout.css. tableView and tableFor accept optional resolved tokens; tableColours derives felt and edge colours from shared roles when extras are absent. Native views accept ThemeTokens. The application supplies seat and centre content.

## Visual definition and connected examples
`visual/definition.json` maps its ports to the provided and required interfaces. `visual/examples/connected.json` connects the component to an illustrative application consumer. Both image formats and a text description are retained under `visual/output/`.

## Infrastructure
None. Pure geometry and local drawing; no accounts, network or deployment.

## Verification
Package tests exercise model, layout and interaction cases. Native suites execute Swift and Kotlin model fixtures and type-check Apple drawing sources. Independent class checks exercise the public contract; actual drawing and complete application builds are recorded separately.

- `node --import=./tests/theme-loader.mjs --test tests/web.test.ts` (web, required-local; tools: node 26.14)
- `python3 tests/native.py apple` (apple, platform; tools: python3 3.12, swiftc 6.4, xcrun 72)
- `python3 tests/native.py android` (android, platform; tools: java 26.0, kotlinc 2.4, python3 3.12)

## Scenarios and presentation
A six-seat game on a phone shows the portrait table with six seats around the oval; rotate the phone and the landscape table appears with seats turned to face outward; a television shows the same game upright with fixed spots and a banner; a two-seat game and a nine-seat game use the same code path. A viewer can spin a landscape table by passing `turn`.

## Updates and removal
Patch updates replace files only. The component keeps no data; removal deletes its files and the application's imports of them.
