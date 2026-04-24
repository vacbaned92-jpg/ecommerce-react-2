import ListingPage from './ListingPage';

function LaptopListing({ cart, setCart }) {
  return <ListingPage category="laptop" cart={cart} setCart={setCart} />;
}

export default LaptopListing;