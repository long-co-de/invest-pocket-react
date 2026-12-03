import { cn } from "../../lib/utils";

function Separator({ orientation = "horizontal", className }) {
  return <div role="separator" aria-orientation={orientation} className={cn("ui-separator", `ui-separator-${orientation}`, className)} />;
}

export { Separator };
