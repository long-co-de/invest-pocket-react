import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const Switch = forwardRef(function Switch({ className, checked, onChange, ...props }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      className={cn("ui-switch", { "is-on": checked }, className)}
      onClick={() => onChange?.({ target: { checked: !checked } })}
      {...props}
    >
      <span className="ui-switch-thumb" />
    </button>
  );
});

export { Switch };
