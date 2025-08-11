import { colors, spacing, typography, borderRadius, shadows } from './tokens';

// Core component styles that can be used across frameworks
export const buttonStyles = {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: typography.fontFamily.sans.join(', '),
    fontWeight: typography.fontWeight.medium,
    borderRadius: borderRadius.md,
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
    textDecoration: 'none',
    outline: 'none',
    '&:focus': {
      boxShadow: `0 0 0 3px ${colors.primary[200]}`,
    },
    '&:disabled': {
      opacity: 0.6,
      cursor: 'not-allowed',
    },
  },
  sizes: {
    sm: {
      padding: `${spacing.sm} ${spacing.md}`,
      fontSize: typography.fontSize.sm,
      minHeight: '2rem',
    },
    md: {
      padding: `${spacing.md} ${spacing.lg}`,
      fontSize: typography.fontSize.base,
      minHeight: '2.5rem',
    },
    lg: {
      padding: `${spacing.lg} ${spacing.xl}`,
      fontSize: typography.fontSize.lg,
      minHeight: '3rem',
    },
  },
  variants: {
    primary: {
      backgroundColor: colors.primary[500],
      color: 'white',
      '&:hover': {
        backgroundColor: colors.primary[600],
      },
      '&:active': {
        backgroundColor: colors.primary[700],
      },
    },
    secondary: {
      backgroundColor: colors.gray[100],
      color: colors.gray[900],
      border: `1px solid ${colors.gray[300]}`,
      '&:hover': {
        backgroundColor: colors.gray[200],
        borderColor: colors.gray[400],
      },
      '&:active': {
        backgroundColor: colors.gray[300],
      },
    },
    outline: {
      backgroundColor: 'transparent',
      color: colors.primary[600],
      border: `2px solid ${colors.primary[500]}`,
      '&:hover': {
        backgroundColor: colors.primary[50],
      },
      '&:active': {
        backgroundColor: colors.primary[100],
      },
    },
  },
};

export const cardStyles = {
  base: {
    backgroundColor: 'white',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    boxShadow: shadows.md,
    border: `1px solid ${colors.gray[200]}`,
    transition: 'all 0.2s ease-in-out',
  },
  variants: {
    elevated: {
      boxShadow: shadows.xl,
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: shadows.xl,
      },
    },
    flat: {
      boxShadow: 'none',
      border: `2px solid ${colors.gray[200]}`,
    },
  },
  header: {
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    borderBottom: `1px solid ${colors.gray[200]}`,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    margin: 0,
  },
  content: {
    color: colors.gray[700],
    fontSize: typography.fontSize.base,
    lineHeight: '1.5',
  },
};