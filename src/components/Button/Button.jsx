// src/components/Button/Button.jsx
import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, variant = 'default', type = 'button', onClick, style }) => {
  const className = [styles.btn, variant === 'cart' ? styles.btnCart : ''].filter(Boolean).join(' ');
  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};

export default Button;
