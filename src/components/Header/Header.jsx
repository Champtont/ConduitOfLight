// src/components/Header/Header.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Originals', href: '#work' },
  { label: 'Prints', href: '#prints' },
  { label: 'The Artist', href: '#about' },
  { label: 'Commission', href: '#commission' },
];

const Header = () => {
  const cartCount = useSelector((state) => state.cart.count);

  return (
    <header className={styles.header}>
      <h1 className={`${styles.logo} eroded-text`}>C.J.</h1>
      <nav className={styles.nav}>
        {NAV_LINKS.map(({ label, href }) => (
          <a key={href} href={href} className={styles.navLink}>
            {label}
          </a>
        ))}
        <a href="#cart" className={`${styles.navLink} ${styles.cartLink}`}>
          Cart ({cartCount})
        </a>
      </nav>
    </header>
  );
};

export default Header;
