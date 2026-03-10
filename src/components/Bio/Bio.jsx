// src/components/Bio/Bio.jsx
import React from 'react';
import styles from './Bio.module.css';

const Bio = () => (
  <div className={styles.bio} id="about">
    <h2 className={`${styles.bioTitle} eroded-text`}>The Artist</h2>
    <p>
      I am Courtney Jaye — painter, conduit, witness. As a Black lesbian woman, I am never
      shielded from the world's ugliness. The boxes society places me in have shown me truths
      most people are protected from seeing. My paintings are that truth, rendered in full color.
    </p>
    <p>
      But I refuse to stop at the wound. I define myself as a conduit of light — someone who
      does the hard work of clearing the blockages, nurturing the self, and reaching outward. I
      believe every life I touch carries the potential to ripple that light further. My art is that
      reaching. Human rights are not negotiable. Every soul deserves dignity, regardless of its
      shell.
    </p>
    <div className={styles.contactInfo}>
      <span>INQUIRIES &amp; CONTACT:</span>
      <span className="highlight-yellow">hello@courtneyjaye.com</span>
    </div>
  </div>
);

export default Bio;
