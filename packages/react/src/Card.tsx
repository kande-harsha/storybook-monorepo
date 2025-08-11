import React from 'react';
import { cardStyles } from '@designsystem/core';
import type { CardProps } from '@designsystem/core';

const Card: React.FC<CardProps> = ({
  variant = 'elevated',
  title,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = {
    ...cardStyles.base,
    ...cardStyles.variants[variant],
  };

  return (
    <div style={baseStyles} className={className} {...props}>
      {title && (
        <div style={cardStyles.header}>
          <h3 style={cardStyles.title}>{title}</h3>
        </div>
      )}
      <div style={cardStyles.content}>
        {children}
      </div>
    </div>
  );
};

export default Card;