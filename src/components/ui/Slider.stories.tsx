import type { Meta, StoryObj } from '@storybook/nextjs';
import { Slider } from './Slider';

const meta: Meta<typeof Slider> = {
  title: 'UI/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    min: { control: { type: 'number' } },
    max: { control: { type: 'number' } },
    step: { control: { type: 'number' } },
    value: { control: { type: 'number' } },
    label: { control: { type: 'text' } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Default Slider',
    value: 0.5,
    min: 0,
    max: 1,
    step: 0.1,
    onValueChange: (value) => console.log('Value changed:', value),
  },
};

export const Temperature: Story = {
  args: {
    label: 'Temperature',
    value: 0.7,
    min: 0,
    max: 2,
    step: 0.1,
    onValueChange: (value) => console.log('Temperature changed:', value),
  },
};

export const MaxTokens: Story = {
  args: {
    label: 'Max Tokens',
    value: 512,
    min: 64,
    max: 4096,
    step: 64,
    onValueChange: (value) => console.log('Max tokens changed:', value),
  },
};

export const TopP: Story = {
  args: {
    label: 'Top P',
    value: 1,
    min: 0,
    max: 1,
    step: 0.05,
    onValueChange: (value) => console.log('Top P changed:', value),
  },
};
