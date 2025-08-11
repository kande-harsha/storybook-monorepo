import React from 'react';
import { buttonStyles } from '@designsystem/core';
import type { ButtonProps } from '@designsystem/core';

const Button: React.FC<ButtonProps> = ({
  size = 'md',
  variant = 'primary',
  disabled = false,
  children,
  onClick,
  ...props
}) => {
  const styles = {
    ...buttonStyles.base,
    ...buttonStyles.sizes[size],
    ...buttonStyles.variants[variant],
  };

  return (
    <button
      style={styles}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;