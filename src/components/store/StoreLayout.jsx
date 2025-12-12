import React from 'react';
import Navigation from './Navigation';
import CartDrawer from './CartDrawer';
import Checkout from './Checkout';
import MenuDrawer from './MenuDrawer';
import SearchOverlay from './SearchOverlay';

const StoreLayout = ({ children, showNavbar = true }) => {
    return (
        <div className="store-layout" style={{ background: '#fff', minHeight: '100vh', color: '#1a1a1a' }}>
            {showNavbar && <Navigation />}
            <main>
                {children}
            </main>
            <CartDrawer />
            <Checkout />
            <MenuDrawer />
            <SearchOverlay />
        </div>
    );
};

export default StoreLayout;
