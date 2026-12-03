import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";

function Dialog({ open, onOpenChange, title, description, children, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cn("ui-dialog", className)}
      onCancel={() => onOpenChange?.(false)}
      onClose={() => onOpenChange?.(false)}
    >
      <div className="ui-dialog-header">
        {title && <h2>{title}</h2>}
        {description && <p>{description}</p>}
      </div>
      <div className="ui-dialog-content">{children}</div>
      <button className="ui-dialog-close" type="button" aria-label="Close dialog" onClick={() => ref.current?.close()}>
        ×
      </button>
    </dialog>
  );
}

export { Dialog };
