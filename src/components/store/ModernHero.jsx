import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useStore from '../../hooks/useStore';
import impropsLogo from '../../assets/improps_logo.png';

gsap.registerPlugin(ScrollTrigger);

const ModernHero = () => {
    const { products } = useStore();
    const heroProduct = products.find(p => p.id === 1) || products[0];
    const marqueeRef1 = useRef(null);
    const marqueeRef2 = useRef(null);
    const productRef = useRef(null);

    useEffect(() => {

        gsap.to(marqueeRef1.current, {
            xPercent: -50,
            ease: "none",
            duration: 20,
            repeat: -1
        });

        gsap.to(marqueeRef2.current, {
            xPercent: 50,
            ease: "none",
            duration: 20,
            repeat: -1
        });


        gsap.to(productRef.current, {
            y: -20,
            rotation: 5,
            duration: 2,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut"
        });
    }, []);

    const MarqueeText = ({ text, outline = false }) => (
        <div style={{
            whiteSpace: 'nowrap',
            fontSize: '15vw',
            fontWeight: 900,
            fontFamily: 'Inter',
            textTransform: 'uppercase',
            color: outline ? 'transparent' : '#eee',
            WebkitTextStroke: outline ? '2px #e5e5e5' : 'none',
            lineHeight: 0.8,
            display: 'flex',
            gap: '40px'
        }}>
            <span>{text}</span>
            <span>{text}</span>
            <span>{text}</span>
            <span>{text}</span>
        </div>
    );

    return (
        <section style={{
            height: '100vh',
            width: '100%',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#fff'
        }}>

            <div style={{ position: 'absolute', top: '40px', left: '40px', fontSize: '12px', fontWeight: 600, letterSpacing: '1px' }}>
                IMPROPS &gt; KITCHEN
            </div>


            <div style={{ position: 'absolute', width: '100%', display: 'flex', flexDirection: 'column', gap: '20px', userSelect: 'none', pointerEvents: 'none' }}>
                <div ref={marqueeRef1} style={{ display: 'flex', gap: '40px' }}>
                    <MarqueeText text="IMPROPS IMPROPS" />
                </div>
                <div ref={marqueeRef2} style={{ display: 'flex', gap: '40px', marginLeft: '-50%' }}>
                    <MarqueeText text="COLLECTION COLLECTION" outline />
                </div>
                <div ref={marqueeRef1} style={{ display: 'flex', gap: '40px' }}>
                    <MarqueeText text="DESIGN DESIGN" />
                </div>
            </div>


            <div style={{ position: 'relative', zIndex: 10, width: 'min(80vw, 500px)', maxWidth: '500px' }}>
                <img
                    ref={productRef}
                    src={heroProduct.image}
                    alt={heroProduct.name}
                    style={{
                        width: '100%',
                        height: 'auto',
                        filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.2))',
                        transform: 'rotate(-15deg)'
                    }}
                />
            </div>


            <div style={{
                position: 'absolute',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 30
            }}>
                <img
                    src={impropsLogo}
                    alt="Improps Logo"
                    style={{
                        height: 'clamp(40px, 8vw, 60px)',
                        width: 'auto',
                        objectFit: 'contain'
                    }}
                />
            </div>


            <div style={{
                position: 'absolute',
                top: '55%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 20,
                width: '90%',
                maxWidth: '600px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{
                    background: 'rgba(230, 230, 230, 0.6)',
                    backdropFilter: 'blur(15px)',
                    padding: '12px 24px',
                    borderRadius: '100px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
                }}>
                    <div style={{ display: 'flex', gap: '24px', fontSize: '13px', fontWeight: 600, letterSpacing: '0.5px' }}>
                        <a href="#products" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 900, behavior: 'smooth' }) }} style={{ textDecoration: 'none', color: '#1a1a1a' }}>PRODUCTS</a>
                        <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) }} style={{ textDecoration: 'none', color: '#1a1a1a' }}>ABOUT US</a>
                    </div>

                    <h1 style={{ fontSize: '24px', fontFamily: 'Playfair Display', fontWeight: 700, margin: '0 20px' }}>Improps</h1>

                    <div style={{ display: 'flex', gap: '24px', fontSize: '13px', fontWeight: 600, letterSpacing: '0.5px' }}>
                        <span style={{ color: '#666' }}>CART ({useStore.getState().cart.length})</span>
                    </div>
                </div>
            </div>


            <div style={{ position: 'absolute', bottom: '40px', right: '40px' }}>
                <div style={{ width: '50px', height: '50px', background: '#dbeafe', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path><circle cx="11" cy="11" r="2"></circle></svg>
                </div>
            </div>

        </section>
    );
};

export default ModernHero;
