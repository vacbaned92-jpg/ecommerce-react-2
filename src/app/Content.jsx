import TvListing from '../pages/TvListing';
import PhoneListing from '../pages/PhoneListing';
import LaptopListing from '../pages/LaptopListing';

function Content({ pageType, setPageType, cart, setCart }) {
  return (
    <>
      {pageType === 'tv' && (
        <TvListing cart={cart} setCart={setCart} />
      )}
      {pageType === 'phone' && (
        <PhoneListing cart={cart} setCart={setCart} />
      )}
      {pageType === 'laptop' && (
        <LaptopListing cart={cart} setCart={setCart} />
      )}
      {pageType === 'cart' && (
        <div style={{ padding: '20px' }}>Cart</div>
      )}
    </>
  );
}

export default Content;