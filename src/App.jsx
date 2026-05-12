import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CollectionGrid from './components/CollectionGrid';
import EditorialSection from './components/EditorialSection';
import PromotionalBanner from './components/PromotionalBanner';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <CollectionGrid />
        <EditorialSection />
        <PromotionalBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
