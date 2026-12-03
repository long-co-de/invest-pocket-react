import { cn } from "../../lib/utils";

function SegmentedControl({ items, value, onValueChange, className, buttonClassName }) {
  return (
    <div className={cn("ui-segmented-control", className)} role="group">
      {items.map((item) => {
        const itemValue = typeof item === "string" ? item : item.value;
        const label = typeof item === "string" ? item : item.label;
        return (
          <button
            key={itemValue}
            type="button"
            className={cn("ui-segmented-control-item press", buttonClassName, { on: value === itemValue })}
            aria-pressed={value === itemValue}
            onClick={() => onValueChange(itemValue)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export { SegmentedControl };
