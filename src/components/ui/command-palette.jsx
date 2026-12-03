import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../../lib/utils";
import { Icon } from "./icon";

function CommandPalette({ open, onOpenChange, commands = [], placeholder = "Search commands…", className }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const filtered = useMemo(() => commands.filter((command) => `${command.label} ${command.group || ""}`.toLowerCase().includes(query.toLowerCase())), [commands, query]);
  useEffect(() => { if (open) { setQuery(""); requestAnimationFrame(() => inputRef.current?.focus()); } }, [open]);
  useEffect(() => { const onKeyDown = (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); onOpenChange?.(!open); } if (event.key === "Escape" && open) onOpenChange?.(false); }; document.addEventListener("keydown", onKeyDown); return () => document.removeEventListener("keydown", onKeyDown); }, [open, onOpenChange]);
  if (!open) return null;
  return <div className="ui-command-overlay" role="presentation" onMouseDown={() => onOpenChange?.(false)}><div className={cn("ui-command-palette", className)} role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(event) => event.stopPropagation()}><div className="ui-command-search"><Icon name="search" size={18} /><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder} /><kbd>ESC</kbd></div><div className="ui-command-results">{filtered.length ? filtered.map((command) => <button key={command.id || command.label} type="button" className="ui-command-item" onClick={() => { command.onSelect?.(); onOpenChange?.(false); }}><span className="ui-command-icon">{typeof command.icon === "string" ? <Icon name={command.icon} size={16} /> : command.icon || <Icon name="arrowUpRight" size={16} />}</span><span><strong>{command.label}</strong>{command.group && <small>{command.group}</small>}</span><kbd>{command.shortcut || ""}</kbd></button>) : <p className="ui-command-empty">No commands found.</p>}</div></div></div>;
}

export { CommandPalette };
