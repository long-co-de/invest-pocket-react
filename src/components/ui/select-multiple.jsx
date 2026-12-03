import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const SelectMultiple = forwardRef(function SelectMultiple({ options = [], className, ...props }, ref) {
  return (
    <select ref={ref} multiple className={cn("ui-select ui-select-multiple", className)} {...props}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  );
});

export { SelectMultiple };
