import ListingPage from './ListingPage';

function PhoneListing({ cart, setCart }) {
  return <ListingPage category="phone" cart={cart} setCart={setCart} />;
}

export default PhoneListing;