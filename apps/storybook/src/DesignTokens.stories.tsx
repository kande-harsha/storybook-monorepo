import type { Meta, StoryObj } from '@storybook/react';
import { colors, spacing, typography, shadows } from '@designsystem/core';

const meta: Meta = {
  title: 'Design System/Design Tokens',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Our design tokens provide the foundation for consistent design across all frameworks and components.',
      },
    },
  },
};

export default meta;

export const Colors: StoryObj = {
  render: () => (
    <div>
      <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>Color Palette</h2>
      
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 500 }}>Primary</h3>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {Object.entries(colors.primary).map(([shade, color]) => (
            <div key={shade} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  backgroundColor: color,
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  marginBottom: '0.5rem',
                }}
              />
              <div style={{ fontSize: '0.75rem', fontWeight: 500 }}>{shade}</div>
              <div style={{ fontSize: '0.7rem', color: '#666', fontFamily: 'monospace' }}>
                {color}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 500 }}>Gray</h3>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {Object.entries(colors.gray).map(([shade, color]) => (
            <div key={shade} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  backgroundColor: color,
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  marginBottom: '0.5rem',
                }}
              />
              <div style={{ fontSize: '0.75rem', fontWeight: 500 }}>{shade}</div>
              <div style={{ fontSize: '0.7rem', color: '#666', fontFamily: 'monospace' }}>
                {color}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 500 }}>Semantic Colors</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {[
            { name: 'Success', color: colors.success },
            { name: 'Warning', color: colors.warning },
            { name: 'Error', color: colors.error },
          ].map(({ name, color }) => (
            <div key={name} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '100px',
                  height: '100px',
                  backgroundColor: color,
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  marginBottom: '0.5rem',
                }}
              />
              <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{name}</div>
              <div style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'monospace' }}>
                {color}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const Typography: StoryObj = {
  render: () => (
    <div>
      <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>Typography</h2>
      
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 500 }}>Font Sizes</h3>
        {Object.entries(typography.fontSize).map(([name, size]) => (
          <div key={name} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ fontSize: size, fontFamily: typography.fontFamily.sans.join(', ') }}>
              The quick brown fox jumps over the lazy dog
            </div>
            <div style={{ fontSize: '0.875rem', color: '#666', fontFamily: 'monospace', minWidth: '80px' }}>
              {name}: {size}
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 500 }}>Font Weights</h3>
        {Object.entries(typography.fontWeight).map(([name, weight]) => (
          <div key={name} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ 
              fontSize: typography.fontSize.lg, 
              fontWeight: weight,
              fontFamily: typography.fontFamily.sans.join(', ')
            }}>
              The quick brown fox jumps over the lazy dog
            </div>
            <div style={{ fontSize: '0.875rem', color: '#666', fontFamily: 'monospace', minWidth: '120px' }}>
              {name}: {weight}
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const Spacing: StoryObj = {
  render: () => (
    <div>
      <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>Spacing Scale</h2>
      {Object.entries(spacing).map(([name, value]) => (
        <div key={name} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: value,
              height: '32px',
              backgroundColor: colors.primary[500],
              borderRadius: '4px',
            }}
          />
          <div style={{ fontSize: '0.875rem', fontFamily: 'monospace' }}>
            {name}: {value}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Shadows: StoryObj = {
  render: () => (
    <div>
      <h2 style={{ marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 600 }}>Shadow System</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
        {Object.entries(shadows).map(([name, shadow]) => (
          <div key={name} style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '120px',
                height: '120px',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: shadow,
                marginBottom: '1rem',
                margin: '0 auto 1rem auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.875rem',
                color: colors.gray[600],
              }}
            >
              {name}
            </div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#666' }}>
              {shadow}
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};