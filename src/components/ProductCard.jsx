import { useState } from 'react';
import styles from './ProductCard.module.css';

function ProductCard({ product, cart, setCart }) {
  const { id, make, model, price, images, isSpecialOffer } = product;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const quantity = cart.get(id) || 0;

  const updateCart = (newQuantity) => {
    const newCart = new Map(cart);
    if (newQuantity <= 0) {
      newCart.delete(id);
    } else {
      newCart.set(id, newQuantity);
    }
    setCart(newCart);
  };

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);

  return (
    <div
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageContainer}>
        {isSpecialOffer && (
          <span className={styles.specialOfferBadge}>Special Offer</span>
        )}
        <img
          src={images[currentImageIndex]}
          alt={model}
          className={styles.productImage}
        />
        {isHovered && (
          <button
            className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteActive : ''}`}
            onClick={() => setIsFavorite(!isFavorite)}
            aria-label="Add to favorites"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        )}
        {isHovered && images.length > 1 && (
          <>
            <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={prevImage}>‹</button>
            <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={nextImage}>›</button>
          </>
        )}
        {images.length > 1 && (
          <div className={styles.imageIndicator}>
            {currentImageIndex + 1} / {images.length}
          </div>
        )}
      </div>
      <div className={styles.info}>
        <span className={styles.brand}>{make}</span>
        <h3 className={styles.model}>{model}</h3>
        <div className={styles.price}>{formattedPrice}</div>
        <div className={styles.cartSection}>
          {quantity === 0 ? (
            <button
              className={styles.addButton}
              onClick={() => updateCart(1)}
            >
              Add to Cart
            </button>
          ) : (
            <div className={styles.cartControls}>
              <button
                className={styles.cartButton}
                onClick={() => updateCart(quantity - 1)}
              >
                −
              </button>
              <span className={styles.cartQuantity}>{quantity} in cart</span>
              <button
                className={styles.cartButton}
                onClick={() => updateCart(quantity + 1)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;