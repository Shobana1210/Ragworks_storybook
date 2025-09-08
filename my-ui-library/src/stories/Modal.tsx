import React, { useEffect, useRef } from "react";
import { Backdrop, Dialog } from "./Modal.styles";

export interface ModalProps {
  isOpen: boolean;
  title?: string;
  onClose: () => void;
  children?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previouslyFocused.current = document.activeElement as HTMLElement;
      window.setTimeout(() => {
        dialogRef.current?.focus();
      }, 0);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
        if (e.key === "Tab") {
          // simple trap: keep focus inside modal
          const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
          ) ?? [];
          if (focusable.length === 0) { e.preventDefault(); return; }
          const first = focusable[0], last = focusable[focusable.length - 1];
          if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        }
      };
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("keydown", onKey);
      };
    } else {
      previouslyFocused.current?.focus();
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return (
    <Backdrop aria-modal="true" role="dialog" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <Dialog ref={dialogRef} tabIndex={-1} aria-label={title || "Dialog"}>
        {title && <h2>{title}</h2>}
        <div>{children}</div>
        <div style={{marginTop: 16, textAlign: "right"}}>
          <button onClick={onClose}>Close</button>
        </div>
      </Dialog>
    </Backdrop>
  );
};
