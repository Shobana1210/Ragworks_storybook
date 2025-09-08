import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import React from "react";

import { Button } from "../stories/Button";

// --------------------
// Default export
// --------------------
const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    backgroundColor: { control: 'color' },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;

// --------------------
// Types
// --------------------
type Story = StoryObj<typeof meta>;
type AnyStory = StoryObj<any>; // for raw Bootstrap snippets

// --------------------
// Stories for <Button />
// --------------------
export const Primary: Story = {
  args: {
    primary: true,
    label: "Button",
    size: "large"
  },
};

export const Secondary: Story = {
  args: {
    label: 'Button',
  },
};

// --------------------
// Raw Bootstrap Stories
// --------------------
export const BootstrapSuccess: AnyStory = {
  render: () => (
    <button type="button" className="btn btn-success">
      Success
    </button>
  ),
};

export const BootstrapGroup: AnyStory = {
  render: () => (
    <div className="btn-group" role="group" aria-label="Basic example">
      <button type="button" className="btn btn-secondary">Left</button>
      <button type="button" className="btn btn-secondary">Middle</button>
      <button type="button" className="btn btn-secondary">Right</button>
    </div>
  ),
};

export const BootstrapLoading: AnyStory = {
  render: () => (
    <div className="d-flex flex-column gap-2">
      <button className="btn btn-primary" type="button" disabled>
        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
        <span className="visually-hidden">Loading...</span>
      </button>

      <button className="btn btn-primary" type="button" disabled>
        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
        Loading...
      </button>
    </div>
  ),
};

export const BootstrapLoadingGrow: AnyStory = {
  render: () => (
    <div className="d-flex flex-column gap-2">
      <button className="btn btn-primary" type="button" disabled>
        <span className="spinner-grow spinner-grow-sm" role="status" aria-hidden="true"></span>
        <span className="visually-hidden">Loading...</span>
      </button>

      <button className="btn btn-primary" type="button" disabled>
        <span className="spinner-grow spinner-grow-sm" role="status" aria-hidden="true"></span>
        Loading...
      </button>
    </div>
  ),
};
