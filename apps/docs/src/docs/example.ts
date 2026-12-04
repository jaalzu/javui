import type { ReactNode } from "react";

export type StageHeight = "sm" | "md" | "lg";
export type ExampleAlign = "center" | "start";

/** A case shown under "Examples": its title, optional note, live preview and code. */
export type Example = {
  title: string;
  description?: string;
  node: ReactNode;
  code: string;
  stageHeight?: StageHeight;
  align?: ExampleAlign;
  maxWidth?: number | string;
};

/**
 * The hero showcase of a component page: the one preview shown right under the title and subtitle.
 * It lives in the component's own `*.examples.tsx`, next to its cases.
 */
export type Hero = {
  /** Live showcase. Pick whatever shows the component at its best. */
  node: ReactNode;
  /** Code that matches the showcase (used by "View code"). */
  code: string;
  /** Optional fixed stage height. */
  stageHeight?: StageHeight;
  /** Use a scrollable stage, for components that need more room (Accordion, Menu, ...). */
  fixed?: boolean;
  /** Override vertical alignment of the preview stage. */
  align?: ExampleAlign;
  /** Optional max-width for the preview content (e.g. 320 or "20rem"). */
  maxWidth?: number | string;
};

export const ex = (
  title: string,
  code: string,
  node: ReactNode,
  description?: string,
  stageHeight?: StageHeight,
  align?: ExampleAlign,
  maxWidth?: number | string,
): Example => ({ title, description, code, node, stageHeight, align, maxWidth });

/** Builds the hero of a component page from the code and the showcase it renders. */
export const defineHero = (
  code: string,
  node: ReactNode,
  options: {
    stageHeight?: StageHeight;
    fixed?: boolean;
    align?: ExampleAlign;
    maxWidth?: number | string;
  } = {},
): Hero => ({ code, node, ...options });
