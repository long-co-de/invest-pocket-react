import { useState } from "react";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Button,
  Calendar,
  Card,
  Checkbox,
  Combobox,
  CommandPalette,
  DatePicker,
  Dialog,
  DropdownMenu,
  Input,
  Icon,
  IconSelect,
  Label,
  MultiSelect,
  MultiSelectCombobox,
  Progress,
  Select,
  SelectMultiple,
  SegmentedControl,
  Skeleton,
  Switch,
  Tabs,
  Textarea,
  Tooltip,
} from "@/components";

const assetOptions = [
  { value: "stocks", label: "Stocks" },
  { value: "etfs", label: "ETFs" },
  { value: "crypto", label: "Crypto" },
  { value: "bonds", label: "Bonds" },
];

const sections = [
  { id: "foundations", label: "Foundations" },
  { id: "forms", label: "Forms & selection" },
  { id: "overlay", label: "Overlay & navigation" },
  { id: "feedback", label: "Feedback & status" },
];

function Demo({ name, description, code, children }) {
  return <section className="docs-section"><div className="docs-section-heading"><div><h2>{name}</h2><p>{description}</p></div><a href={`#${name.toLowerCase().replaceAll(" ", "-")}`} aria-label={`Link to ${name}`}><Icon name="arrowUpRight" size={16} /></a></div><div className="docs-preview">{children}</div><pre className="docs-code"><code>{code}</code></pre></section>;
}

function ComponentsPage({ onBack }) {
  const [date, setDate] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [assetTypes, setAssetTypes] = useState(["stocks"]);
  const [assetCombo, setAssetCombo] = useState(["etfs"]);
  const [tab, setTab] = useState("Overview");
  const [switchOn, setSwitchOn] = useState(true);
  const commands = [{ id: "home", label: "Open portfolio", group: "Navigation", shortcut: "⌘ P" }, { id: "alert", label: "Create price alert", group: "Actions", shortcut: "⌘ A" }, { id: "theme", label: "Toggle dark mode", group: "Preferences" }];

  return <div className="docs-page">
    <header className="docs-header"><div className="docs-brand"><button className="docs-back" type="button" aria-label="Back to dashboard" onClick={onBack}><Icon name="arrowLeft" /></button><div><span className="docs-eyebrow">Pocket Invest</span><h1>UI components</h1></div></div><div className="docs-header-actions"><Button variant="default" onClick={() => setCommandOpen(true)}><Icon name="command" size={16} /><span className="docs-hide-mobile">Command menu</span></Button><Button variant="primary" onClick={onBack}>View dashboard</Button></div></header>
    <div className="docs-layout"><aside className="docs-sidebar"><span className="docs-eyebrow">On this page</span>{sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.label}</a>)}<div className="docs-sidebar-note"><strong>Copy-friendly by design</strong><p>Every component is local source code. Copy the primitive, keep the tokens, and adapt it to your app.</p></div></aside><main className="docs-content"><div className="docs-hero"><Badge variant="brand">shadcn-style</Badge><h2>Build polished investment flows, one primitive at a time.</h2><p>A dependency-free component collection extracted from the Pocket Invest product language. Preview the pieces, inspect the API, and reuse them in any React codebase.</p></div>
      <div id="foundations"><Demo name="Buttons, badges & cards" description="Primary actions, semantic status, and surface composition." code={`<Card><Badge variant="success">+4.8%</Badge><Button variant="primary">Invest now</Button></Card>`}><div className="docs-row"><Button variant="primary">Invest now</Button><Button variant="success">Buy asset</Button><Button variant="default">Secondary</Button><Badge variant="success">+4.8%</Badge><Badge variant="danger">-0.9%</Badge><Avatar fallback="EY" /></div></Demo><Demo name="Icon select" description="Choose from one consistent, standard SVG icon set instead of mixing emoji and text glyphs." code={`<IconSelect value={icon} onValueChange={setIcon} />`}><div className="docs-form-small"><IconSelect value="trendingUp" onValueChange={() => {}} /></div></Demo></div>
      <div id="forms"><Demo name="Inputs & selection" description="Form controls with native mobile behavior and custom searchable selection." code={`<DatePicker value={date} onValueChange={setDate} />\n<MultiSelect options={options} value={value} onValueChange={setValue} />\n<MultiSelectCombobox options={assets} value={value} onValueChange={setValue} />`}><div className="docs-form-grid"><div><Label htmlFor="docs-input">Search assets</Label><Input id="docs-input" placeholder="Search by name or symbol" /></div><div><Label>Order type</Label><Select defaultValue="market"><option value="market">Market order</option><option value="limit">Limit order</option></Select></div><div><Label>Settlement date</Label><DatePicker value={date} onValueChange={setDate} placeholder="Choose a date" /></div><div><Label>Asset types</Label><MultiSelect options={assetOptions} value={assetTypes} onValueChange={setAssetTypes} /></div><div><Label>Search and select assets</Label><MultiSelectCombobox options={assetOptions} value={assetCombo} onValueChange={setAssetCombo} placeholder="Choose assets" /></div><div><Label>Notes</Label><Textarea placeholder="Add an investment note…" /></div></div></Demo><Demo name="Native multiple select" description="Use the browser’s native multi-picker when platform familiarity matters most." code={`<SelectMultiple options={options} />`}><div className="docs-form-small"><SelectMultiple options={assetOptions} defaultValue={["stocks", "etfs"]} /></div></Demo></div>
      <div id="overlay"><Demo name="Dialog & command palette" description="Modal surfaces and keyboard-first app navigation." code={`<CommandPalette open={open} commands={commands} />\n<Dialog open={open} title="Price alert">…</Dialog>`}><div className="docs-row"><Button variant="primary" onClick={() => setDialogOpen(true)}>Open dialog</Button><Button variant="default" onClick={() => setCommandOpen(true)}>Open command palette</Button></div><Dialog open={dialogOpen} onOpenChange={setDialogOpen} title="Create a price alert" description="Get notified when an asset reaches your target."><div className="docs-form-grid"><Label htmlFor="target">Target price</Label><Input id="target" placeholder="€5.50" /><Button variant="primary" onClick={() => setDialogOpen(false)}>Save alert</Button></div></Dialog><CommandPalette open={commandOpen} onOpenChange={setCommandOpen} commands={commands} /></Demo><Demo name="Tabs, segmented control & menus" description="Compact navigation patterns for product surfaces." code={`<Tabs items={["Overview", "Activity"]} />\n<DropdownMenu items={items} />`}><div className="docs-row docs-row-wrap"><Tabs items={["Overview", "Activity", "Insights"]} value={tab} onValueChange={setTab} /><SegmentedControl items={["1D", "1W", "1M"]} value="1W" onValueChange={() => {}} /><DropdownMenu label="More actions" items={[{ label: "Duplicate" }, { label: "Archive" }]} /></div></Demo></div>
      <div id="feedback"><Demo name="Feedback & status" description="Communicate progress, system state, and supporting context." code={`<Alert variant="success" title="Order placed" />\n<Progress value={68} />\n<Tooltip label="More details">?</Tooltip>`}><div className="docs-feedback"><Alert variant="success" title="Order placed">Your simulated order is ready.</Alert><Progress value={68} /><div className="docs-row"><Switch checked={switchOn} onChange={(event) => setSwitchOn(event.target.checked)} /><Checkbox defaultChecked /><Tooltip label="Analysts publish a 12-month target">Hover for context</Tooltip><Skeleton className="docs-skeleton" /></div><Accordion items={[{ title: "What is a market order?", content: "A market order is simulated at the current displayed price." }, { title: "Can I reuse these components?", content: "Yes. They are local source files under src/components/ui." }]} /></div></Demo><Demo name="Calendar" description="A standalone calendar is available when a full picker surface is preferable." code={`<Calendar value={date} onValueChange={setDate} />`}><Calendar value={date} onValueChange={setDate} /></Demo></div>
    </main></div>
  </div>;
}

export default ComponentsPage;
