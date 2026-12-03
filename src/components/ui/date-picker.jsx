import { useEffect, useRef, useState } from "react";
import { Calendar } from "./calendar";
import { Icon } from "./icon";
import { cn } from "../../lib/utils";

function DatePicker({ value, onValueChange, placeholder = "Pick a date", minDate, maxDate, className }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  useEffect(() => {
    const close = (event) => { if (!rootRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const label = value ? new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { dateStyle: "medium" }) : placeholder;
  return <div ref={rootRef} className={cn("ui-date-picker", { "is-open": open }, className)}><button type="button" className="ui-date-picker-trigger" aria-expanded={open} onClick={() => setOpen((current) => !current)}><span className={cn({ "ui-date-picker-placeholder": !value })}><Icon name="calendar" size={16} /> {label}</span><Icon name="chevronDown" size={16} /></button>{open && <div className="ui-date-picker-popover"><Calendar value={value} onValueChange={(next) => { onValueChange?.(next); setOpen(false); }} minDate={minDate} maxDate={maxDate} /></div>}</div>;
}

export { DatePicker };
