import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const Select = forwardRef(function Select({ className, children, ...props }, ref) {
  return (
    <select ref={ref} className={cn("ui-select", className)} {...props}>
      {children}
    </select>
  );
});

export { Select };
