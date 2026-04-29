import styles from './Header.module.css';
import { PAGE_TV, PAGE_PHONE, PAGE_LAPTOP, PAGE_CART } from '../constants';

function Header({ pageType, setPageType, cart }) {
  const cartCount = Array.from(cart.values()).reduce((sum, qty) => sum + qty, 0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.leftGroup}>
          <div className={styles.logo}>
            <button className={styles.logoButton} onClick={() => setPageType(PAGE_TV)}>
              TechStore
            </button>
          </div>
          <nav className={styles.nav}>
            <button
              className={`${styles.navButton} ${pageType === PAGE_TV ? styles.active : ''}`}
              onClick={() => setPageType(PAGE_TV)}
            >
              TV
            </button>
            <button
              className={`${styles.navButton} ${pageType === PAGE_PHONE ? styles.active : ''}`}
              onClick={() => setPageType(PAGE_PHONE)}
            >
              Phone
            </button>
            <button
              className={`${styles.navButton} ${pageType === PAGE_LAPTOP ? styles.active : ''}`}
              onClick={() => setPageType(PAGE_LAPTOP)}
            >
              Laptop
            </button>
          </nav>
        </div>
        <div className={styles.actions}>
          <button className={styles.iconButton} onClick={() => setPageType(PAGE_CART)}>
            🛒
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </button>
          <button className={styles.iconButton}>👤</button>
        </div>
      </div>
    </header>
  );
}

export default Header;