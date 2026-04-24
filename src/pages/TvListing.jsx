import ListingPage from './ListingPage';

function TvListing({ cart, setCart }) {
  return <ListingPage category="tv" cart={cart} setCart={setCart} />;
}

export default TvListing;