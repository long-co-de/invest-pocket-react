import { cn } from "../../lib/utils";

function Tabs({ items, value, onValueChange, className }) {
  return (
    <div className={cn("ui-tabs", className)}>
      <div className="ui-tabs-list" role="tablist">
        {items.map((item) => {
          const itemValue = typeof item === "string" ? item : item.value;
          const label = typeof item === "string" ? item : item.label;
          return <button key={itemValue} type="button" role="tab" aria-selected={itemValue === value} className={cn("ui-tab", { active: itemValue === value })} onClick={() => onValueChange?.(itemValue)}>{label}</button>;
        })}
      </div>
    </div>
  );
}

export { Tabs };
