import React from "react";
import { Button } from "./Button";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  parameters: { layout: "centered" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary", "destructive"] },
    size: { control: "inline-radio", options: ["lg", "md", "sm"] },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: { children: "Take Assessment", variant: "primary", size: "lg", disabled: false },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary", children: "Cancel" } };
export const Tertiary: Story = { args: { variant: "tertiary", children: "Learn more" } };
export const Destructive: Story = { args: { variant: "destructive", children: "Delete account" } };
export const WithStartIcon: Story = { args: { startIcon: "add", children: "Add recipient" } };
export const WithEndIcon: Story = { args: { endIcon: "arrow_forward", children: "Continue" } };
/** Stretches to its container, e.g. stacked actions on a phone. */
export const FullWidth: Story = {
  args: { fullWidth: true, children: "Continue" },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};
export const Disabled: Story = { args: { variant: "primary", disabled: true, children: "Submit" } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="primary" disabled>Disabled</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Button size="lg">Large 48</Button>
      <Button size="md">Medium 40</Button>
      <Button size="sm">Small 36</Button>
    </div>
  ),
};

/* Hover / pressed are forced with storybook-addon-pseudo-states (targeted by
 * id) to display them without real pointer events. */
export const States: Story = {
  parameters: {
    layout: "padded",
    pseudo: {
      hover: ["#btn-primary-hover", "#btn-secondary-hover", "#btn-tertiary-hover"],
      active: ["#btn-primary-active", "#btn-secondary-active", "#btn-tertiary-active"],
    },
  },
  render: () => {
    const variants = ["primary", "secondary", "tertiary"] as const;
    const colHead = { font: "var(--label-small)", color: "var(--text-secondary)" };
    return (
      <div style={{ display: "grid", gridTemplateColumns: "auto repeat(4, max-content)", gap: 16, alignItems: "center" }}>
        <span />
        <span style={colHead}>Enabled</span>
        <span style={colHead}>Hovered</span>
        <span style={colHead}>Pressed</span>
        <span style={colHead}>Disabled</span>
        {variants.map((v) => (
          <React.Fragment key={v}>
            <span style={{ ...colHead, textTransform: "capitalize" }}>{v}</span>
            <Button variant={v}>Button</Button>
            <Button variant={v} id={`btn-${v}-hover`}>Button</Button>
            <Button variant={v} id={`btn-${v}-active`}>Button</Button>
            <Button variant={v} disabled>Button</Button>
          </React.Fragment>
        ))}
      </div>
    );
  },
};
