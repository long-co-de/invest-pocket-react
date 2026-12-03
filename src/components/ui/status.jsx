import { cn } from "../../lib/utils";

function Alert({ title, children, variant = "neutral", className }) { return <div role="status" className={cn("ui-alert", `ui-alert-${variant}`, className)}><strong>{title}</strong>{children && <span>{children}</span>}</div>; }
function Progress({ value = 0, className }) { return <div className={cn("ui-progress", className)} role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>; }
function Skeleton({ className }) { return <div className={cn("ui-skeleton", className)} aria-hidden="true" />; }
function Avatar({ src, alt = "", fallback = "PI", className }) { return <div className={cn("ui-avatar", className)}>{src ? <img src={src} alt={alt} /> : fallback}</div>; }
function Tooltip({ label, children, className }) { return <span className={cn("ui-tooltip", className)}><span className="ui-tooltip-trigger">{children}</span><span role="tooltip" className="ui-tooltip-content">{label}</span></span>; }

export { Alert, Progress, Skeleton, Avatar, Tooltip };
