# Pocket Invest UI

Reusable primitives extracted from the Pocket Invest dashboard. The API follows the shadcn/ui convention: components are local source files that can be copied into another React codebase and customized directly.

## Usage

```jsx
import { Button, Card, IconButton, Input } from "./components";

<Card className="card">
  <Input placeholder="Search" />
  <Button variant="primary">Continue</Button>
</Card>
```

The visual contract lives in `src/index.css`: CSS variables define surfaces, typography, borders, radii, semantic colors, and dark mode. Copy the `src/components/ui` directory, `src/lib/utils.js`, and the token layer when adapting the system to another app.

## Included primitives

- `Button`: default, primary, success, ghost, and toolbar actions.
- `Card`, `CardHeader`, `CardContent`: consistent surface composition.
- `IconButton`: accessible circular icon controls.
- `Input`, `Textarea`, `Select`, `Combobox`, `Field`, `Label`: form controls with labelled, searchable, and action-aware field layouts.
- `SelectMultiple`: native multiple select that keeps the browser and mobile picker UX.
- `MultiSelect`, `MultiSelectCombobox`: touch-friendly custom multi-select controls with clear selection actions.
- `SegmentedControl`, `Tabs`: compact view and filter navigation.
- `Badge`, `Checkbox`, `Switch`: status and preference controls.
- `Dialog`, `DropdownMenu`, `Separator`: overlays, action menus, and layout helpers.
- `Calendar`, `DatePicker`: date selection primitives with mobile-safe picker behavior.
- `CommandPalette`: keyboard-first command search with `⌘/Ctrl + K` support.
- `Accordion`, `Alert`, `Progress`, `Skeleton`, `Avatar`, `Tooltip`: common product content and feedback patterns.
- `Icon`, `IconSelect`: one standard SVG registry and a custom icon picker for consistent iconography.

### Select and combobox

```jsx
import { Combobox, Select } from "./components";

<Select defaultValue="market">
  <option value="market">Market order</option>
  <option value="limit">Limit order</option>
</Select>

<Combobox
  options={[{ value: "bvb", label: "Borussia Dortmund" }]}
  value={symbol}
  onValueChange={setSymbol}
  placeholder="Choose an asset"
/>

<SelectMultiple
  options={[{ value: "stocks", label: "Stocks" }, { value: "etfs", label: "ETFs" }]}
  value={assetTypes}
  onChange={(event) => setAssetTypes([...event.target.selectedOptions].map((option) => option.value))}
/> 

<MultiSelect
  options={[{ value: "stocks", label: "Stocks" }, { value: "etfs", label: "ETFs" }]}
  value={assetTypes}
  onValueChange={setAssetTypes}
/>

<MultiSelectCombobox
  options={assets}
  value={selectedAssets}
  onValueChange={setSelectedAssets}
  placeholder="Search assets"
/>
```

### Dialog

```jsx
<Dialog open={showDialog} onOpenChange={setShowDialog} title="Price alert">
  Configure the price target for this asset.
</Dialog>
```

The original app remains framework-light and dependency-free; no runtime component package is required.

## Mobile behavior

At widths below 760px, controls expand to a minimum 44–48px touch target, cards stack into a single column, dialogs become bottom-safe full-width surfaces, and custom combobox/multi-select menus use fixed bottom sheets. `Select` and `SelectMultiple` remain native controls so iOS and Android can provide their familiar pickers.
