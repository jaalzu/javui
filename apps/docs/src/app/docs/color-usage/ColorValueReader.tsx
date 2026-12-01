"use client";

import { useEffect } from "react";

/** Turns any computed CSS color into a hex value, including `color-mix()` results. */
function toHex(ctx: CanvasRenderingContext2D, color: string): string {
  if (!color || color === "transparent" || color === "rgba(0, 0, 0, 0)") {
    return "transparent";
  }

  // A sentinel tells us if the browser could not parse the color.
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "#ff00ff";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);

  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;

  if (r === 255 && g === 0 && b === 255 && a === 255) return color;
  if (a === 0) return "transparent";

  const hex = `#${[r, g, b]
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;

  return a === 255 ? hex : `${hex}${a.toString(16).padStart(2, "0")}`;
}

/**
 * Reads the resolved value of every `[data-color-swatch]` element and writes it into the
 * matching `[data-color-value]`. Runs again when the theme changes.
 */
export function ColorValueReader() {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const swatches =
        document.querySelectorAll<HTMLElement>("[data-color-swatch]");

      swatches.forEach((swatch) => {
        const token = swatch.dataset.colorSwatch;
        if (!token) return;

        const target = document.querySelector<HTMLElement>(
          `[data-color-value="${token}"]`,
        );
        if (!target) return;

        target.textContent = toHex(
          ctx,
          getComputedStyle(swatch).backgroundColor,
        );
      });
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();

    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class", "style"],
    });

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", schedule);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
