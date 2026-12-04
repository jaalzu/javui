import { Progress } from "@sireui/ui";
import { defineHero, ex, type Example } from "@/docs/example";

export const hero = defineHero(
  `<Progress label="Uploading" value={40} />`,
  <div style={{ width: "100%", maxWidth: 320, marginInline: "auto" }}>
    <Progress label="Uploading" value={40} />
  </div>,
);

export const examples: Example[] = [
    ex(
      "Determinate",
      `<Progress label="Uploading" value={40} />`,
      <div style={{ width: "100%", maxWidth: 320, marginInline: "auto" }}>
        <Progress label="Uploading" value={40} />
      </div>,
    ),
    ex(
      "Indeterminate",
      `<Progress label="Working" value={null} />`,
      <div style={{ width: "100%", maxWidth: 320, marginInline: "auto" }}>
        <Progress label="Working" value={null} />
      </div>,
      "Use null when you do not know how long it will take.",
    ),
];
