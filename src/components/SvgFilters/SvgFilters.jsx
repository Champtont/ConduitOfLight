// src/components/SvgFilters/SvgFilters.jsx
import React from 'react';
import styles from './SvgFilters.module.css';

const SvgFilters = () => (
  <svg className={styles.svgFilters} aria-hidden="true">
    <defs>
      <filter id="erosion" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="4" result="noise" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="8"
          xChannelSelector="R"
          yChannelSelector="G"
          result="displaced"
        />
        <feComposite in="displaced" in2="SourceGraphic" operator="in" />
      </filter>
    </defs>
  </svg>
);

export default SvgFilters;
