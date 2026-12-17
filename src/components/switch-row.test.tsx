import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SwitchRow } from "./switch-row";

describe("SwitchRow", () => {
  it("names the switch by the row's label", () => {
    render(<SwitchRow label="Formatierung" checked={false} onCheckedChange={() => {}} />);
    expect(screen.getByRole("switch", { name: "Formatierung" })).not.toBeChecked();
  });

  it("toggles from the switch and from a click on the label", async () => {
    const onCheckedChange = vi.fn();
    render(<SwitchRow label="Formatierung" checked={false} onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("switch"));
    await userEvent.click(screen.getByText("Formatierung"));
    expect(onCheckedChange).toHaveBeenNthCalledWith(1, true);
    expect(onCheckedChange).toHaveBeenNthCalledWith(2, true);
  });

  it("reports the checked state", () => {
    render(<SwitchRow label="Live" checked onCheckedChange={() => {}} />);
    expect(screen.getByRole("switch")).toBeChecked();
  });

  it("hides the icon from screenreaders and keeps it out of the name", () => {
    render(
      <SwitchRow label="Live" icon={<svg data-testid="icon" />} checked={false} onCheckedChange={() => {}} />,
    );
    expect(screen.getByTestId("icon").closest("[aria-hidden=true]")).not.toBeNull();
    expect(screen.getByRole("switch", { name: "Live" })).toBeInTheDocument();
  });

  it("does not toggle while disabled and greys the label with the switch", async () => {
    const onCheckedChange = vi.fn();
    render(<SwitchRow label="Live" disabled checked={false} onCheckedChange={onCheckedChange} />);
    expect(screen.getByRole("switch")).toBeDisabled();
    await userEvent.click(screen.getByText("Live"));
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(screen.getByText("Live").closest("label")).toHaveClass("peer-disabled:opacity-60");
  });

  it("is laid out reversed, the switch at the end", () => {
    const { container } = render(<SwitchRow label="Live" checked={false} onCheckedChange={() => {}} />);
    expect(container.firstElementChild).toHaveClass("flex-row-reverse", "min-h-10");
  });

  // Oracle: the developer (17.12.2026) — a settings card's switch labels at 14px in the text colour.
  it("sets size md's label at 14px, normal weight, in the text colour", () => {
    render(<SwitchRow size="md" label="Sprechernamen" checked onCheckedChange={() => {}} />);
    const label = screen.getByText("Sprechernamen").closest("label");
    expect(label).toHaveClass("text-sm", "font-normal", "text-on-surface");
    expect(label).not.toHaveClass("text-on-surface-variant", "text-label-sm");
  });

  it("gives the label a line box taller than its font, so the dots of Ü are not clipped", () => {
    render(<SwitchRow label="Live-Übersetzung" checked={false} onCheckedChange={() => {}} />);
    expect(screen.getByText("Live-Übersetzung")).toHaveClass("truncate", "leading-4");
  });
});
