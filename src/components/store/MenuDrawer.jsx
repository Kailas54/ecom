import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import useStore from '../../hooks/useStore';
import { gsap } from 'gsap';

const MenuDrawer = () => {
    const { menuOpen, toggleMenu } = useStore();
    const drawerRef = useRef(null);
    const overlayRef = useRef(null);

    useEffect(() => {
        if (menuOpen) {
            gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, display: 'block' });
            gsap.to(drawerRef.current, { x: '0%', duration: 0.4, ease: 'power3.out' });
        } else {
            gsap.to(overlayRef.current, {
                opacity: 0, duration: 0.3, onComplete: () => {
                    if (overlayRef.current) overlayRef.current.style.display = 'none';
                }
            });
            gsap.to(drawerRef.current, { x: '-100%', duration: 0.4, ease: 'power3.in' });
        }
    }, [menuOpen]);

    return (
        <>
            <div
                ref={overlayRef}
                onClick={toggleMenu}
                style={{
                    position: 'fixed',
                    top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.5)',
                    zIndex: 900,
                    opacity: 0,
                    display: 'none'
                }}
            />
            <div
                ref={drawerRef}
                style={{
                    position: 'fixed',
                    top: 0, left: 0, width: '300px', height: '100%',
                    background: 'white',
                    zIndex: 1000,
                    transform: 'translateX(-100%)',
                    boxShadow: '10px 0 30px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '40px'
                }}
            >
                <button onClick={toggleMenu} style={{ background: 'none', border: 'none', cursor: 'pointer', alignSelf: 'flex-start', marginBottom: '40px' }}>
                    <X size={24} />
                </button>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontSize: '24px', fontFamily: 'Playfair Display', fontWeight: 600 }}>
                    <a href="#" onClick={() => { window.scrollTo(0, 0); toggleMenu(); }} className="menu-link">Home</a>
                    <a href="#" onClick={() => { window.scrollTo(0, 800); toggleMenu(); }} className="menu-link">Shop</a>
                    <a href="#about" onClick={toggleMenu} className="menu-link">About</a>
                    <a href="#" onClick={toggleMenu} className="menu-link">Contact</a>
                </nav>

                <div style={{ marginTop: 'auto', color: '#999', fontSize: '14px' }}>
                    <p>© 2025 Improps</p>
                </div>
            </div>
        </>
    );
};

export default MenuDrawer;
