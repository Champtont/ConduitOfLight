// src/views/HomeView.jsx
import React from 'react';
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import Gallery from '../components/Gallery/Gallery';
import Bio from '../components/Bio/Bio';
import ContactForm from '../components/ContactForm/ContactForm';
import styles from './HomeView.module.css';

const HomeView = () => (
  <div className={styles.siteWrapper}>
    <Header />
    <Hero />
    <Gallery />
    <section className={styles.bottomSection}>
      <Bio />
      <ContactForm />
    </section>
  </div>
);

export default HomeView;
