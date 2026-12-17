import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ChevronDown, Download, FlaskConical, ListFilter, Mic, Square, Trash2 } from "lucide-react";
import { expect, fn } from "storybook/test";
import { Button } from "./button";
import { resolvedColor } from "../test/fixtures/combobox-panel";
import { Input } from "./input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

const meta = {
  title: "Components/Actions/Button",
  component: Button,
  args: { children: "Speichern" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "outline",
        "ghost",
        "destructive",
        "destructive-outline",
        "primary-outline",
        "ghost-destructive",
        "success-outline",
        "ghost-primary",
        "dashed",
        "chip",
        "tinted",
        "tinted-ai",
        "tinted-ai-dashed",
        "bare",
        "link",
      ],
    },
    size: {
      control: "select",
      options: ["default", "sm", "xs", "md", "lg", "field", "control", "icon", "icon-sm"],
    },
    asChild: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Playground: switch variant/size with the controls below. */
export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="destructive-outline">Destructive Outline</Button>
      <Button variant="primary-outline">Primary Outline</Button>
      <Button variant="ghost-destructive">Ghost Destructive</Button>
      <Button variant="success-outline">Success Outline</Button>
      <Button variant="ghost-primary">Ghost Primary</Button>
      <Button variant="dashed">Dashed</Button>
      <Button variant="chip">Chip</Button>
      <Button variant="tinted">Tinted</Button>
      <Button variant="tinted-ai">Tinted AI</Button>
      <Button variant="tinted-ai-dashed">Tinted AI dashed</Button>
      <Button variant="bare">Bare</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

const ActiveTriggerExample = () => {
  const [pressed, setPressed] = useState(true);
  return (
    <div className="flex items-center gap-3">
      <Button
        variant="outline"
        size="sm"
        aria-pressed={pressed}
        onClick={() => setPressed(!pressed)}
      >
        <ListFilter aria-hidden />
        Filter
      </Button>
      <Button variant="ghost" size="sm" aria-pressed={pressed} onClick={() => setPressed(!pressed)}>
        Nur offene
      </Button>
    </div>
  );
};

/**
 * Toggle/active trigger: `outline` and `ghost` style themselves as soon as the
 * call site sets `aria-pressed` (filter toggles) or a Radix trigger carries
 * `data-state="open"` (dropdown open). The ARIA attribute is the API — no
 * extra prop.
 */
export const ActiveTrigger: Story = {
  render: () => <ActiveTriggerExample />,
};

/**
 * Semantic outline toggles: activate (`primary-outline`) / deactivate
 * (`destructive-outline`) — plus `ghost-destructive` for destructive icon
 * actions in rows (e.g. deleting a template).
 */
export const SemanticOutlines: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Button variant="primary-outline" size="sm">
        Aktivieren
      </Button>
      <Button variant="destructive-outline" size="sm">
        Deaktivieren
      </Button>
      <Button variant="ghost-destructive" size="icon" aria-label="Vorlage löschen">
        <Trash2 aria-hidden className="h-4 w-4" />
      </Button>
    </div>
  ),
};

/**
 * Delete and remove are always destructive — never `ghost` or `outline` with
 * a trash can. Which variant goes where:
 *
 * - `ghost-destructive` in dialog footers, toolbars and rows, also as an
 *   icon next to outlined controls (red text, the error container on hover),
 * - `destructive-outline` for a secondary danger next to other actions,
 * - `destructive` for the confirmation step ("Wirklich löschen?").
 */
export const DeleteActions: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="ghost-destructive">
        <Trash2 aria-hidden className="h-4 w-4" />
        Löschen
      </Button>
      <Button variant="ghost-destructive" size="icon" aria-label="Quelle entfernen">
        <Trash2 aria-hidden className="h-4 w-4" />
      </Button>
      <Button variant="destructive-outline">Zugriff widerrufen</Button>
      <Button variant="destructive">Endgültig löschen</Button>
    </div>
  ),
  // ORACLE: the browser — each button's computed colours against the
  // `--color-error` / `--color-on-error` tokens resolved on a probe element,
  // never the variants' class strings. Both themes resolve their own value.
  play: async ({ canvas, canvasElement }) => {
    const error = resolvedColor(canvasElement, "var(--color-error)");
    const onError = resolvedColor(canvasElement, "var(--color-on-error)");
    for (const name of ["Löschen", "Quelle entfernen", "Zugriff widerrufen"]) {
      await expect(getComputedStyle(canvas.getByRole("button", { name })).color).toBe(error);
    }
    const confirm = getComputedStyle(canvas.getByRole("button", { name: "Endgültig löschen" }));
    await expect(confirm.backgroundColor).toBe(error);
    await expect(confirm.color).toBe(onError);
  },
};

/**
 * A file the page links to: `asChild` on an `<a>` with `href` and `download`,
 * which stays a link to assistive technology. `download` names the saved file.
 * It works for the page's own origin and for `blob:` and `data:` addresses; a
 * server on another origin decides by its `Content-Disposition` header. A file
 * that is only built on click is an action: a plain `Button` with `onClick`.
 */
export const DownloadLink: Story = {
  render: () => (
    <Button asChild variant="outline">
      <a href="data:text/csv;charset=utf-8,Name%3BRolle%0AAnna%3BLeser" download="mitglieder.csv">
        <Download aria-hidden className="size-4" />
        CSV herunterladen
      </a>
    </Button>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "CSV herunterladen" });
    await expect(link).toHaveAttribute("download", "mitglieder.csv");
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Icon">
        <span aria-hidden>★</span>
      </Button>
    </div>
  ),
};

/** Interaction test: a click fires onClick, and so does the keyboard (Enter). */
export const ClickInteraction: Story = {
  args: { children: "Absenden", onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Absenden" });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-3">
      <Button disabled>Default</Button>
      <Button variant="outline" disabled>
        Outline
      </Button>
    </div>
  ),
};

/**
 * `size="control"`: a row of controls with no field beside it — a recording's
 * start (or stop) button and its microphone picker. One fixed height (44px,
 * the touch target), so the bordered picker is exactly as tall as the filled
 * button; 14px text. Next to a framed field use `size="field"` instead.
 */
export const ControlRow: Story = {
  render: () => (
    <div className="flex max-w-2xl flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap gap-3">
        <Button size="control"><Mic aria-hidden className="size-4" />Aufnahme starten</Button>
        <Button size="control" variant="destructive-outline"><Square aria-hidden className="size-4" />Aufnahme beenden</Button>
      </div>
      <Button size="control" variant="outline" className="w-80 max-w-full justify-start">
        <Mic aria-hidden className="size-4 text-on-surface-variant" />
        <span className="min-w-0 flex-1 text-left">Standardmikrofon</span>
        <ChevronDown aria-hidden className="size-4 text-on-surface-variant" />
      </Button>
    </div>
  ),
  // ORACLE: the browser's layout — filled and bordered buttons share one
  // rendered height (44px) and the 14px text.
  play: async ({ canvas }) => {
    for (const button of canvas.getAllByRole("button")) {
      await expect(Math.round(button.getBoundingClientRect().height)).toBe(44);
      await expect(getComputedStyle(button).fontSize).toBe("14px");
    }
  },
};

/**
 * `size="md"`: a section's own action beside its small-capitals title (a
 * template editor's „Vorschau testen“) — 36px, 14px medium text.
 */
export const SectionAction: Story = {
  render: () => (
    <div className="flex max-w-xl items-center justify-between gap-3">
      <span className="text-xs font-semibold tracking-wider text-on-surface-variant uppercase">So sieht das Ergebnis aus</span>
      <Button size="md"><FlaskConical aria-hidden className="size-4" />Vorschau testen</Button>
    </div>
  ),
  // ORACLE: the developer's measure (17.12.2026) — 36px high, 14px text.
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Vorschau testen" });
    await expect(Math.round(button.getBoundingClientRect().height)).toBe(36);
    await expect(getComputedStyle(button).fontSize).toBe("14px");
  },
};

/**
 * `tinted`, `tinted-ai`, `tinted-ai-dashed`: building blocks to add, as in a
 * template editor's palette (ki-chat) — what is filled in or fixed in the accent
 * colour, what a model writes in the AI colour, a free AI section dashed.
 */
export const TintedPalette: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Button size="xs" variant="tinted">+ Titel</Button>
        <Button size="xs" variant="tinted">+ Datum</Button>
        <Button size="xs" variant="tinted">+ Überschrift</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="xs" variant="tinted-ai">+ Zusammenfassung</Button>
        <Button size="xs" variant="tinted-ai">+ To-dos</Button>
        <Button size="xs" variant="tinted-ai-dashed">+ Freier KI-Abschnitt</Button>
      </div>
      {/* With the violet accent, AI moves to rose, so the two groups stay apart. */}
      <div data-accent="violet" className="flex flex-wrap gap-2">
        <Button size="xs" variant="tinted">+ Teilnehmer</Button>
        <Button size="xs" variant="tinted-ai">+ Entscheidungen</Button>
      </div>
    </div>
  ),
  // ORACLE: tokens.css — the accent block's text is `--color-primary`, the AI block's text `--color-ai` (ki-chat:
  // the label in the block's colour), and the two frames differ, also with the violet accent (AI then rose); the
  // free section's frame is dashed.
  play: async ({ canvas, canvasElement }) => {
    const accent = getComputedStyle(canvas.getByRole("button", { name: "+ Titel" })).color;
    const ai = getComputedStyle(canvas.getByRole("button", { name: "+ Zusammenfassung" })).borderTopColor;
    await expect(accent).toBe(resolvedColor(canvasElement, "var(--color-primary)"));
    await expect(ai).toBe(resolvedColor(canvasElement, "var(--color-ai)"));
    await expect(getComputedStyle(canvas.getByRole("button", { name: "+ Zusammenfassung" })).color).toBe(ai);
    await expect(ai).not.toBe(getComputedStyle(canvas.getByRole("button", { name: "+ Titel" })).borderTopColor);
    // The violet accent: the AI frame is not the accent's.
    const violetAccent = getComputedStyle(canvas.getByRole("button", { name: "+ Teilnehmer" })).borderTopColor;
    const violetAi = getComputedStyle(canvas.getByRole("button", { name: "+ Entscheidungen" })).borderTopColor;
    await expect(violetAi).not.toBe(violetAccent);
    await expect(getComputedStyle(canvas.getByRole("button", { name: "+ Freier KI-Abschnitt" })).borderTopStyle).toBe("dashed");
    // `size="xs"`: every building block is 28px high, framed or dashed.
    for (const button of canvas.getAllByRole("button")) {
      await expect(Math.round(button.getBoundingClientRect().height)).toBe(28);
    }
  },
};

/**
 * `size="field"`: a button in the same row as framed fields (e.g. "Titel",
 * "Rolle", "Erstellen") takes their height and body text, so the row reads
 * as one control group. Pair it with `items-end` when the fields have labels.
 */
export const FieldRow: Story = {
  render: () => (
    <div className="flex max-w-xl items-end gap-2">
      <Input aria-label="Titel" placeholder="z. B. Kurs oder Gruppe" />
      <Select defaultValue="read">
        <SelectTrigger aria-label="Rolle" className="w-36 shrink-0"><SelectValue /></SelectTrigger>
        <SelectContent><SelectItem value="read">Lesen</SelectItem></SelectContent>
      </Select>
      <Button size="field">Erstellen</Button>
      <Button size="field" variant="outline">Abbrechen</Button>
    </div>
  ),
  // ORACLE: the browser's layout — the framed Input's rendered height and
  // font size, measured, not the class string.
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Titel" }).getBoundingClientRect().height;
    const inputFont = getComputedStyle(canvas.getByRole("textbox", { name: "Titel" })).fontSize;
    for (const name of ["Erstellen", "Abbrechen"]) {
      const button = canvas.getByRole("button", { name });
      await expect(Math.round(button.getBoundingClientRect().height)).toBe(Math.round(input));
      await expect(getComputedStyle(button).fontSize).toBe(inputFont);
    }
    await expect(Math.round(canvas.getByRole("combobox", { name: "Rolle" }).getBoundingClientRect().height)).toBe(Math.round(input));
  },
};
