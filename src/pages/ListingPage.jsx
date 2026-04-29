import { useState } from 'react';
import _ from 'lodash';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products/products';
import styles from './ListingPage.module.css';
import { DEFAULT_MIN_PRICE, DEFAULT_MAX_PRICE, DEFAULT_SORT } from '../constants';

function ListingPage({ category, cart, setCart }) {
  const allProducts = productsData.filter((p) => p.category === category);
  const [brandFilter, setBrandFilter] = useState('');
  const [minPrice, setMinPrice] = useState(DEFAULT_MIN_PRICE);
  const [maxPrice, setMaxPrice] = useState(DEFAULT_MAX_PRICE);
  const [appliedBrand, setAppliedBrand] = useState('');
  const [appliedMin, setAppliedMin] = useState(DEFAULT_MIN_PRICE);
  const [appliedMax, setAppliedMax] = useState(DEFAULT_MAX_PRICE);
  const [sortType, setSortType] = useState(DEFAULT_SORT);
  const applyFilters = () => {
    setAppliedBrand(brandFilter);
    setAppliedMin(minPrice);
    setAppliedMax(maxPrice);
  };
  let displayedProducts = allProducts;

  if (appliedBrand !== '') {
    displayedProducts = _.filter(displayedProducts, { brand: appliedBrand });
  }

  const min = parseFloat(appliedMin);
  const max = parseFloat(appliedMax);
  if (!isNaN(min)) {
    displayedProducts = _.filter(displayedProducts, (p) => p.price >= min);
  }
  if (!isNaN(max)) {
    displayedProducts = _.filter(displayedProducts, (p) => p.price <= max);
  }
  if (sortType === 'low-to-high') {
    displayedProducts = _.sortBy(displayedProducts, 'price');
  } else if (sortType === 'high-to-low') {
    displayedProducts = _.orderBy(displayedProducts, 'price', 'desc');
  }
  return (
    <div className={styles.mainLayout}>
      <Sidebar
        brandFilter={brandFilter}
        setBrandFilter={setBrandFilter}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        applyFilters={applyFilters}
        category={category}
      />
      <main className={styles.content}>
        <div className={styles.toolbar}>
          <span className={styles.productCount}>
            {displayedProducts.length} product{displayedProducts.length !== 1 ? 's' : ''}
          </span>
          <div className={styles.sortWrapper}>
            <label htmlFor="sort">Sort by:</label>
            <select
              id="sort"
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
              className={styles.sortSelect}
            >
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div className={styles.productGrid}>
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cart={cart}
              setCart={setCart}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
export default ListingPage;