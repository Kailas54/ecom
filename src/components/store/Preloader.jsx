import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import logo from '../../assets/logo.png';

const Preloader = ({ onComplete }) => {
    const containerRef = useRef(null);
    const logoRef = useRef(null);

    useLayoutEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {

                if (onComplete) onComplete();
            }
        });


        gsap.set(logoRef.current, { scale: 0.8, opacity: 0, y: 20 });

        tl.to(logoRef.current, {
            duration: 1.2,
            scale: 1,
            opacity: 1,
            y: 0,
            ease: "power3.out"
        })

            .to(logoRef.current, {
                duration: 0.8,
                y: -window.innerHeight / 2 + 50,
                scale: 0.2,
                filter: 'invert(0)',
                ease: "power2.inOut",
                delay: 0.5
            })
            .to(containerRef.current, {
                duration: 0.8,
                backgroundColor: 'rgba(26, 26, 26, 0)',
                pointerEvents: 'none',
                ease: "power2.inOut"
            }, "<");

        return () => tl.kill();
    }, [onComplete]);

    return (
        <div
            ref={containerRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: '#1a1a1a',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}
        >
            <img
                ref={logoRef}
                src={logo}
                alt="Improps Logo"
                style={{
                    width: '120px',
                    height: 'auto',
                    objectFit: 'contain'
                }}
            />
        </div>
    );
};

export default Preloader;
