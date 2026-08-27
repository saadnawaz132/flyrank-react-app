import { useState } from "react";

export default function Disclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section>
      <h2>Accessible Disclosure</h2>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="disclosure-content"
        onClick={() => setIsOpen((previousState) => !previousState)}
      >
        {isOpen ? "Hide details" : "Show details"}
      </button>

      <div id="disclosure-content" hidden={!isOpen}>
        <p>
          This is a disclosure component. The button controls whether this
          content is visible.
        </p>

        <p>
          The aria-expanded attribute communicates the current expanded state
          to assistive technologies.
        </p>
      </div>
    </section>
  );
}