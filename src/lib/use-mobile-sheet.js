import { useEffect, useRef, useState } from "react";

function useMobileSheet(open, onClose) {
  const [offset, setOffset] = useState(0);
  const startY = useRef(null);
  const dragging = useRef(false);

  useEffect(() => {
    if (!open) {
      setOffset(0);
      return undefined;
    }

    const isMobile = window.matchMedia?.("(max-width: 600px)").matches;
    if (!isMobile) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const onTouchStart = (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    startY.current = touch.clientY;
    dragging.current = true;
  };

  const onTouchMove = (event) => {
    if (!dragging.current || startY.current === null) return;
    const touch = event.touches[0];
    if (!touch) return;
    const delta = touch.clientY - startY.current;
    if (delta > 0) {
      if (event.cancelable) event.preventDefault();
      setOffset(Math.min(delta, 240));
    }
  };

  const onTouchEnd = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if ((offset >= 80)) onClose?.();
    else setOffset(0);
    startY.current = null;
  };

  return {
    offset,
    handlers: { onTouchStart, onTouchMove, onTouchEnd, onTouchCancel: onTouchEnd },
  };
}

export { useMobileSheet };
