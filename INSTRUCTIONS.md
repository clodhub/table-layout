# Table layout instructions

## For the agent
Select `pkg:clod/com.clodhub/table-layout`; connect `theme` to the theme component and `controls` to the controls component. It applies to any recipe with a table of 2 to 9 seats; for fewer or more seats say so, as the portrait positions are placed data for 2 to 9 only.

- Select package `pkg:clod/com.clodhub/table-layout` version `0.13.0`.
- No installer settings.
- Connect the provided `table-layout` (com.clodhub/table-layout 2.0.0) to the consumer that needs it.
- Supply `theme` (com.clodhub/theme 2.0.0) from the component that provides it.
- Supply `controls` (com.clodhub/controls 2.0.0) from the component that provides it.
- No accounts or keys are needed.

## For the developer
Supply the seat and centre content. Add a screen class by adding a case to `tableLayout` and a fixed-spot table in the same shape; keep web, Swift and Kotlin the same (the fixtures check it). Regenerate fixtures with `node tests/make-fixtures.ts` after any change to the layout.

## How to check
From the component directory:

- `node --import=./tests/theme-loader.mjs --test tests/web.test.ts` (web, required-local; tools: node 26.14)
- `python3 tests/native.py apple` (apple, platform; tools: python3 3.12, swiftc 6.4, xcrun 72)
- `python3 tests/native.py android` (android, platform; tools: java 26.0, kotlinc 2.4, python3 3.12)
- `python3 -m clod review <digest> --store STORE --policy POLICY --trusted --allow-network` runs the packaged checks.
