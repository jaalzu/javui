import { Progress } from "@sireui/ui";
import { defineHero, ex, type Example } from "@/docs/example";

export const hero = defineHero(
  `<Progress label="Uploading" value={40} />`,
  <Progress label="Uploading" value={40} />,
  { maxWidth: 320 },
);

export const examples: Example[] = [
    ex(
      "Determinate",
      `<Progress label="Uploading" value={40} />`,
      <Progress label="Uploading" value={40} />,
      undefined,
      undefined,
      undefined,
      320,
    ),
    ex(
      "Indeterminate",
      `<Progress label="Working" value={null} />`,
      <Progress label="Working" value={null} />,
      "Use null when you do not know how long it will take.",
      undefined,
      undefined,
      320,
    ),
];
