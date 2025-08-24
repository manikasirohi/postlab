
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TypographyAnimations from './components/TypographyAnimations';
import MissionStatement from './components/MissionStatement';
import ProductFeatures from './components/ProductFeatures';
import Footer from './components/Footer';
import PageLoadAnimations from './components/PageLoadAnimations';
import TypographyDemo from './components/TypographyDemo';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // Duration of the page load animation

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading ? (
        <PageLoadAnimations />
      ) : (
        <>
          <Header />
          <Hero />
          <TypographyAnimations />
          {/* <TypographyDemo/> */}
          <MissionStatement />
          <ProductFeatures />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
