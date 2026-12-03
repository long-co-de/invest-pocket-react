import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const IconButton = forwardRef(function IconButton(
  { className, label, type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cn("ui-icon-button", className)}
      {...props}
    />
  );
});

export { IconButton };
