// src/components/ArtworkCard/ArtworkCard.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import Button from '../Button/Button';
import styles from './ArtworkCard.module.css';

const ArtworkCard = ({ artwork }) => {
  const dispatch = useDispatch();
  const inCart = useSelector((state) =>
    state.cart.items.some((i) => i.id === artwork.id)
  );

  const handleAcquire = () => {
    if (!artwork.sold && !inCart) {
      dispatch(addToCart({ id: artwork.id, title: artwork.title, price: artwork.price }));
    }
  };

  return (
    <article className={`${styles.artwork} ${styles[artwork.gridClass]}`}>
      <div className={styles.artworkInner}>
        <img src={artwork.imageUrl} alt={artwork.imageAlt} />
      </div>
      <div className={styles.artMeta}>
        <h3 className={styles.artTitle}>{artwork.title}</h3>
        <div className={styles.artDetails}>
          <div>
            <span>{artwork.medium.toUpperCase()}</span>
            <br />
            <span className="highlight-yellow">
              {artwork.dimensions} / {artwork.year}
            </span>
          </div>
          <div className={styles.artActions}>
            {artwork.sold ? (
              <>
                <span className={styles.price}>SOLD</span>
                <Button>View Prints</Button>
              </>
            ) : (
              <>
                <span className={styles.price}>
                  ${artwork.price?.toLocaleString()}
                </span>
                <Button
                  variant="cart"
                  onClick={handleAcquire}
                  style={{ marginTop: 10 }}
                >
                  {inCart ? 'In Cart ✓' : 'Acquire'}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArtworkCard;
