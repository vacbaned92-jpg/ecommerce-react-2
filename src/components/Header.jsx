import styles from './Header.module.css';

function Header({ pageType, setPageType, cart }) {
  const cartCount = Array.from(cart.values()).reduce((sum, qty) => sum + qty, 0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.leftGroup}>
          <div className={styles.logo}>
            <button
              className={styles.logoButton}
              onClick={() => setPageType('tv')}
            >
              TechStore
            </button>
          </div>
          <nav className={styles.nav}>
            <button
              className={`${styles.navButton} ${pageType === 'tv' ? styles.active : ''}`}
              onClick={() => setPageType('tv')}
            >
              TV
            </button>
            <button
              className={`${styles.navButton} ${pageType === 'phone' ? styles.active : ''}`}
              onClick={() => setPageType('phone')}
            >
              Phone
            </button>
            <button
              className={`${styles.navButton} ${pageType === 'laptop' ? styles.active : ''}`}
              onClick={() => setPageType('laptop')}
            >
              Laptop
            </button>
          </nav>
        </div>
        <div className={styles.actions}>
          <button
            className={styles.iconButton}
            onClick={() => setPageType('cart')}
            aria-label="Cart"
          >
            🛒
            {cartCount > 0 && (
              <span className={styles.badge}>{cartCount}</span>
            )}
          </button>
          <button className={styles.iconButton}>👤</button>
        </div>
      </div>
    </header>
  );
}

export default Header;