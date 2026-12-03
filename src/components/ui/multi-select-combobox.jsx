import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";
import { Icon } from "./icon";

function MultiSelectCombobox({ options = [], value = [], onValueChange, placeholder = "Search and select", className }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);
  const selected = options.filter((option) => value.includes(option.value));
  const filtered = options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onPointerDown = (event) => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const toggle = (optionValue) => onValueChange?.(value.includes(optionValue) ? value.filter((item) => item !== optionValue) : [...value, optionValue]);

  return (
    <div ref={rootRef} className={cn("ui-combobox ui-multi-select-combobox", { "is-open": open }, className)}>
      <button type="button" className="ui-combobox-trigger" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
        <span>{selected.length ? `${selected.length} selected` : placeholder}</span><Icon name="chevronDown" size={16} />
      </button>
      {open && <div className="ui-combobox-popover">
        <input autoFocus className="ui-combobox-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search options…" aria-label="Search options" />
        <div className="ui-combobox-options" role="group" aria-label={placeholder}>
          {filtered.length ? filtered.map((option) => <label key={option.value} className="ui-multi-select-option"><input type="checkbox" checked={value.includes(option.value)} onChange={() => toggle(option.value)} /><span>{option.label}</span></label>) : <span className="ui-combobox-empty">No results found.</span>}
        </div>
        {selected.length > 0 && <button type="button" className="ui-multi-select-clear" onClick={() => onValueChange?.([])}>Clear selection</button>}
      </div>}
    </div>
  );
}

export { MultiSelectCombobox };
