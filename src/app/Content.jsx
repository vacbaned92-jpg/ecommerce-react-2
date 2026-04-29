import TvListing from '../pages/TvListing';
import PhoneListing from '../pages/PhoneListing';
import LaptopListing from '../pages/LaptopListing';
import Cart from '../pages/Cart';
import { PAGE_TV, PAGE_PHONE, PAGE_LAPTOP, PAGE_CART } from '../constants';

function Content({ pageType, setPageType, cart, setCart }) {
  return (
    <>
      {pageType === PAGE_TV && <TvListing cart={cart} setCart={setCart} />}
      {pageType === PAGE_PHONE && <PhoneListing cart={cart} setCart={setCart} />}
      {pageType === PAGE_LAPTOP && <LaptopListing cart={cart} setCart={setCart} />}
      {pageType === PAGE_CART && (
        <Cart cart={cart} setCart={setCart} setPageType={setPageType} />
      )}
    </>
  );
}

export default Content;