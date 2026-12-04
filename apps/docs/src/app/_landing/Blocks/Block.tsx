"use client";

import type { CSSProperties, ReactNode } from "react";
import { Card, Heading, Stack, Text } from "@sireui/ui";
import styles from "./Blocks.module.css";

const cardPadding = {
  "--block-pad": "calc(var(--space-4) + var(--space-1) / 2)",
  paddingInline: "var(--block-pad)",
  paddingBlock: "var(--block-pad)",
} as CSSProperties;

/** Shared shell for every block: a surface card with a title, optional description and action. */
export function Block({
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
