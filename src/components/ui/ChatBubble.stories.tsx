import type { Meta, StoryObj } from '@storybook/nextjs';
import { ChatBubble } from './ChatBubble';
import { ChatMessage } from '@/lib/types';

const meta: Meta<typeof ChatBubble> = {
  title: 'UI/ChatBubble',
  component: ChatBubble,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    message: { control: { type: 'object' } },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const userMessage: ChatMessage = {
  id: '1',
  role: 'user',
  content: 'Hello! How can you help me today?',
  timestamp: Date.now(),
};

const assistantMessage: ChatMessage = {
  id: '2',
  role: 'assistant',
  content: 'I can help you with various tasks like writing, analysis, coding, and more. What would you like to work on?',
  timestamp: Date.now(),
};

const longMessage: ChatMessage = {
  id: '3',
  role: 'assistant',
  content: 'This is a much longer message that demonstrates how the chat bubble handles content that spans multiple lines and requires more space. It should wrap properly and maintain good readability.',
  timestamp: Date.now(),
};

export const UserMessage: Story = {
  args: {
    message: userMessage,
  },
};

export const AssistantMessage: Story = {
  args: {
    message: assistantMessage,
  },
};

export const LongMessage: Story = {
  args: {
    message: longMessage,
  },
};

export const Conversation: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <ChatBubble message={userMessage} />
      <ChatBubble message={assistantMessage} />
      <ChatBubble message={longMessage} />
    </div>
  ),
};
