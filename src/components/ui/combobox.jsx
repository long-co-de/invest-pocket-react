import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";
import { Icon } from "./icon";

function Combobox({ options = [], value, onValueChange, placeholder = "Select an option", className }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);
  const selected = options.find((option) => option.value === value);
  const filtered = options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div ref={rootRef} className={cn("ui-combobox", { "is-open": open }, className)}>
      <button type="button" className="ui-combobox-trigger" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
        <span>{selected?.label || placeholder}</span><Icon name="chevronDown" size={16} />
      </button>
      {open && (
        <div className="ui-combobox-popover">
          <input autoFocus className="ui-combobox-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search options…" aria-label="Search options" />
          <div className="ui-combobox-options" role="listbox">
            {filtered.length ? filtered.map((option) => (
              <button key={option.value} type="button" role="option" aria-selected={option.value === value} className={cn("ui-combobox-option", { selected: option.value === value })} onClick={() => { onValueChange?.(option.value); setOpen(false); setQuery(""); }}>
                {option.label}
              </button>
            )) : <span className="ui-combobox-empty">No results found.</span>}
          </div>
        </div>
      )}
    </div>
  );
}

export { Combobox };
