import styles from './Sidebar.module.css';
import productsData from '../data/products/products';

function Sidebar({
  brandFilter,
  setBrandFilter,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  applyFilters,
  category
}) {
  const brands = [...new Set(
    productsData
      .filter(p => p.category === (category || 'tv'))
      .map(p => p.brand)
  )];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.filtersBox}>
        <h3>Filters</h3>
        <div className={styles.filterGroup}>
          <label>Brand</label>
          <select
            className={styles.select}
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
          >
            <option value="">All Brands</option>
            {brands.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>
        <div className={styles.filterGroup}>
          <label>Price Range</label>
          <div className={styles.priceInputs}>
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <span className={styles.separator}>–</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>
        <button className={styles.applyButton} onClick={applyFilters}>
          Apply Filters
        </button>
      </div>
      <div className={styles.specialDeal}>
        <button className={styles.closeButton} aria-label="Close">×</button>
        <h4>Special Deal!</h4>
        <p className={styles.dealText}>
          Register now to unlock exclusive offers and discounts. Offer expires in:
        </p>
        <div className={styles.timer}>0:59:59</div>
      </div>
    </aside>
  );
}
export default Sidebar;