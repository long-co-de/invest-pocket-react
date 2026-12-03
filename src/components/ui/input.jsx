import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const Input = forwardRef(function Input({ className, ...props }, ref) {
  return <input ref={ref} className={cn("ui-input", className)} {...props} />;
});

const Field = forwardRef(function Field(
  { className, label, htmlFor, action, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cn("ui-field", className)} {...props}>
      <label htmlFor={htmlFor}>
        <span>{label}</span>
        {action}
      </label>
      {children}
    </div>
  );
});

export { Input, Field };
