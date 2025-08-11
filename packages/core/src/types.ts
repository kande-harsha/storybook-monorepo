export type ComponentSize = 'sm' | 'md' | 'lg';
export type ComponentVariant = 'primary' | 'secondary' | 'outline';
export type CardVariant = 'elevated' | 'flat';

export interface ButtonProps {
  size?: ComponentSize;
  variant?: ComponentVariant;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

export interface CardProps {
  variant?: CardVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}