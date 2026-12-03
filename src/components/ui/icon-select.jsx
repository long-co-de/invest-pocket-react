import { useEffect, useRef, useState } from "react";
import { Icon, iconNames } from "./icon";
import { cn } from "../../lib/utils";
import { useMobileSheet } from "../../lib/use-mobile-sheet";

function IconSelect({ value = "sparkles", onValueChange, options = iconNames, placeholder = "Choose an icon", className }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const close = () => setOpen(false);
  const { offset, handlers } = useMobileSheet(open, close);
  useEffect(() => {
    const close = (event) => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  return <div ref={rootRef} className={cn("ui-icon-select", { "is-open": open }, className)}><button type="button" className="ui-icon-select-trigger" aria-expanded={open} aria-label={value ? `Selected icon: ${value}` : placeholder} onClick={() => setOpen((current) => !current)}><span className="ui-icon-select-value">{value ? <><Icon name={value} /> <span>{value}</span></> : placeholder}</span><Icon name="chevronDown" size={16} /></button>{open && <><div className="ui-mobile-sheet-backdrop" aria-hidden="true" onClick={close} /><div className="ui-icon-select-popover" role="listbox" aria-label="Choose an icon" style={{ "--ui-sheet-offset": `${offset}px` }}><div className="ui-mobile-sheet-handle" {...handlers} aria-hidden="true"><span /></div>{options.map((name) => <button type="button" role="option" aria-selected={name === value} className={cn("ui-icon-option", { selected: name === value })} key={name} onClick={() => { onValueChange?.(name); close(); }}><Icon name={name} size={19} /><span>{name}</span></button>)}</div></>}</div>;
}

export { IconSelect };
