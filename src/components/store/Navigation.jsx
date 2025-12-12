import React from 'react';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import useStore from '../../hooks/useStore';

const Navigation = () => {
    const { toggleCart, toggleMenu, toggleSearch, cart } = useStore();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="store-nav" style={{
            padding: '20px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid var(--border-light)',
            position: 'sticky',
            top: 0,
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(10px)',
            zIndex: 100
        }}>
            <div className="nav-left" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <button onClick={toggleMenu} className="icon-btn" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Menu size={24} />
                </button>
                <button onClick={toggleSearch} className="icon-btn" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Search size={22} color="#1a1a1a" />
                </button>
            </div>

            <div className="nav-brand" style={{
                fontFamily: 'Playfair Display',
                fontWeight: 700,
                fontSize: '28px',
                letterSpacing: '-0.5px'
            }}>
                IMPROPS
            </div>

            <div className="nav-right" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <div className="nav-links" style={{ display: 'flex', gap: '24px' }}>
                    <span
                        className="nav-link"
                        onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
                        style={{ textDecoration: 'none', color: '#1a1a1a', fontWeight: 500 }}
                    >
                        Shop
                    </span>
                    <span
                        className="nav-link"
                        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                        style={{ textDecoration: 'none', color: '#1a1a1a', fontWeight: 500 }}
                    >
                        About
                    </span>
                </div>

                <button onClick={toggleCart} className="icon-btn" style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer' }}>
                    <ShoppingBag size={24} color="#1a1a1a" />
                    {cartCount > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            background: 'black',
                            color: 'white',
                            fontSize: '11px',
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700
                        }}>
                            {cartCount}
                        </span>
                    )}
                </button>
            </div>
        </nav>
    );
};

export default Navigation;
