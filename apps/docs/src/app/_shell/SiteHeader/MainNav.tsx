"use client";

import { useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@sireui/ui";
import styles from "./SiteHeader.module.css";

type NavLink = { href: string; label: string };

export function MainNav({ links }: { links: NavLink[] }) {
  const list = useRef<HTMLUListElement>(null);
  const pathname = usePathname();

  const place = useCallback((li: Element | null | undefined) => {
    const el = list.current;
    const target = li as HTMLElement | null | undefined;
    if (!el) return;
    if (!target) {
      el.removeAttribute("data-glow");
      return;
    }
    // Primera aparición: se posiciona sin deslizarse desde el borde izquierdo.
    const first = !el.hasAttribute("data-glow");
    if (first) el.setAttribute("data-instant", "");
    el.style.setProperty("--glow-x", `${target.offsetLeft}px`);
    el.style.setProperty("--glow-w", `${target.offsetWidth}px`);
    if (first) {
      void el.offsetWidth; // fuerza reflow
      el.removeAttribute("data-instant");
    }
    el.setAttribute("data-glow", "");
  }, []);

  const clear = useCallback(() => {
    place(null);
  }, [place]);

  const onOver = (e: React.SyntheticEvent) =>
    place((e.target as HTMLElement).closest("li"));

  return (
    <nav aria-label="Main" className={styles.mainNav}>
      <ul
        ref={list}
        className={styles.navList}
        onPointerOver={onOver}
        onFocus={onOver}
        onPointerLeave={clear}
        onBlur={clear}
      >
        {links.map((l) => (
          <li key={l.href}>
            <Button
              href={l.href}
              variant="ghost"
              size="md"
              className={styles.navLink}
              aria-current={l.href === pathname ? "page" : undefined}
            >
              {l.label}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
