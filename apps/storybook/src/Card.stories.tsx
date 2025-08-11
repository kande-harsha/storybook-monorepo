import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '@designsystem/react';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible card component that can display content with optional titles and different visual variants. Perfect for organizing content in a clean, consistent way.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['elevated', 'flat'],
      description: 'Visual variant of the card',
    },
    title: {
      control: 'text',
      description: 'Optional title for the card',
    },
  },
  args: {
    variant: 'elevated',
    children: 'This is the card content. It can contain any React elements or text.',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    title: 'Elevated Card',
    children: 'This card has an elevated appearance with shadow and hover effects.',
  },
};

export const Flat: Story = {
  args: {
    variant: 'flat',
    title: 'Flat Card',
    children: 'This card has a flat appearance with just a border.',
  },
};

export const WithoutTitle: Story = {
  args: {
    variant: 'elevated',
    children: 'This card doesn\'t have a title, just content.',
  },
};

export const WithComplexContent: Story = {
  args: {
    variant: 'elevated',
    title: 'Card with Complex Content',
    children: (
      <div>
        <p>This card contains more complex content:</p>
        <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
          <li>List item 1</li>
          <li>List item 2</li>
          <li>List item 3</li>
        </ul>
        <p style={{ marginTop: '1rem' }}>
          You can include any React elements inside a card.
        </p>
      </div>
    ),
  },
};

export const CardGrid: Story = {
  render: () => (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
      gap: '1rem',
      width: '100%',
      maxWidth: '800px'
    }}>
      <Card variant="elevated" title="Card 1">
        Content for the first card in a grid layout.
      </Card>
      <Card variant="flat" title="Card 2">
        Content for the second card in a grid layout.
      </Card>
      <Card variant="elevated" title="Card 3">
        Content for the third card in a grid layout.
      </Card>
    </div>
  ),
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Multiple cards displayed in a responsive grid layout.',
      },
    },
  },
};