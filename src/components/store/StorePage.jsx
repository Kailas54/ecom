import React, { useState } from 'react';
import StoreLayout from './StoreLayout';
import ModernHero from './ModernHero';
import ProductGrid from './ProductGrid';
import AboutSection from './AboutSection';
import Preloader from './Preloader';
import PromotionalBanner from './PromotionalBanner';

const StorePage = () => {
    const [loading, setLoading] = useState(true);

    return (
        <>
            <Preloader />
            <StoreLayout showNavbar={false}>
                <ModernHero />
                <PromotionalBanner />
                <div id="products">
                    <ProductGrid />
                </div>
                <AboutSection />


                <footer style={{ padding: '80px 40px', borderTop: '1px solid #eee', marginTop: '40px' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <h4 style={{ fontSize: '24px', marginBottom: '16px' }}>IMPROPS</h4>
                            <p style={{ color: '#666', maxWidth: '300px' }}>
                                Elevating the culinary experience through design and craftsmanship.
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '60px' }}>
                            <div>
                                <h5 style={{ marginBottom: '16px' }}>Shop</h5>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#666' }}>
                                    <span>New Arrivals</span>
                                    <span>Best Sellers</span>
                                    <span>Kitchenware</span>
                                    <span>Tabletop</span>
                                </div>
                            </div>
                            <div>
                                <h5 style={{ marginBottom: '16px' }}>Company</h5>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#666' }}>
                                    <span>About Us</span>
                                    <span>Sustainability</span>
                                    <span>Contact</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </footer>
            </StoreLayout>
        </>
    );
};

export default StorePage;
