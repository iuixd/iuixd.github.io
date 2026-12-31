import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import GreetingDialog from "./GreetingDialog";
import SnowflakeButton from "./SnowflakeButton";
import { markGreetingSeen } from "./season";

export default function Greeting({ open, preview, onShow, onHide }) {
  const buttonRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      if (!preview) markGreetingSeen();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [open, preview]);

  // Rendered next to #root, not inside it, so #root can be made inert behind the dialog.
  return createPortal(
    <>
      {!open && <SnowflakeButton ref={buttonRef} onClick={onShow} />}
      <AnimatePresence>
        {open && <GreetingDialog key="greeting" onHide={onHide} />}
      </AnimatePresence>
    </>,
    document.body
  );
}
