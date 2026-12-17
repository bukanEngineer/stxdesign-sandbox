import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("fires onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Continue</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Continue
      </Button>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("applies the variant and size classes", () => {
    render(
      <Button variant="secondary" size="sm">
        Cancel
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Cancel" });
    expect(button).toHaveClass("btn--secondary", "btn--sm");
  });

  it("applies the medium size class", () => {
    render(<Button size="md">Export</Button>);
    expect(screen.getByRole("button", { name: "Export" })).toHaveClass("btn--md");
  });

  it("forwards ref to the button element", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Go</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("exposes data-disabled when disabled", () => {
    render(<Button disabled>Off</Button>);
    expect(screen.getByRole("button", { name: "Off" })).toHaveAttribute("data-disabled");
  });

  it("renders the destructive variant", () => {
    render(<Button variant="destructive">Delete</Button>);
    expect(screen.getByRole("button", { name: "Delete" })).toHaveClass("btn--destructive");
  });

  it("renders start and end icons around the label", () => {
    render(
      <Button startIcon="add" endIcon="arrow_forward">
        Add
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Add" });
    expect(btn.firstElementChild).toHaveAttribute("data-icon", "add");
    expect(btn.lastElementChild).toHaveAttribute("data-icon", "arrow_forward");
  });

  it("adds the full-width class only with fullWidth", () => {
    const { rerender } = render(<Button>Continue</Button>);
    expect(screen.getByRole("button")).not.toHaveClass("btn--full-width");
    rerender(<Button fullWidth>Continue</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn--full-width");
  });
});
