import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export default function ModalDialog() {
  const [isOpen, setIsOpen] = useState(false);

  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeModal = () => {
    setIsOpen(false);

    setTimeout(() => {
      openButtonRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key === "Tab" && dialogRef.current) {
      const focusableElements =
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

      const elements = Array.from(focusableElements);

      if (elements.length === 0) return;

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];

      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  };

  return (
    <section>
      <h2>Accessible Modal Dialog</h2>

      <button
        ref={openButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Open Dialog
      </button>

      {isOpen && (
        <div
          role="presentation"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.5)",
            display: "grid",
            placeItems: "center",
            zIndex: 50,
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            aria-describedby="dialog-description"
            onKeyDown={handleKeyDown}
            style={{
              background: "white",
              color: "black",
              padding: "2rem",
              borderRadius: "8px",
              maxWidth: "500px",
              width: "90%",
            }}
          >
            <h3 id="dialog-title">Example Dialog</h3>

            <p id="dialog-description">
              This dialog traps keyboard focus and returns focus to the trigger
              when closed.
            </p>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeModal}
            >
              Close Dialog
            </button>

            <button type="button" onClick={closeModal}>
              Confirm
            </button>
          </div>
        </div>
      )}
    </section>
  );
}