import React, { useEffect, useRef } from 'react';
import { X, Search } from 'lucide-react';
import useStore from '../../hooks/useStore';
import { gsap } from 'gsap';

const SearchOverlay = () => {
    const { searchOpen, toggleSearch, setSearchQuery, searchQuery } = useStore();
    const overlayRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (searchOpen) {
            gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, display: 'flex' });
            gsap.fromTo(inputRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, delay: 0.1 });
            setTimeout(() => inputRef.current?.focus(), 100);
        } else {
            gsap.to(overlayRef.current, {
                opacity: 0, duration: 0.3, onComplete: () => {
                    if (overlayRef.current) overlayRef.current.style.display = 'none';
                }
            });
        }
    }, [searchOpen]);

    return (
        <div
            ref={overlayRef}
            style={{
                position: 'fixed',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'rgba(255,255,255,0.98)',
                zIndex: 2000,
                opacity: 0,
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column'
            }}
        >
            <button
                onClick={toggleSearch}
                style={{ position: 'absolute', top: '40px', right: '40px', background: 'none', border: 'none', cursor: 'pointer' }}
            >
                <X size={32} />
            </button>

            <div ref={inputRef} style={{ width: '100%', maxWidth: '600px', position: 'relative' }}>
                <Search size={24} style={{ position: 'absolute', left: '0', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
                <input
                    type="text"
                    placeholder="Search for tools..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                        width: '100%',
                        border: 'none',
                        borderBottom: '2px solid #eee',
                        fontSize: '32px',
                        padding: '16px 0 16px 40px',
                        outline: 'none',
                        background: 'transparent',
                        fontFamily: 'Playfair Display'
                    }}
                />
            </div>
        </div>
    );
};

export default SearchOverlay;
