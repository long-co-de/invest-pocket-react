import { cn } from "../../lib/utils";

function Badge({ children, variant = "neutral", className }) {
  return <span className={cn("ui-badge", `ui-badge-${variant}`, className)}>{children}</span>;
}

export { Badge };
