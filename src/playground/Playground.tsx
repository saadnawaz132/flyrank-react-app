import Disclosure from "./Disclosure";
import ModalDialog from "./ModalDialog";
import Tabs from "./Tabs";
import ShadcnExamples from "./ShadcnExamples";

export default function Playground() {
  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "2rem",
      }}
    >
      <h1>Accessible Components Playground</h1>

      <p>
        This playground demonstrates accessible React components built using
        W3C ARIA patterns and shadcn/ui.
      </p>

      <hr />

      <Disclosure />

      <hr />

      <ModalDialog />

      <hr />

      <Tabs />

      <hr />

      <ShadcnExamples />
    </main>
  );
}