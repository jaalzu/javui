import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { axe } from "vitest-axe";
import { Combobox } from ".";

const items = [{ value: "ada", label: "Ada Lovelace" }];

describe("Combobox", () => {
  test("renders a combobox", () => {
    render(<Combobox items={items} aria-label="Assignee" />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  test("has no accessibility violations", async () => {
    const { container } = render(<Combobox items={items} aria-label="Assignee" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
