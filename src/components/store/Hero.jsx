import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import chefKnife from '../../assets/chef_knife.png';

const Hero = () => {
    const heroRef = useRef(null);
    const textRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();


        tl.fromTo(imgRef.current,
            { scale: 1.2, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" }
        )
            .fromTo(textRef.current.children,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power3.out" },
                "-=1"
            );

    }, []);

    return (
        <section ref={heroRef} style={{
            height: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            background: '#fcfcfc'
        }}>
            <div className="hero-content" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                maxWidth: '1200px',
                width: '100%',
                padding: '0 40px',
                alignItems: 'center',
                zIndex: 2
            }}>
                <div ref={textRef}>
                    <span style={{
                        textTransform: 'uppercase',
                        fontSize: '14px',
                        letterSpacing: '2px',
                        color: '#666',
                        display: 'block',
                        marginBottom: '16px'
                    }}>
                        Hand-Forged Excellence
                    </span>
                    <h1 style={{
                        fontSize: '64px',
                        lineHeight: '1.1',
                        marginBottom: '24px'
                    }}>
                        The Art of <br />
                        <span style={{ fontStyle: 'italic' }}>Culinary Precision</span>
                    </h1>
                    <p style={{
                        fontSize: '18px',
                        color: '#555',
                        maxWidth: '400px',
                        marginBottom: '40px'
                    }}>
                        Equip your kitchen with tools designed for mastery.
                        Beauty, balance, and performance in every piece.
                    </p>
                    <button style={{
                        padding: '16px 32px',
                        background: '#1a1a1a',
                        color: 'white',
                        border: 'none',
                        fontSize: '16px',
                        cursor: 'pointer',
                        transition: 'transform 0.2s'
                    }}>
                        Shop Collection
                    </button>
                </div>

                <div className="hero-image-wrapper" style={{ position: 'relative', height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img
                        ref={imgRef}
                        src={chefKnife}
                        alt="Damascus Chef Knife"
                        style={{
                            width: '90%',
                            height: 'auto',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))'
                        }}
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
