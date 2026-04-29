import { useMemo } from 'react';
import productsData from '../data/products/products';
import styles from './Cart.module.css';
import { PAGE_TV } from '../constants';

function Cart({ cart, setCart, setPageType }) {
  const cartItems = useMemo(() => {
    const items = [];
    cart.forEach((quantity, id) => {
      const product = productsData.find(p => p.id === id);
      if (product) {
        items.push({ product, quantity });
      }
    });
    return items;
  }, [cart]);
  const increase = (id) => {
    const newCart = new Map(cart);
    const qty = newCart.get(id) || 0;
    newCart.set(id, qty + 1);
    setCart(newCart);
  };
  const decrease = (id) => {
    const newCart = new Map(cart);
    const qty = newCart.get(id) || 0;
    if (qty <= 1) {
      newCart.delete(id);
    } else {
      newCart.set(id, qty - 1);
    }
    setCart(newCart);
  };
  const removeItem = (id) => {
    const newCart = new Map(cart);
    newCart.delete(id);
    setCart(newCart);
  };
  const subtotal = cartItems.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const formatPrice = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);


  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h2>Your cart is empty</h2>
        <button
          className={styles.continueButton}
          onClick={() => setPageType('tv')}
        >
          Continue Shopping
        </button>
      </div>
    );
  }
  return (
    <div className={styles.cart}>
      <h2>Shopping Cart</h2>
      <div className={styles.cartItems}>
        {cartItems.map(({ product, quantity }) => (
          <div key={product.id} className={styles.cartItem}>
            <img
              src={product.images[0]}
              alt={product.model}
              className={styles.itemImage}
            />
            <div className={styles.itemDetails}>
              <span className={styles.itemBrand}>{product.make}</span>
              <span className={styles.itemModel}>{product.model}</span>
            </div>
            <div className={styles.quantityControls}>
              <button
                className={styles.qtyBtn}
                onClick={() => decrease(product.id)}
              >
                −
              </button>
              <span className={styles.qtyValue}>{quantity}</span>
              <button
                className={styles.qtyBtn}
                onClick={() => increase(product.id)}
              >
                +
              </button>
            </div>
            <div className={styles.itemPrice}>
              {formatPrice(product.price * quantity)}
            </div>
            <button
              className={styles.removeBtn}
              onClick={() => removeItem(product.id)}
            >
              ❌
            </button>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <h3>Order Summary</h3>
        <div className={styles.summaryRow}>
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Tax (8%)</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
        <div className={`${styles.summaryRow} ${styles.total}`}>
          <span>Total</span> 
          <span>{formatPrice(total)}</span>
        </div>
        <button className={styles.checkoutBtn}>Proceed to Checkout</button>
        <button
          className={styles.backBtn}
          onClick={() => setPageType('tv')}
        >
          Back to Shopping
        </button>
      </div>
    </div>
  );
}
export default Cart;
// так и не понял, в тотал по заданию должны быть 2 значения, Subtotal и Tax (8%) или только Total ☻