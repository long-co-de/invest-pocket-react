import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";
import { Icon } from "./icon";

function DropdownMenu({ label = "Open menu", items = [], className }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (event) => { if (!ref.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  return (
    <div ref={ref} className={cn("ui-dropdown", className)}>
      <button type="button" className="ui-dropdown-trigger" aria-expanded={open} onClick={() => setOpen((current) => !current)}>{label} <Icon name="chevronDown" size={16} /></button>
      {open && <div className="ui-dropdown-content" role="menu">{items.map((item) => <button key={item.label} type="button" role="menuitem" className="ui-dropdown-item" onClick={() => { item.onSelect?.(); setOpen(false); }}>{item.label}</button>)}</div>}
    </div>
  );
}

export { DropdownMenu };
