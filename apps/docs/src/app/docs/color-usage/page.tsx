import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  Checkbox,
  Heading,
  Input,
  Kbd,
  Tabs,
  Text,
  Toggle,
} from "@sireui/ui";
import { CodeBlock } from "@sireui/ui/server";
import { DocPage } from "@/app/docs/_page/DocPage";
import { ColorValueReader } from "./ColorValueReader";
import s from "./color-usage.module.css";

export const metadata: Metadata = { title: "Color usage" };

const tabsForControl = [
  { value: "overview", label: "Overview", content: "Overview" },
  { value: "details", label: "Details", content: "Details" },
];

const tabsForIndicator = [
  { value: "design", label: "Design", content: "Design" },
  { value: "code", label: "Code", content: "Code" },
];

const syntaxSample = `// Every syntax token appears in this sample
import { sum } from "./math";

const total = sum(42, "items"); // comment

export function format(value: number) {
  return \`\${value} items\`;
}`;

function Specimen({
  token,
  use,
  children,
}: {
  token: string;
  use: string;
  children: ReactNode;
}) {
  return (
    <div className={s.specimen}>
      <div className={s.demo}>{children}</div>
      <div className={s.meta}>
        <div className={s.tokenRow}>
          <span
            className={s.swatch}
            data-color-swatch={`--color-${token}`}
            style={{ background: `var(--color-${token})` }}
          />
          <span className={s.names}>
            <code className={s.name}>--color-{token}</code>
            <code className={s.value} data-color-value={`--color-${token}`}>
              —
            </code>
          </span>
        </div>
        <p className={s.desc}>{use}</p>
      </div>
    </div>
  );
}

function BorderChip({ token, label }: { token: string; label: string }) {
  return (
    <span
      className={s.borderChip}
      style={{ borderColor: `var(--color-${token})` }}
    >
      {label}
    </span>
  );
}

function SolidChip({
  token,
  textToken,
  label,
}: {
  token: string;
  textToken: string;
  label: string;
}) {
  return (
    <span
      className={s.solidChip}
      style={{
        background: `var(--color-${token})`,
        color: `var(--color-${textToken})`,
      }}
    >
      {label}
    </span>
  );
}

export default function ColorUsage() {
  return (
    <DocPage
      href="/docs/color-usage"
      title="Color usage"
      description="Every color token once, next to a live component that consumes it. Switch the theme in the header to compare light and dark values."
    >
      <ColorValueReader />
      <p>
        Each card shows the token, its resolved hex value for the current theme,
        where it is used, and a component built only from semantic tokens.
        Hover, focus and press the controls to test the rest of the states. The
        swatch next to the name shows the color; the value below updates when
        you switch themes.
      </p>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Surfaces
        </Heading>
        <p className={s.groupNote}>
          Backgrounds for the page and the blocks on it.
        </p>
        <div className={s.grid}>
          <Specimen token="page" use="The page itself. Every screen starts here.">
            <div className={s.pageSurface}>
              <span className={s.stageText}>Page</span>
              <div className={s.miniCard}>Card on page</div>
            </div>
          </Specimen>

          <Specimen token="card" use="Cards, panels and table rows on the page.">
            <Card size="sm" variant="surface" className={s.fullWidth}>
              <CardContent>Card surface</CardContent>
            </Card>
          </Specimen>

          <Specimen
            token="sunken"
            use="Code blocks, wells and inset fields inside a card."
          >
            <div
              className={s.fullWidth}
              style={{
                background: "var(--color-sunken)",
                padding: "var(--space-2) var(--space-3)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <code>const total = sum(items);</code>
            </div>
          </Specimen>

          <Specimen
            token="highlight"
            use="Metrics, totals and goals that stand out inside a card."
          >
            <div
              className={s.fullWidth}
              style={{
                background: "var(--color-highlight)",
                padding: "var(--space-2) var(--space-3)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <strong>94%</strong> coverage
            </div>
          </Specimen>

          <Specimen
            token="modal"
            use="Select, combobox, menu and dialog surfaces above the page."
          >
            <span className={s.modalDemo}>Floating panel</span>
          </Specimen>

          <Specimen
            token="overlay"
            use="Backdrop behind dialogs and sheets."
          >
            <div className={s.overlayStage}>
              <span className={s.stageText}>Page</span>
              <div className={s.overlayLayer}>
                <span className={s.modalDemoSmall}>Dialog</span>
              </div>
            </div>
          </Specimen>

          <Specimen
            token="page-translucent"
            use="Sticky headers and floating panels that let content show through."
          >
            <div className={s.translucentDemo}>Sticky header</div>
          </Specimen>

          <Specimen
            token="surface-solid"
            use="Avatars and surfaces that must not show what is behind them."
          >
            <Avatar name="Ada Lovelace" size="lg" />
          </Specimen>

          <Specimen
            token="neutral-subtle"
            use="Soft neutral tint behind text or icons."
          >
            <span className={s.neutralSubtle}>Neutral</span>
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Component and control
        </Heading>
        <p className={s.groupNote}>
          Resting faces and the states of interactive controls.
        </p>
        <div className={s.grid}>
          <Specimen
            token="component"
            use="Secondary buttons, toggles and control backgrounds at rest."
          >
            <Button variant="secondary" size="sm">
              Secondary
            </Button>
          </Specimen>

          <Specimen token="component-hover" use="Hover on component surfaces.">
            <Button variant="secondary" size="sm" data-force="hover">
              Hover
            </Button>
          </Specimen>

          <Specimen
            token="component-hover-subtle"
            use="Quiet hover on InputGroup, Radio and table rows."
          >
            <span
              className={s.stateChip}
              style={{ background: "var(--color-component-hover-subtle)" }}
            >
              Quiet hover
            </span>
          </Specimen>

          <Specimen
            token="component-hover-faint"
            use="Barely visible hover on large surfaces such as table rows."
          >
            <span
              className={s.stateChip}
              style={{ background: "var(--color-component-hover-faint)" }}
            >
              Faint hover
            </span>
          </Specimen>

          <Specimen
            token="component-active"
            use="Pressed checkbox, radio and switch."
          >
            <Checkbox
              defaultChecked
              label="Pressed"
              data-force="active"
            />
          </Specimen>

          <Specimen
            token="component-on-sunken"
            use="Controls that sit on a sunken area and must still stand out."
          >
            <div className={s.sunkenOn}>
              <Button variant="secondary" size="sm">
                On sunken
              </Button>
            </div>
          </Specimen>

          <Specimen
            token="control"
            use="Resting face of the default tabs and neutral controls."
          >
            <Tabs aria-label="Control surface" items={tabsForControl} />
          </Specimen>

          <Specimen token="control-hover" use="Hovered neutral control.">
            <span
              className={s.stateChip}
              style={{ background: "var(--color-control-hover)" }}
            >
              Hovered control
            </span>
          </Specimen>

          <Specimen
            token="toggle-active"
            use="Selected toggle and the active tab face."
          >
            <Toggle defaultPressed>Selected</Toggle>
          </Specimen>

          <Specimen
            token="field"
            use="Resting background of Input and Textarea."
          >
            <Input aria-label="Field background" placeholder="Field" size="sm" />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Transparent
        </Heading>
        <p className={s.groupNote}>
          Ghost controls and list items that only paint on interaction.
        </p>
        <div className={s.grid}>
          <Specimen
            token="transparent-hover"
            use="Ghost buttons and menu items on hover."
          >
            <Button variant="ghost" size="sm" data-force="hover">
              Ghost hover
            </Button>
          </Specimen>

          <Specimen
            token="transparent-active"
            use="Selected menu items and pressed ghost controls."
          >
            <span
              className={s.stateChip}
              style={{ background: "var(--color-transparent-active)" }}
            >
              Selected
            </span>
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Foreground
        </Heading>
        <p className={s.groupNote}>Text and icons.</p>
        <div className={s.grid}>
          <Specimen token="primary-foreground" use="Main text and icons.">
            <Text size="sm">Primary text</Text>
          </Specimen>

          <Specimen token="secondary-foreground" use="Supporting text.">
            <Text size="sm" tone="muted">
              Secondary text
            </Text>
          </Specimen>

          <Specimen
            token="tertiary-foreground"
            use="Hints, placeholders and metadata."
          >
            <Text variant="caption" tone="subtle">
              Tertiary metadata
            </Text>
          </Specimen>

          <Specimen
            token="disabled-foreground"
            use="Text and icons of disabled controls."
          >
            <span className={s.disabledText}>Disabled text</span>
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Inverted
        </Heading>
        <p className={s.groupNote}>The main action and its text.</p>
        <div className={s.grid}>
          <Specimen
            token="inverted-solid"
            use="Primary button background."
          >
            <Button size="sm">Primary</Button>
          </Specimen>

          <Specimen
            token="inverted-solid-hover"
            use="Primary button on hover."
          >
            <Button size="sm" data-force="hover">
              Hover
            </Button>
          </Specimen>

          <Specimen
            token="inverted-solid-active"
            use="Primary button pressed."
          >
            <SolidChip
              token="inverted-solid-active"
              textToken="on-inverted-foreground"
              label="Pressed"
            />
          </Specimen>

          <Specimen
            token="on-inverted-foreground"
            use="Text and icons on inverted solid surfaces."
          >
            <SolidChip
              token="inverted-solid"
              textToken="on-inverted-foreground"
              label="Aa"
            />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Brand
        </Heading>
        <p className={s.groupNote}>
          Accent actions and brand-colored text and borders.
        </p>
        <div className={s.grid}>
          <Specimen
            token="brand-solid"
            use="Accent buttons and selected states."
          >
            <Button size="sm" variant="accent">
              Accent
            </Button>
          </Specimen>

          <Specimen
            token="brand-solid-hover"
            use="Accent button on hover."
          >
            <Button size="sm" variant="accent" data-force="hover">
              Hover
            </Button>
          </Specimen>

          <Specimen
            token="brand-subtle"
            use="Soft brand tint behind badges and labels."
          >
            <Badge variant="brand">Brand</Badge>
          </Specimen>

          <Specimen
            token="brand-foreground"
            use="Brand text and icons on the page and cards."
          >
            <Text size="sm" tone="brand">
              Brand text
            </Text>
          </Specimen>

          <Specimen
            token="brand-foreground-soft"
            use="Brand text and icons on a soft brand tint."
          >
            <span className={s.brandSoft}>Brand soft</span>
          </Specimen>

          <Specimen
            token="on-brand-solid-foreground"
            use="Text and icons on brand fills."
          >
            <SolidChip
              token="brand-solid"
              textToken="on-brand-solid-foreground"
              label="Aa"
            />
          </Specimen>

          <Specimen
            token="brand-border-default"
            use="Selected cards, checked controls and active fields."
          >
            <div className={s.brandBorder}>Selected</div>
          </Specimen>

          <Specimen
            token="brand-border-focus"
            use="Focus ring on every interactive control."
          >
            <Input
              aria-label="Focus ring"
              data-force="focus"
              defaultValue="Focused"
              size="sm"
            />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Positive
        </Heading>
        <div className={s.grid}>
          <Specimen
            token="positive-solid"
            use="Success icons and strong positive fills."
          >
            <Alert tone="success" title="Saved" />
          </Specimen>

          <Specimen
            token="positive-solid-hover"
            use="Hover on positive solid fills."
          >
            <SolidChip
              token="positive-solid-hover"
              textToken="on-positive-solid-foreground"
              label="Hover"
            />
          </Specimen>

          <Specimen
            token="positive-subtle"
            use="Success alert and badge background."
          >
            <span
              className={s.softChip}
              style={{
                background: "var(--color-positive-subtle)",
                color: "var(--color-positive-foreground)",
              }}
            >
              Positive
            </span>
          </Specimen>

          <Specimen
            token="positive-foreground"
            use="Positive text and icons."
          >
            <Text size="sm" tone="success">
              Positive text
            </Text>
          </Specimen>

          <Specimen
            token="on-positive-solid-foreground"
            use="Text on positive solid fills."
          >
            <SolidChip
              token="positive-solid"
              textToken="on-positive-solid-foreground"
              label="Aa"
            />
          </Specimen>

          <Specimen
            token="positive-border-default"
            use="Positive border on alerts and code blocks."
          >
            <BorderChip token="positive-border-default" label="Positive" />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Warning
        </Heading>
        <div className={s.grid}>
          <Specimen
            token="warning-solid"
            use="Warning fills and warning text."
          >
            <SolidChip
              token="warning-solid"
              textToken="on-warning-solid-foreground"
              label="Warning"
            />
          </Specimen>

          <Specimen
            token="warning-solid-hover"
            use="Hover on warning solid fills."
          >
            <SolidChip
              token="warning-solid-hover"
              textToken="on-warning-solid-foreground"
              label="Hover"
            />
          </Specimen>

          <Specimen
            token="warning-subtle"
            use="Warning alert and badge background."
          >
            <span
              className={s.softChip}
              style={{
                background: "var(--color-warning-subtle)",
                color: "var(--color-warning-foreground)",
              }}
            >
              Warning
            </span>
          </Specimen>

          <Specimen
            token="warning-foreground"
            use="Warning text and icons."
          >
            <Text size="sm" tone="warning">
              Warning text
            </Text>
          </Specimen>

          <Specimen
            token="warning-bright"
            use="Warning icon and title that must read as yellow."
          >
            <Alert tone="warning" title="Warning" />
          </Specimen>

          <Specimen
            token="on-warning-solid-foreground"
            use="Text on warning solid fills."
          >
            <SolidChip
              token="warning-solid"
              textToken="on-warning-solid-foreground"
              label="Aa"
            />
          </Specimen>

          <Specimen
            token="warning-border-default"
            use="Warning alert border."
          >
            <BorderChip token="warning-border-default" label="Warning" />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Info
        </Heading>
        <div className={s.grid}>
          <Specimen
            token="info-solid"
            use="Info icons and strong info fills."
          >
            <Alert tone="info" title="Info" />
          </Specimen>

          <Specimen token="info-solid-hover" use="Hover on info fills.">
            <SolidChip
              token="info-solid-hover"
              textToken="on-info-solid-foreground"
              label="Hover"
            />
          </Specimen>

          <Specimen
            token="info-subtle"
            use="Info alert and badge background."
          >
            <span
              className={s.softChip}
              style={{
                background: "var(--color-info-subtle)",
                color: "var(--color-info-foreground)",
              }}
            >
              Info
            </span>
          </Specimen>

          <Specimen token="info-foreground" use="Info text and icons.">
            <Text size="sm" tone="info">
              Info text
            </Text>
          </Specimen>

          <Specimen
            token="on-info-solid-foreground"
            use="Text on info solid fills."
          >
            <SolidChip
              token="info-solid"
              textToken="on-info-solid-foreground"
              label="Aa"
            />
          </Specimen>

          <Specimen token="info-border-default" use="Info alert border.">
            <BorderChip token="info-border-default" label="Info" />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Danger
        </Heading>
        <div className={s.grid}>
          <Specimen
            token="danger-solid"
            use="Danger buttons and strong error fills."
          >
            <Button size="sm" variant="danger">
              Delete
            </Button>
          </Specimen>

          <Specimen
            token="danger-solid-hover"
            use="Danger button on hover."
          >
            <Button size="sm" variant="danger" data-force="hover">
              Hover
            </Button>
          </Specimen>

          <Specimen
            token="danger-solid-active"
            use="Danger button pressed."
          >
            <SolidChip
              token="danger-solid-active"
              textToken="on-danger-solid-foreground"
              label="Pressed"
            />
          </Specimen>

          <Specimen
            token="danger-subtle"
            use="Danger badges and soft error tint."
          >
            <Badge variant="danger">Danger</Badge>
          </Specimen>

          <Specimen
            token="danger-subtle-hover"
            use="Destructive menu item on hover."
          >
            <span
              className={s.stateChip}
              style={{
                background: "var(--color-danger-subtle-hover)",
                color: "var(--color-danger-foreground)",
              }}
            >
              Delete item
            </span>
          </Specimen>

          <Specimen
            token="danger-foreground"
            use="Error text and icons."
          >
            <Text size="sm" tone="danger">
              Danger text
            </Text>
          </Specimen>

          <Specimen
            token="on-danger-solid-foreground"
            use="Text on danger solid fills."
          >
            <SolidChip
              token="danger-solid"
              textToken="on-danger-solid-foreground"
              label="Aa"
            />
          </Specimen>

          <Specimen
            token="danger-border-default"
            use="Invalid fields and error alert borders."
          >
            <Input
              aria-label="Invalid field"
              aria-invalid="true"
              defaultValue="Invalid"
              size="sm"
            />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Border
        </Heading>
        <div className={s.grid}>
          <Specimen
            token="border-default"
            use="Cards, inputs and dividers you can see."
          >
            <Card size="sm" variant="outline" className={s.fullWidth}>
              <CardContent>Card border</CardContent>
            </Card>
          </Specimen>

          <Specimen
            token="border-strong"
            use="Emphasized edges of form controls and keyboard keys."
          >
            <Kbd>⌘ K</Kbd>
          </Specimen>

          <Specimen
            token="border-emphasis"
            use="Outline buttons, outline toggles and stronger edges."
          >
            <Button size="sm" variant="outline">
              Outline
            </Button>
          </Specimen>

          <Specimen
            token="border-disabled"
            use="Borders of disabled controls."
          >
            <Input
              aria-label="Disabled field"
              disabled
              placeholder="Disabled"
              size="sm"
            />
          </Specimen>

          <Specimen
            token="tab-indicator-border"
            use="Sliding indicator in the default tabs."
          >
            <Tabs aria-label="Tab indicator" items={tabsForIndicator} />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Disabled
        </Heading>
        <div className={s.grid}>
          <Specimen
            token="disabled"
            use="Background of disabled controls."
          >
            <Button size="sm" disabled>
              Disabled
            </Button>
          </Specimen>

          <Specimen
            token="disabled-foreground"
            use="Text and icons of disabled controls."
          >
            <span className={s.disabledText}>Disabled label</span>
          </Specimen>

          <Specimen
            token="border-disabled"
            use="Border of a disabled field."
          >
            <Input
              aria-label="Disabled outline"
              disabled
              placeholder="No border to edit"
              size="sm"
            />
          </Specimen>
        </div>
      </section>

      <section className={s.group}>
        <Heading as="h2" size={6}>
          Syntax
        </Heading>
        <p className={s.groupNote}>
          CodeBlock maps every token below to a highlighted token. It is one
          component using the whole syntax set.
        </p>
        <div className={s.codeWrap}>
          <CodeBlock language="tsx" label="Syntax colors" code={syntaxSample} />
        </div>
        <ul className={s.tokenList}>
          {[
            "text",
            "keyword",
            "string",
            "number",
            "function",
            "comment",
            "punctuation",
            "danger",
            "diff-added-bg",
            "diff-removed-bg",
          ].map((token) => (
            <li key={token}>
              <span
                className={s.probe}
                data-color-swatch={`--syntax-${token}`}
                style={{ background: `var(--syntax-${token})` }}
              />
              <code>--syntax-{token}</code>
              <code
                className={s.value}
                data-color-value={`--syntax-${token}`}
              >
                —
              </code>
            </li>
          ))}
        </ul>
      </section>
    </DocPage>
  );
}
