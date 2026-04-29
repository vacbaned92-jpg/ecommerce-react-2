import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Content from './Content';
import styles from './Container.module.css';
import { PAGE_TV } from '../constants';

function Container() {
  const [pageType, setPageType] = useState(PAGE_TV);
  const [cart, setCart] = useState(new Map());

  return (
    <div className={styles.container}>
      <Header pageType={pageType} setPageType={setPageType} cart={cart} />
      <Content pageType={pageType} setPageType={setPageType} cart={cart} setCart={setCart} />
      <Footer />
    </div>
  );
}

export default Container;