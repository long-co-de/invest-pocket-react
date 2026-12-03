import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";
import { Icon } from "./icon";

function MultiSelect({ options = [], value = [], onValueChange, placeholder = "Select options", className }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const selected = options.filter((option) => value.includes(option.value));

  useEffect(() => {
    const onPointerDown = (event) => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const toggle = (optionValue) => {
    const next = value.includes(optionValue) ? value.filter((item) => item !== optionValue) : [...value, optionValue];
    onValueChange?.(next);
  };

  return (
    <div ref={rootRef} className={cn("ui-multi-select", { "is-open": open }, className)}>
      <button type="button" className="ui-multi-select-trigger" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
        <span className={cn({ "ui-multi-select-placeholder": !selected.length })}>{selected.length ? selected.map((option) => option.label).join(", ") : placeholder}</span>
        <span className="ui-multi-select-count" aria-label={`${selected.length} selected`}>{selected.length || <Icon name="chevronDown" size={16} />}</span>
      </button>
      {open && <div className="ui-multi-select-popover" role="group" aria-label={placeholder}>
        {options.map((option) => <label key={option.value} className="ui-multi-select-option"><input type="checkbox" checked={value.includes(option.value)} onChange={() => toggle(option.value)} /><span>{option.label}</span></label>)}
        {selected.length > 0 && <button type="button" className="ui-multi-select-clear" onClick={() => onValueChange?.([])}>Clear selection</button>}
      </div>}
    </div>
  );
}

export { MultiSelect };
