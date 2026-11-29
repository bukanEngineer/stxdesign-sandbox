# Changelog

## [Unreleased]

## [0.8.0] — 2026-11-29

### Added

- `SelectionBox density="compact"` uses 8px vertical / 12px horizontal padding, Hanken bold 14px labels and no label/description gap. Default density is unchanged.
- `Card padding="sm"` supplies a 16px inset; existing padding defaults and options are unchanged.

- `IconButton` `size="xs"`: 24px visual with a 16px glyph, optionally expanded to an exact 48×48px hit area using `touchTarget`. Compact detail-list Storybook recipe demonstrates separate targets.

- `Modal.Footer` `layout="stacked"` and `layout="responsive"` (stacks at viewport widths up to 480px), with full-width actions in DOM order. The default row layout is unchanged.
- `StatusIcon` `error` (critical fill, close glyph) and `warning` (warning fill, schedule glyph) variants, with matching accessible labels and Storybook examples. Override `aria-label` for outcomes such as “Expired”.
- `StatusTag`: a `Tag` that takes a `status` (`completed`, `pending`, `processing`, `awaiting-approval`, `failed`, `cancelled`, `expired`, `active`, `invited`, `disabled`) and picks the tone and label. `statusTone` and `statusLabel` are exported for tables, filters and legends.
- `KeyValueRows`: label / value list (`<dl>`) with `inline`, `stacked` and `grid` layouts, `dividers`, `compact` size, and per-row `info` tooltip, `copyable` button, `emphasis` and `helper`.
- `ConfirmModal`: one-action confirmation built on `Modal`, with `tone="critical"`, an optional body and illustration, `confirmDisabled`, and a loading confirm button while an async `onConfirm` is pending (closes on resolve, stays open on reject).
- `FilterBar`: search, single-choice and multi-choice (`multiple: true`) filters, a date range with presets (`7d`, `30d`, `90d`, `month`), "Clear filters", a live result count and actions above a table. Wraps as the container narrows; `collapse="sheet"` keeps search inline and moves the rest into a `BottomSheet` behind a "Filters" button on phones (`collapseQuery`, default up to 767px).
- `Spinner` (`sm` / `md` / `lg`, inherits text colour) and `Skeleton` (`text`, `rect`, `circle`, multi-line text) loading primitives. Both respect `prefers-reduced-motion`.
- `Button` `fullWidth`.
- `CardAsset` `platform` (`desktop` | `mobile` | `auto`) and `onSelect`. Mobile rows show a chevron instead of Add / Send so the name and balance fit a phone; `auto` switches at viewport widths up to 599px. `ListAsset` gains `onSelect` / `selectLabel`, which make a mobile row a button.

### Fixed

- `CardHeader actions` now sits on the title row. `.card__header` was declared after `.card__header--with-actions` at equal specificity, so the actions stacked under the title.
- `useMediaQuery` no longer throws where `window.matchMedia` is missing (jsdom tests).

- `AssetMark asset="bsc"` now resolves the supplied BSC network logo, matching the hosted app. Matching is case-insensitive; BNB and Binance mappings are unchanged.

- Button, IconButton, LinkButton and SelectionBox hover styles now apply only with a fine pointer that supports hover. LinkButton and SelectionBox provide pressed feedback, while disabled and IconButton toggle states retain precedence.

### Changed

- **Breaking (types):** `StatusIcon.variant` and `CardStatus.status` now share the supported set: `success`, `needApproval`, `error`, and `warning`. Arbitrary strings and the previously advertised but unimplemented `pending` / `info` states are no longer accepted. Awaiting/processing presentation remains an app composition.

## [0.7.0] — 2026-11-10

### Added

- `Button` `destructive` variant (red background), also on `IconButton` and `ButtonGroup`. New tokens `--btn-destructive-hovered` and `--btn-destructive-pressed`.
- `Button` `startIcon` and `endIcon` props.
- `IconButton` `pressed` prop for toggle buttons (sets `aria-pressed` and the on style).
- `Alert` `sticky` prop pins the alert to the top of its scroll container.
- `--space-8` (32px) token and `spacing.section` in the theme, for page rhythm.
- `Card` `radius` (`md` | `lg`) and `padding` (`none` | `md` | `lg`) props, so a larger section panel is a `Card`, not a new component.
- `CardHeader` `actions` slot, for refresh buttons and "View all" links beside the heading.
- `CardAsset` `toggle` and `actions` slots in the header; the header is now built on `CardHeader`.
- `CardSummary` item `helper` text under the value (also `CardDetailRow` `helper`).
- `QR` `logo` prop for a centre mark.
- `Text`, `Caption` and `Footnote`: typography wrappers over the type scale, with `primary`, `secondary`, `inverse`, `positive` and `critical` tones.
- `ActivityRow`: one row of a recent-activity list, with an icon badge, status and date, and a toned amount.
- `ActionButton`: icon button with a caption underneath.
- `Input` `prefixPanel` for a dial code or currency panel before the text.
- `PageTitle` `onBack` / `backLabel` (back button) and `icon`.
- `TopNavigation` `items`, `maxVisibleItems` and `moreLabel`: navigation items with a "More" menu. Hidden below 1280px.
- `PaginationNav` `pageSizeOptions`, `onPageSizeChange` and `pageSizeLabel`: items-per-page selector.
- `Coachmark` `align` (`start` | `center` | `end`).

### Changed

- **Breaking (behaviour):** `QR` now renders locally as inline SVG instead of requesting an image from `api.qrserver.com`, so the encoded value (such as a deposit address) never leaves the browser. It no longer renders an `<img>` by default. Passing `urlBuilder` still uses a remote image and is now documented as opt-in.
- Adds a dependency on `uqr` (zero dependencies) for local QR encoding.

### Fixed

- Primary `Button` keeps its label colour when pressed.

## [0.6.2] — 2026-11-05

### Fixed

- `Toast` stays inside each story's box on the Docs page instead of sticking to the top of the viewport.

### Changed

- `Menu` and `Select` popups now use the same surface as the blockchain dropdown.

## [0.6.1] — 2026-10-20

### Fixed

- `BottomSheetSelect` with `searchable` keeps the sheet height when filtering or showing the empty state, so the popup no longer collapses while typing.

## [0.6.0] — 2026-10-08

### Added

- `InlineCrossAsset` now resolves stablecoin logos and matching fiat currency flags automatically (`XUSD` → `USD`, `XSGD` → `SGD`, and `XIDR` → `IDR`). Explicit `fromIcon` and `toIcon` values remain supported.
- `AssetMark` now renders circular USD, SGD and IDR flag marks for fiat currencies.

### Removed

- **Breaking:** `ResponsiveSheet` (added in 0.4.0) and its types. Modals stay modals at every width. Use `Modal` for centered dialogs and `BottomSheet` / `BottomSheetSelect` for sheets, choosing per screen.

### Fixed

- Updated modal stories to use the real illustration components.
- Improved typography and spacing consistency for numbers, addresses and related component stories.

## [0.5.0] — 2026-10-08

### Added

- `stxdesign-sandbox/logos` subpath export: every partner, bank, chain and stablecoin logo as a named component (`DbsLogo`, `XsgdLogo`, ...). Import only the ones you render; unused logos are tree-shaken.
- `stxdesign-sandbox/illustrations` subpath export: the 28 spot illustrations from the design system (`RocketIllustration`, `DocumentWithMagnifierIllustration`, ...) as inline SVG components, 120px by default and decorative (`aria-hidden`). Their gradient ids are unique per illustration, so several can share a page.
- `EmptyState` and `ErrorResponse` `media` prop and `EmptyStateMedia` / `ErrorResponseMedia` parts for an illustration above the title / code.
- `stxdesign-sandbox/icons` subpath export: every icon as a named component (`CloseIcon`, `ArrowForwardIcon`, ...), plus the `IconName` and `IconSource` types. `npm run vendor:icons` adds an icon to the set (see README).
- `stxdesign-sandbox/fonts.css` export: the `@font-face` rules for Red Hat Display, Hanken Grotesk and Red Hat Mono, plus metric-matched `Red Hat Display Fallback` / `Hanken Grotesk Fallback` faces that keep layout stable while the web fonts load.
- `PartnerLogo` `logo` prop: pass a component from `stxdesign-sandbox/logos` for names outside the built-in set.

### Changed

- `OtcBanner` draws its decorative patterns and arrow as inline SVG instead of loading `.svg` files through `new URL(..., import.meta.url)` and `<img>`, so it no longer depends on the bundler copying assets. Nothing changes visually.
- **Breaking:** icons are inline SVG (Material Symbols Rounded, weight 500, about 90 icons in `src/assets/icons`) instead of the Google icon font, so the package no longer requests `fonts.googleapis.com` and icon names can no longer flash as text while a font loads. Consequences:
  - `Icon` renders an `<svg>` (was a `<span>`), `IconProps` are SVG props, and `name` is the `IconName` union. A name outside the set renders nothing.
  - Every `icon` prop (`IconButton`, `Menu` items, `LinkButton` `leadingIcon` / `trailingIcon`, `StatusIcon`, `CardStatus` `statusIcon`, `Tag`, `Alert`, `CardSteps`, `Sidebar` items, `CompanyProfileMenu` items) takes an `IconName` or any element (your own SVG).
  - `Select.Icon`, `Select.Clear`, `MultiSelect` chip-remove / clear / trigger and `Toast.Icon` children, and the `Breadcrumb.Separator` child, accept an icon name or an element.
  - The `.material-symbols-rounded` class is gone. Icons are `.sx-icon` (1em square, `currentColor`); size them with `font-size` or the `size` prop.
  - Names the font accepted but Google renamed keep working (`expand_more`, `developer_mode`, `business`). Any other name must be in the set: use it in code and run `npm run vendor:icons`, or pass an element.
  - The set uses weight 500: the SVGs are drawn at optical size 48, whose strokes look thinner than the old font (optical size 24) at 24px, and 500 compensates. Weight 600 matches the old font almost exactly (change `WEIGHT` in `scripts/vendor-icons.mjs` and run `npm run vendor:icons`).
- **Breaking:** `tokens.css` no longer contains `@font-face`. `global.css` imports both `fonts.css` and `tokens.css`; if you imported `stxdesign-sandbox/tokens.css` on its own and relied on the fonts, also import `stxdesign-sandbox/fonts.css`, or load the families yourself (e.g. `next/font`).
- Fonts ship as WOFF2 (465 KB of TTF became 198 KB). Red Hat Mono is now self-hosted (Latin and Latin Extended, loaded on demand) instead of fetched from Google Fonts, so the package no longer makes a request to `fonts.googleapis.com` for it.
- **Breaking:** `PartnerLogo` and `AssetMark` only bundle the stablecoins and main chains (xsgd, xusd, xidr, usdc, usdt, ethereum, polygon, arbitrum, base, solana, tron, avalanche, bsc, ripple, hedera, metamask, walletconnect, binance). Every other name (banks, partners, zilliqa, ...) renders the fallback pill unless you pass `logo`, e.g. `<PartnerLogo name="dbs" logo={DbsLogo} />`. One `AssetMark` used to add about 490 KB (264 KB gzipped) to a bundle; it is now about 31 KB (10 KB gzipped).
- Zilliqa, Crypto.com and Coinhako logos are redrawn as real vectors. They were PNGs embedded in SVG (244 KB, 56 KB and 20 KB), so they blurred when scaled.
- `Logo` fills use the `--brand-vibrant-green` / `--brand-secure-teal` tokens (literal colors as fallback), so it renders the same without `tokens.css`.
- Numbers and addresses use Hanken Grotesk instead of Red Hat Mono: `Copybox` (`body-large`, `body-medium` at `size="sm"`), `TransactionHistoryTable` (IDs, amounts, wallet addresses), `BottomSheetBlockchain`, `QR`, `Textarea` count and `OptionList` trailing values. Amount columns keep `tabular-nums` so digits stay aligned. `--font-mono` stays for `code`, `pre`, `kbd` and `samp`.

### Removed

- **Breaking:** `Logomark` (a circle with a check mark, not the brand mark). Use `Logo` (the full StraitsX lockup).
- **Breaking:** `AssetMark` `tone` prop and the `AssetMarkTone` type. The `white` tone drew an outlined, transparent mark and nothing in the design system used it. (`Logo` keeps its `tone`.)
- `Icon` `filled` prop. It had no effect: the icon font is loaded with `FILL@0` (a static font without the fill axis). The SVG icon set has no filled variants yet.
- The `dist/` folder no longer contains TypeScript sources, stories, tests or `test-utils` (it shipped them next to the compiled JS).
- Unused brand files `logomark-full.svg`, `wordmark-x.svg` and `logo-icon-stroke.svg` from `dist/assets`, and the `styles/tokens.css` re-export (import `tokens.css` from the package root export instead).

## [0.4.0] — 2026-10-07

### Added

- `ResponsiveSheet`: one parts API that renders a `BottomSheet` below 600px and a `Modal` above (`breakpoint` prop).
- `BottomSheetSelect` is now exported: single-select list sheet on `OptionList` with optional `searchable`, `description` and an empty state.
- `BottomSheet` detents via `snapPoints` (e.g. `[0.5, 1]`) and keyboard handling for forms (`keyboardAware`, on by default).
- Layering tokens `--z-overlay`, `--z-popup`, `--z-toast`.
- `List` / `ListItem`: shared row primitives (`leading`, `title`, `description`, `trailing` slots). `List` renders a `<ul>` and supports `divided`; `ListItem` renders an `<li>` inside a `List` and a `<div>` on its own.
- `CardDetailRow`: shared label / value row for detail cards. Optional info icon via `info`, `infoPlacement` (`"label"` | `"value"`) and `infoSize`.
- `IconButton` `touchTarget` prop: keeps the small (36px) look and extends the tap area to 48x48 without taking up layout space.

### Changed

- `BottomSheet.Close` is a small (36px) `IconButton` with a 48px touch target; text-only close is `BottomSheet.Close` with children.
- Mobile web: sheet height uses `dvh`, bottom padding uses `env(safe-area-inset-bottom)` (set `viewport-fit=cover` in your viewport meta tag), the body no longer scroll-chains, and the sheet slides fully in from the bottom without a fade.
- Select, MultiSelect, Menu, Popover and Tooltip now layer above Modal / BottomSheet, so dropdowns opened inside a sheet are visible. Toasts also layer above them.
- Bank / Blockchain / Network sheets use listbox semantics (`role="option"`, `aria-selected`) instead of pressed buttons; marks are 24px like `OptionList`.
- Title uses the `--title-small` type token.
- `Modal.Close` is now a small `IconButton` (square, tertiary) with a 48px touch target, matching `BottomSheet.Close`. The glyph is the tertiary-button colour instead of `--text-secondary`; text-only `<Modal.Close>Cancel</Modal.Close>` is unstyled apart from inheriting the font.
- `BottomSheet` no longer accepts `swipeDirection` (it is always `down`).
- `ListAsset`, `ListBank` and `ListBlockchain` are built on `ListItem`; `CardAsset` and `CardChecklist` render their rows with `List`. Every `Card*` variant now uses `Card` as its surface.
- `CardStatus` and `CardSummary` detail items render through `CardDetailRow` (Status: info on label at 16px; Summary: info on value at 18px).
- `ListAsset` shows the symbol's first two letters when no `icon` is given, uses `IconButton` for its actions, and gives the network column an equal share so columns align across rows. `ListAsset`, `ListBank` and `ListBlockchain` no longer accept the HTML `title` attribute (it is a content slot).
- `ListBlockchain`'s Verify action is a `LinkButton`, matching `ListBank`.
- Removed placeholder defaults: `ListAsset` (`symbol`, `subtitle`, `balance`), `ListBank` / `ListBlockchain` (`name`), `CardSwap` (`rate`, `footnote`) and `CardChecklist` (`title`). Pass them explicitly.

## [0.3.0] — 2026-10-07

Breaking Base UI migration. See `docs/migration-0.3.md` for old → new snippets.

Package and GitHub repo renamed from `soldier-boy` to **`stxdesign-sandbox`**. Install with `npm install stxdesign-sandbox@0.3.0`. The old npm name is retired (deprecate on npm if previously published).

### Breaking

- Package identity: `soldier-boy` → `stxdesign-sandbox` (update imports and CSS entry paths).
- Compound APIs for Tabs, Menu, Select, MultiSelect, Modal, BottomSheet, Tooltip, Popover, Field, Card, Table, Pagination, Breadcrumb, Steps, and related domain recipes.
- Form labels / helpers / errors move off controls onto `Field`.
- Removed aliases: `EmptyState.sub`, `ErrorResponse.body`, `PaginationNav.onChange`, `TableData`, `OptionList.onSelect`.
- TypeScript-only package source (`allowJs` removed).
- Runtime dependency on `@base-ui/react`.

### Added

- `ButtonGroup`, `Popover`, shared `OptionList` / `FieldOptionSelect`.
- `--status-warning-strong` and WCAG AA token adjustments (link, disabled, placeholder, gold, sidebar active text).
- Storybook a11y gate (`a11y.test: "error"`, zero violations).
- `docs/migration-0.3.md`, `docs/base-ui-migration.md`.

### Changed

- Overlays use Base UI focus trap / scroll lock / portal behavior.
- Domain Dropdown* / Field* / List* / Card* / Modal* / BottomSheet* rebuilt as thin compositions.
- `ThemeProvider` / `useTheme` kept as optional JS token access (CSS variables preferred).

### Fixed

- Select listbox semantics and clear control.
- Menu keyboard / typeahead / portal.
- Tabs roving tabindex and ARIA wiring.
- Tooltip vs Popover split for interactive content.
- Assorted contrast and accessible-name issues across stories.

## [0.2.2]

Prior stable release before the Base UI migration.
