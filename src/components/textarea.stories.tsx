import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Textarea } from "./textarea";
import { Input } from "./input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { resolvedColor } from "../test/fixtures/combobox-panel";
import { Button } from "./button";
import { Card } from "./card";
import { FormItem, FormLabel, FormControl, FormMessage } from "./form";

const meta = {
  title: "Components/Forms/Textarea",
  component: Textarea,
  args: { placeholder: "System-Prompt eingeben…" },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "ai", "inline"],
    },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Disabled: Story = {
  args: { disabled: true, value: "Nicht editierbar" },
};

/** In the form primitives: label, aria wiring and error text included. */
export const InFormItem: Story = {
  render: () => (
    <FormItem className="max-w-sm" error="Der Prompt darf nicht leer sein.">
      <FormLabel>System-Prompt</FormLabel>
      <FormControl>
        <Textarea rows={4} defaultValue="" />
      </FormControl>
      <FormMessage />
    </FormItem>
  ),
};

/**
 * Borderless in-flow field for composers in a card — the card provides the
 * frame, the field itself stays invisible (reply composer pattern).
 */
/**
 * `variant="ai"`: what a model is told to write — a template's AI section in
 * ki-chat — framed in the AI colour on a light AI fill.
 */
export const AiInstruction: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-2">
      <Textarea aria-label="Abschnitt" rows={1} defaultValue="Zusammenfassung" className="min-h-0 resize-none font-semibold" />
      <Textarea variant="ai" aria-label="Anweisung" defaultValue="Fasse das Gespräch in 3–4 Sätzen zusammen." />
    </div>
  ),
  // ORACLE: tokens.css — the frame is the AI colour, not the neutral field border.
  play: async ({ canvas, canvasElement }) => {
    const style = getComputedStyle(canvas.getByRole("textbox", { name: "Anweisung" }));
    const neutral = getComputedStyle(canvas.getByRole("textbox", { name: "Abschnitt" }));
    await expect(style.borderTopColor).not.toBe(neutral.borderTopColor);
    await expect(style.borderTopColor).toBe(resolvedColor(canvasElement, "color-mix(in oklab, var(--color-ai) 70%, transparent)"));
  },
};

/**
 * `size="sm"` on `Input`, `Textarea` (one row) and the `Select` trigger:
 * 40px with 14px text — fields in a card of their own, as a template editor's
 * blocks.
 */
export const SmallFields: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-2.5">
      <div className="flex gap-2">
        <Select defaultValue="1">
          <SelectTrigger size="sm" aria-label="Ebene" className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">H1 (#)</SelectItem>
            <SelectItem value="2">H2 (##)</SelectItem>
          </SelectContent>
        </Select>
        <Input size="sm" aria-label="Überschrift" defaultValue="{{title}}" />
      </div>
      <Textarea size="sm" rows={1} aria-label="Text" defaultValue="Datum: {{date}} · {{participants}}" />
      <Textarea size="sm" variant="ai" rows={2} aria-label="Anweisung" defaultValue="Fasse das Gespräch in 3–4 Sätzen zusammen." />
    </div>
  ),
  // ORACLE: the Atlas proposal — one line of a block's field is 40px with 14px text.
  play: async ({ canvas }) => {
    for (const name of ["Ebene", "Überschrift", "Text"]) {
      const field = canvas.getByRole(name === "Ebene" ? "combobox" : "textbox", { name });
      await expect(Math.round(field.getBoundingClientRect().height)).toBe(40);
      await expect(getComputedStyle(field).fontSize).toBe("14px");
    }
  },
};

export const Inline: Story = {
  render: () => (
    <Card className="max-w-md">
      <Textarea
        variant="inline"
        rows={3}
        placeholder="Antwortnachricht eingeben…"
        aria-label="Antwortnachricht"
        className="resize-none px-4 py-3"
      />
      <div className="flex items-center justify-end px-3 py-2">
        <Button size="sm">Senden</Button>
      </div>
    </Card>
  ),
};
