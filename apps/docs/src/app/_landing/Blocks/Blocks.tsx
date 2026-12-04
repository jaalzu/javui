"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  RadioGroup,
  Heading,
  Input,
  Radio,
  Menu,
  Modal,
  ModalClose,
  ModalContent,
  ModalTrigger,
  Link,
  Select,
  Stack,
  Switch,
  Textarea,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableRow,
  Text,
  VisuallyHidden,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@sireui/ui";
import {
  ChartBarIcon,
  CheckIcon,
  ClockIcon,
  CalendarIcon,
  BackspaceIcon,
  BoundingBoxIcon,
  DotsThreeCircleIcon,
  CodeIcon,
  DatabaseIcon,
  FileTextIcon,
  FireIcon,
  GearIcon,
  InfoIcon,
  MinusIcon,
  MagnifyingGlassIcon,
  NetworkIcon,
  PulseIcon,
  SlackLogoIcon,
  SparkleIcon,
  XIcon,
} from "@/icons";
import { Mark } from "@/app/_shell/Logo/Logo";
import cursorLight from "../imgs/cursor_light.svg";
import cursorDark from "../imgs/cursor_dark.svg";
import codexLight from "../imgs/codex_light.svg";
import codexDark from "../imgs/codex_dark.svg";
import claudeCode from "../imgs/claude-code.svg";
import opencodeLight from "../imgs/opencode.svg";
import opencodeDark from "../imgs/opencode-dark.svg";
import spaceImage from "../imgs/space.jpg";
import styles from "./Blocks.module.css";

const cardPadding = {
  "--block-pad": "calc(var(--space-4) + var(--space-1) / 2)",
  paddingInline: "var(--block-pad)",
  paddingBlock: "var(--block-pad)",
} as CSSProperties;

/** Shared shell for every block: a surface card with a title, optional description and action. */
function Block({
  id,
  title,
  description,
  action,
  titleClassName,
  descriptionClassName,
  beforeHeader,
  hideHeader = false,
  className,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  action?: ReactNode;
  titleClassName?: string;
  descriptionClassName?: string;
  beforeHeader?: ReactNode;
  hideHeader?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Card
      as="section"
      variant="surface"
      className={`${styles.block} ${className ?? ""}`}
      style={cardPadding}
      aria-labelledby={id}
    >
      <Stack gap="4">
        {beforeHeader}
        {!hideHeader && (
          <div className={styles.blockHead}>
            <Stack gap="1">
              <Heading as="h3" size={6} id={id} className={titleClassName}>
                {title}
              </Heading>
              {description && (
                <Text
                  variant="caption"
                  size="lg"
                  tone="muted"
                  className={descriptionClassName}
                >
                  {description}
                </Text>
              )}
            </Stack>
            {action}
          </div>
        )}
        {children}
      </Stack>
    </Card>
  );
}

/* ---------- Controls ---------- */

function Controls() {
  return (
    <Block
      id="blk-controls"
      title="Controls"
      description={undefined}
      action={
        <div className={styles.windowControls}>
          <Button
            size="sm"
            variant="ghost"
            aria-label="Minimize"
            startIcon={<MinusIcon />}
          />
          <Button
            size="sm"
            variant="ghost"
            aria-label="Close"
            startIcon={<XIcon />}
          />
        </div>
      }
    >
      <Stack gap="4">
        <Breadcrumb
          items={[
            { label: "Components", href: "/docs" },
            { label: "Navigation", href: "/docs/components/navigation" },
            { label: "Breadcrumb", href: "/docs/components/Breadcrumb" },
            { label: "Controls" },
          ]}
          maxItems={3}
          separator="/"
          className={styles.controlBreadcrumb}
        />
        <div className={styles.buttonRow}>
          <Button size="sm">Primary</Button>
          <Button size="sm" variant="secondary">
            Secondary
          </Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
        </div>
        <div className={styles.controlExamples}>
          <Input
            aria-label="Search"
            placeholder="Search files"
            endIcon={<MagnifyingGlassIcon className={styles.searchIcon} />}
          />
          <Textarea
            aria-label="Comment"
            placeholder="Add a comment"
            rows={2}
            resize="none"
          />
          <div className={styles.controlBottomRow}>
            <Checkbox
              aria-label="Email updates"
              defaultChecked
              size="sm"
              className={styles.controlCheckbox}
            />
            <Switch aria-label="Notifications" defaultChecked size="sm" />
            <RadioGroup
              className={styles.controlRadio}
              legend={<VisuallyHidden>Choose a plan</VisuallyHidden>}
              defaultValue="starter"
              orientation="horizontal"
            >
              <Radio value="starter" label="" aria-label="Starter" />
              <Radio value="business" label="" aria-label="Business" />
            </RadioGroup>
          </div>
          <div className={styles.controlActionRow}>
            <Modal>
              <ModalTrigger size="sm" variant="secondary">
                Open modal
              </ModalTrigger>
              <ModalContent
                title="Control details"
                closeLabel="Close control details"
                actions={<ModalClose variant="primary">Done</ModalClose>}
              >
                <Text variant="body" size="sm">
                  Review the current control settings before continuing.
                </Text>
              </ModalContent>
            </Modal>
            <Select
              size="sm"
              className={styles.controlSelect}
              aria-label="Control mode"
              placeholder="Mode"
              items={[
                { value: "standard", label: "Standard" },
                { value: "advanced", label: "Advanced" },
              ]}
            />
          </div>
        </div>
      </Stack>
    </Block>
  );
}

const repoFiles = [
  [".bun-install", "deleting all icon dependencies", "14 hours ago"],
  [".bun-tmp", "fixing small icon bug prop", "14 hours ago"],
  [".changeset", "A", "2 weeks ago"],
  [".github/workflows", "ci: build library before typecheck", "2 weeks ago"],
  [".vscode", "icons and button all set", "last month"],
  ["apps/docs", "fixing small icon bug prop", "14 hours ago"],
] as const;

const repoMeta = {
  message: "Merge pull request #27 from javalzu/pre-release",
  hash: "2f3f3d",
  time: "10 hours ago",
  commits: "121 commits",
};

function Repository() {
  return (
    <Block
      id="blk-repository"
      title="Repository"
      hideHeader
      className={styles.repositoryBlock}
    >
      <div className={styles.repoShell}>
        <Collapsible>
          <div className={styles.repoHeader}>
            <div className={styles.repoIdentity}>
              <Avatar name="javalzu" src={spaceImage.src} size="sm" />
              <div className={styles.repoTitle}>
                <div className={styles.repoNameRow}>
                  <Text weight="medium">javalzu</Text>
                  <span className={styles.repoHeaderMerge}>
                    <CheckIcon className={styles.repoCheckIcon} />
                    <Text
                      variant="caption"
                      size="lg"
                      tone="muted"
                      truncate
                      className={styles.repoMessage}
                    >
                      {repoMeta.message}
                    </Text>
                  </span>
                  <Text variant="caption" size="lg" tone="muted">
                    {repoMeta.time}
                  </Text>
                </div>
              </div>
            </div>
            <div className={styles.repoActions}>
              <Text variant="caption" size="lg" tone="subtle">
                {repoMeta.hash}
              </Text>
              <span
                className={`${styles.repoCommit} ${styles.repoCommitCount}`}
              >
                <ClockIcon />
                <Text variant="caption" size="lg">
                  {repoMeta.commits}
                </Text>
              </span>
            </div>
            <CollapsibleTrigger
              render={
                <Button
                  variant="ghost"
                  size="md"
                  aria-label="Show repository details"
                  startIcon={<DotsThreeCircleIcon />}
                  className={styles.repoDetailsTrigger}
                />
              }
            />
          </div>
          <CollapsibleContent className={styles.repoDetailsPanel}>
            <div className={styles.repoDetailsBody}>
              <span className={styles.repoMerge}>
                <CheckIcon className={styles.repoCheckIcon} />
                <Text variant="caption" size="lg" tone="muted">
                  {repoMeta.message}
                </Text>
              </span>
              <div className={styles.repoDetailsMeta}>
                <span className={styles.repoCommit}>
                  <Text variant="caption" size="lg" tone="subtle">
                    {repoMeta.hash}
                  </Text>
                  <span className={styles.repoCommitDot} aria-hidden="true">
                    ·
                  </span>
                  <Text variant="caption" size="lg" tone="subtle">
                    {repoMeta.time}
                  </Text>
                </span>
                <span className={styles.repoCommit}>
                  <ClockIcon />
                  <Text variant="caption" size="lg">
                    {repoMeta.commits}
                  </Text>
                </span>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
        <Table aria-label="Repository files" className={styles.repoTable}>
          <TableCaption hidden>
            Repository files and recent commits
          </TableCaption>
          <TableBody>
            {repoFiles.map(([name, message, time]) => (
              <TableRow key={name}>
                <TableCell>
                  <span className={styles.repoFile}>
                    <FileTextIcon size="sm" />
                    <span className={styles.repoFileName}>{name}</span>
                  </span>
                </TableCell>
                <TableCell>
                  <Text variant="caption" size="lg" tone="subtle" truncate>
                    {name === ".changeset" ? "initial setup" : message}
                  </Text>
                </TableCell>
                <TableCell align="end">
                  <Text variant="caption" size="lg" tone="subtle" truncate>
                    {time}
                  </Text>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Block>
  );
}

/* ---------- Finance ---------- */

const goals = [
  { name: "Retirement", target: "$420,000", pct: 65, got: "$273,000" },
  { name: "Real Estate", target: "$85,000", pct: 32, got: "$27,200" },
];

function SavingsTargets() {
  return (
    <Block
      id="blk-targets"
      title="Savings Targets"
      description="Active savings milestones for 2026."
      titleClassName={styles.targetsTitle}
      descriptionClassName={styles.targetsDescription}
    >
      <Stack gap="3">
        {goals.map((g) => (
          <div key={g.name} className={`${styles.goal} ${styles.highlight}`}>
            <Text className={`${styles.caption}`} as="span" tone="muted">
              {g.name}
            </Text>
            <span className={styles.goalTotal}>{g.target}</span>
            <div className={styles.goalTrack} aria-hidden="true">
              <span
                className={styles.goalFill}
                style={{ width: `${g.pct}%` }}
              />
            </div>
            <div className={styles.goalHead}>
              <Text variant="caption" size="lg" tone="muted">
                {g.pct}% achieved
              </Text>
              <span className={styles.amount}>{g.got}</span>
            </div>
          </div>
        ))}
        <Alert tone="warning" title="Off track">
          You have not met your targets for this year.
        </Alert>
      </Stack>
    </Block>
  );
}

const history: [string, number, string][] = [
  ["Jan", 72, "$1,440"],
  ["Feb", 48, "$960"],
  ["Mar", 90, "$1,800"],
  ["Apr", 68, "$1,360"],
];

function Contributions() {
  const summary = `Contributions: ${history.map(([m, , v]) => `${m} ${v}`).join(", ")}. May scheduled.`;
  return (
    <Block
      id="blk-history"
      title="Contribution History"
      description="Last 6 months"
    >
      <div className={styles.bars} role="img" aria-label={summary}>
        {history.map(([m, v, label]) => (
          <div key={m} className={styles.barCol} aria-hidden="true">
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{ "--h": `${v}%` } as CSSProperties}
              />
            </div>
            <span className={styles.barLabel}>{m}</span>
          </div>
        ))}
        <div className={styles.barCol} aria-hidden="true">
          <div className={styles.barTrack}>
            <div
              className={`${styles.barFill} ${styles.barUpcoming}`}
              style={{ "--h": "75%" } as CSSProperties}
            />
          </div>
          <span className={styles.barLabel}>May</span>
        </div>
      </div>
      <div className={styles.blockHead}>
        <Text tone="muted">Upcoming · May 2024</Text>
        <Badge className={styles.scheduledBadge}>Scheduled</Badge>
      </div>
    </Block>
  );
}

function Claimable() {
  return (
    <Block
      id="blk-claim"
      title="Claimable Balance"
      titleClassName={styles.claimTitle}
      className={styles.claimableBlock}
      action={
        <Badge
          variant="outline"
          startIcon={<span className={styles.badgeDot} aria-hidden="true" />}
        >
          Pending Setup
        </Badge>
      }
    >
      <span className={`${styles.bigNumber} ${styles.bigNumberHero}`}>
        $1,211.29
      </span>
      <dl className={`${styles.ledger} ${styles.highlight}`}>
        <div className={styles.ledgerRow}>
          <dt>Net Royalties</dt>
          <dd>$1,248.75</dd>
        </div>
        <div className={styles.ledgerRow}>
          <dt>Processing Fee</dt>
          <dd className={styles.negative}>-$37.46</dd>
        </div>
        <div className={styles.ledgerRow}>
          <dt>Taxes</dt>
          <dd className={styles.negative}>-$6</dd>
        </div>
        <hr className={styles.ledgerDivider} />
        <div className={`${styles.ledgerRow} ${styles.ledgerTotal}`}>
          <dt>Total</dt>
          <dd>$1,205.29 USD</dd>
        </div>
      </dl>
      <Text variant="caption" size="lg" tone="subtle">
        Balances over $10.00 are paid monthly once your bank is connected.
        Payments are reviewed at the start of each month and deposited
        automatically after approval.
      </Text>
    </Block>
  );
}

const holdings: [string, string, number[]][] = [
  ["Vanguard", "450 Shares", [35, 52, 44, 68]],
  ["S&P 500 VOO", "112 Shares", [48, 42, 62, 55]],
  ["Apple AAPL", "85 Shares", [24, 38, 31, 48]],
  ["Realty Income", "320 Shares", [58, 48, 65, 62]],
  ["Tesla TSLA", "64 Shares", [42, 58, 46, 74]],
];

function Dividends() {
  return (
    <Block
      id="blk-div"
      title="Q2 Dividend Income"
      description="Quarterly payouts across your holdings."
    >
      <ul className={styles.holdings}>
        {holdings.map(([name, shares, points]) => (
          <li key={name} className={styles.holding}>
            <Avatar name={name} size="sm" />
            <span className={styles.holdingText}>
              <span className={styles.personName}>{name}</span>
              <Text variant="caption" size="lg" tone="muted">
                {shares}
              </Text>
            </span>
            <span
              className={styles.miniChart}
              aria-label={`${name} dividend trend`}
            >
              {points.map((point, index) => (
                <span
                  key={`${name}-${index}`}
                  style={{ height: `${point}%` }}
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Block>
  );
}

const limits = [
  {
    label: "Session limit",
    pct: 1,
    reset: "Reset in 4hr 21min",
    tone: "session",
  },
  { label: "Weekly", pct: 86, reset: "Reset Wed 12:00am", tone: "weekly" },
] as const;

function Usage() {
  const models: { name: string; pct: string; icon: ReactNode }[] = [
    {
      name: "Cursor",
      pct: "23%",
      icon: (
        <span className={styles.modelLogo}>
          <img src={cursorLight.src} alt="" />
          <img src={cursorDark.src} alt="" />
        </span>
      ),
    },
    {
      name: "Claude Code",
      pct: "18%",
      icon: (
        <img className={styles.modelLogoSingle} src={claudeCode.src} alt="" />
      ),
    },
    {
      name: "Codex",
      pct: "31%",
      icon: (
        <span className={styles.modelLogo}>
          <img src={codexLight.src} alt="" />
          <img src={codexDark.src} alt="" />
        </span>
      ),
    },
    {
      name: "OpenCode",
      pct: "12%",
      icon: (
        <span className={styles.modelLogo}>
          <img src={opencodeLight.src} alt="" />
          <img src={opencodeDark.src} alt="" />
        </span>
      ),
    },
  ];
  return (
    <Block
      id="blk-usage"
      title="Usage"
      titleClassName={styles.usageTitle}
      action={
        <div className={styles.usageActions}>
          <Button
            variant="ghost"
            size="md"
            aria-label="View usage chart"
            startIcon={<ChartBarIcon />}
          />
          <Button
            variant="ghost"
            size="md"
            aria-label="Usage settings"
            startIcon={<GearIcon />}
          />
        </div>
      }
    >
      <div className={styles.limits}>
        {limits.map((limit) => (
          <div key={limit.label} className={styles.limit}>
            <div className={styles.limitHead}>
              <Text variant="body" size="sm" weight="medium">
                {limit.label}
              </Text>
              <Text variant="caption" size="lg" tone="muted">
                {limit.pct}% used
              </Text>
            </div>
            <div
              className={styles.limitTrack}
              role="progressbar"
              aria-label={limit.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={limit.pct}
            >
              <span
                className={`${styles.limitFill} ${styles[`limitFill-${limit.tone}`]}`}
                style={{ "--value": `${limit.pct}%` } as CSSProperties}
              />
            </div>
            <Text variant="caption" size="lg" tone="subtle">
              {limit.reset}
            </Text>
          </div>
        ))}
      </div>
      <div className={styles.models} aria-label="Model usage">
        <Text
          variant="body"
          size="sm"
          tone="muted"
          className={styles.modelsTitle}
        >
          AI coding tools usage
        </Text>
        {models.map(({ name, pct, icon }) => (
          <div className={styles.model} key={name}>
            <span className={styles.modelIcon}>{icon}</span>
            <Text variant="caption" size="lg" tone="muted">
              {name}
            </Text>
            <Text variant="caption" size="lg" weight="medium">
              {pct.replace("%", "")}
              <Text as="span" variant="caption" size="lg" tone="subtle">
                %
              </Text>
            </Text>
          </div>
        ))}
      </div>
    </Block>
  );
}

/* ---------- Account and team ---------- */

function SignIn() {
  return (
    <Block
      id="blk-signin"
      title="Log in to SireUI"
      titleClassName={styles.signInTitle}
      beforeHeader={<Mark className={styles.signInLogo} />}
    >
      <div className={styles.signInForm}>
        <Stack gap="3">
          <Button
            size="lg"
            pill
            variant="accent"
            className={styles.signInButton}
          >
            Continue with Google
          </Button>
          <Button
            size="lg"
            pill
            variant="secondary"
            className={styles.signInButton}
          >
            Continue with email
          </Button>
          <Button
            size="lg"
            pill
            variant="secondary"
            className={styles.signInButton}
          >
            Log in with passkey
          </Button>
        </Stack>
        <Text
          variant="caption"
          size="lg"
          tone="muted"
          className={styles.signInSignup}
        >
          Don&apos;t have an account?
          <br />
          <Link href="/docs">Sign up</Link>
        </Text>
      </div>
    </Block>
  );
}

function Plan() {
  return (
    <Block
      id="blk-plan"
      title="Pro"
      action={
        <Badge variant="inverted" startIcon={<FireIcon />}>
          Popular
        </Badge>
      }
    >
      <p className={`${styles.price} ${styles.highlight}`}>
        <span className={styles.priceNumber}>$12</span>{" "}
        <span className={styles.priceUnit}>per month</span>
      </p>
      <Text tone="muted">Everything to ship with a small team.</Text>
      <ul className={styles.features}>
        <li>
          <span className={styles.featureIcon}>
            <CheckIcon size="xs" />
          </span>
          Unlimited projects
        </li>
        <li>
          <span className={styles.featureIcon}>
            <CheckIcon size="xs" />
          </span>
          Ten team members
        </li>
        <li>
          <span className={styles.featureIcon}>
            <CheckIcon size="xs" />
          </span>
          Priority support
        </li>
      </ul>
      <Button href="/docs/installation">Choose Pro</Button>
    </Block>
  );
}

/** Complete, composed examples built only from library components. They are real and interactive. */
export function Blocks() {
  return (
    <div className={styles.blocks}>
      <div className={styles.col}>
        <Controls />
      </div>
      <div className={styles.col}>
        <Contributions />
      </div>
      <div className={styles.col}>
        <Claimable />
      </div>
      <div className={styles.col}>
        <Usage />
      </div>
      <div className={`${styles.lowerRow} ${styles.authRow}`}>
        <SignIn />
        <Plan />
        <Repository />
      </div>
      <div className={`${styles.lowerRow} ${styles.dataRow}`}>
        <SavingsTargets />
        <Dividends />
        <AutomationCards />
      </div>
    </div>
  );
}

function AutomationCards() {
  const cards = [
    {
      icon: <BackspaceIcon />,
      title: "Raise issue priority",
      description:
        "Raises priority when duplicate reports reach a chosen threshold.",
      frequency: "Daily",
      frequencyIcon: <CalendarIcon />,
      action: "Raise priority",
    },
    {
      icon: <PulseIcon />,
      title: "SLA escalation",
      description:
        "Warns before deadlines, repeats reminders, and escalates breaches.",
      frequency: "Hourly",
      frequencyIcon: <ClockIcon />,
      action: "Post SLA alerts",
    },
    {
      icon: <BoundingBoxIcon />,
      title: "Sequential approvals",
      description:
        "Routes requests through approvers in order, waiting for explicit approval.",
      frequency: "Hourly",
      frequencyIcon: <ClockIcon />,
      action: "Route to next approver",
    },
    {
      icon: <DatabaseIcon />,
      title: "Suggest cleanup",
      description:
        "Reviews usage and suggests labels or actions to archive or delete.",
      frequency: "Weekly",
      frequencyIcon: <CalendarIcon />,
      action: "Suggest cleanup",
    },
    {
      icon: <NetworkIcon />,
      title: "Summarize updates",
      description:
        "Creates a concise summary when a project receives new activity.",
      frequency: "Daily",
      frequencyIcon: <CalendarIcon />,
      action: "Share summary",
    },
    {
      icon: <SlackLogoIcon />,
      title: "Flag blockers",
      description:
        "Highlights unresolved blockers before they affect the next milestone.",
      frequency: "Hourly",
      frequencyIcon: <ClockIcon />,
      action: "Notify the team",
    },
  ];

  return (
    <div className={styles.automationGrid} aria-label="Automation suggestions">
      {cards.map((card) => (
        <button
          type="button"
          className={styles.automationCard}
          key={card.title}
        >
          <span className={styles.automationIcon}>
            {card.icon}
            {card.title === "Sequential approvals" ? (
              <Badge size="sm" className={styles.automationBadge}>
                Beta
              </Badge>
            ) : null}
          </span>
          <span className={styles.automationTitle}>{card.title}</span>
          <span className={styles.automationDescription}>
            {card.description}
          </span>
          <span className={styles.automationMeta}>
            <span>
              {card.frequencyIcon}
              {card.frequency}
            </span>
            <span aria-hidden="true">→</span>
            <span>{card.action}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
