import type { Meta, StoryObj } from '@storybook/nextjs';
import { Modal } from './Modal';
import { Button } from './Button';

const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    open: { control: { type: 'boolean' } },
    title: { control: { type: 'text' } },
    onClose: { action: 'closed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Sample Modal',
    onClose: () => console.log('Modal closed'),
    children: (
      <div className="space-y-4">
        <p>This is a sample modal with some content.</p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => console.log('Cancel clicked')}>
            Cancel
          </Button>
          <Button onClick={() => console.log('Confirm clicked')}>
            Confirm
          </Button>
        </div>
      </div>
    ),
  },
};

export const LongContent: Story = {
  args: {
    open: true,
    title: 'Modal with Long Content',
    onClose: () => console.log('Modal closed'),
    children: (
      <div className="space-y-4">
        <p>
          This modal contains a lot of content to demonstrate how it handles
          longer text and multiple paragraphs.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded">
          <h4 className="font-semibold mb-2">Code Example</h4>
          <pre className="text-sm">
            {`function example() {
  return "Hello World";
}`}
          </pre>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => console.log('Save clicked')}>
            Save
          </Button>
        </div>
      </div>
    ),
  },
};

export const Closed: Story = {
  args: {
    open: false,
    title: 'Closed Modal',
    onClose: () => console.log('Modal closed'),
    children: <p>This modal is closed and should not be visible.</p>,
  },
};
