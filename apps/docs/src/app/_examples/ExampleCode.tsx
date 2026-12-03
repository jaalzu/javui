import { CodeBlock } from "@sireui/ui/server";
import { CaretDownIcon } from "@/icons";
import { CopyExampleCode } from "./CopyExampleCode";
import styles from "./Examples.module.css";

export function ExampleCode({ code }: { code: string }) {
  return (
    <div className={styles.exampleCodeHeader}>
      <details>
        <summary>
          <CaretDownIcon size="xs" className={styles.chev} />
          <span className={styles.exampleCodeLabel}>Show code</span>
          <CopyExampleCode code={code} />
        </summary>
        <CodeBlock language="tsx" label="Code" code={code} minimal lineNumbers />
      </details>
    </div>
  );
}
