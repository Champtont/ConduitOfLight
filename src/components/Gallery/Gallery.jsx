// src/components/Gallery/Gallery.jsx
import React from 'react';
import ArtworkCard from '../ArtworkCard/ArtworkCard';
import artworks from '../../data/artworks';
import styles from './Gallery.module.css';

const Gallery = () => (
  <section id="work" className={styles.gallerySection}>
    <span className={styles.galleryHeader}>Select Works</span>
    <div className={styles.gallery}>
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.id} artwork={artwork} />
      ))}
    </div>
  </section>
);

export default Gallery;
