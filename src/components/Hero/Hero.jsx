// src/components/Hero/Hero.jsx
import React from 'react';
import styles from './Hero.module.css';

const Hero = () => (
  <section className={styles.hero}>
    <h1 className={`${styles.heroTitle} eroded-text`}>
      Conduit<br />of Light
    </h1>
    <div className={styles.heroMeta}>
      <span>
        <span className="highlight-yellow">A PERMANENT EXHIBITION</span> BY COURTNEY JAYE
      </span>
      <span>PAINTING THE TRUTH OF A WORLD UNSPARED — AND THE LIGHT WITHIN IT.</span>
      <span>ORIGINAL WORKS AND ARCHIVAL PRINTS.</span>
    </div>
  </section>
);

export default Hero;
