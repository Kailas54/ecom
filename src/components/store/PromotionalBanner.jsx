import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import useStore from '../../hooks/useStore';

const PromotionalBanner = () => {
    const { products } = useStore();
    const [currentIndex, setCurrentIndex] = useState(0);
    const imageRef = useRef(null);
    const textRef = useRef(null);


    const displayProducts = products.length > 0 ? products : [];

    useEffect(() => {
        if (displayProducts.length <= 1) return;

        const interval = setInterval(() => {

            gsap.to(imageRef.current, {
                opacity: 0,
                y: 20,
                duration: 0.5,
                onComplete: () => {
                    setCurrentIndex((prev) => (prev + 1) % displayProducts.length);

                    gsap.fromTo(imageRef.current,
                        { opacity: 0, y: -20 },
                        { opacity: 1, y: 0, duration: 0.5 }
                    );
                }
            });
        }, 4000);

        return () => clearInterval(interval);
    }, [displayProducts.length]);

    const currentProduct = displayProducts[currentIndex];

    return (
        <section style={{
            background: '#eee',
            padding: '80px 40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
        }}>
            <div style={{
                maxWidth: '1200px',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px',
                alignItems: 'center'
            }}>

                <div ref={textRef}>
                    <p style={{ fontSize: '18px', fontWeight: 500, marginBottom: '16px', color: '#1a1a1a' }}>
                        Easy, Fresh & Convenient
                    </p>
                    <h2 style={{
                        fontSize: '64px',
                        fontFamily: 'Playfair Display',
                        lineHeight: 1.1,
                        marginBottom: '24px',
                        color: '#1a1a1a'
                    }}>
                        Stock Up on<br />
                        Daily Essentials
                    </h2>
                    <p style={{ fontSize: '24px', fontWeight: 600, marginBottom: '40px', color: '#333' }}>
                        Save Big on Your<br />Favorite Brands
                    </p>
                    <button style={{
                        background: '#6f6768ff',
                        color: 'white',
                        border: 'none',
                        padding: '16px 40px',
                        fontSize: '16px',
                        fontWeight: 700,
                        borderRadius: '50px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(42, 41, 41, 0.3)'
                    }}>
                        Shop Now
                    </button>
                </div>


                <div style={{
                    height: '500px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative'
                }}>
                    {currentProduct && (
                        <img
                            ref={imageRef}
                            src={currentProduct.image}
                            alt={currentProduct.name}
                            style={{
                                maxWidth: '100%',
                                maxHeight: '100%',
                                objectFit: 'contain',
                                filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))',

                            }}
                        />
                    )}
                </div>
            </div>
        </section>
    );
};

export default PromotionalBanner;
