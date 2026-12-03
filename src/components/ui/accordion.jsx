import { useState } from "react";
import { cn } from "../../lib/utils";
import { Icon } from "./icon";

function Accordion({ items = [], className }) {
  const [open, setOpen] = useState(null);
  return <div className={cn("ui-accordion", className)}>{items.map((item, index) => <div key={item.value || item.title} className={cn("ui-accordion-item", { open: open === index })}><button type="button" className="ui-accordion-trigger" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}><span>{item.title}</span><Icon name="chevronDown" size={16} /></button>{open === index && <div className="ui-accordion-content">{item.content}</div>}</div>)}</div>;
}

export { Accordion };
