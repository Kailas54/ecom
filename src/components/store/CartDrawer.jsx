import React, { useEffect, useRef } from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import useStore from '../../hooks/useStore';
import { gsap } from 'gsap';

const CartDrawer = () => {
    const { cartOpen, toggleCart, cart, removeFromCart, updateQuantity, toggleCheckout } = useStore();
    const drawerRef = useRef(null);
    const overlayRef = useRef(null);

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    useEffect(() => {
        if (cartOpen) {
            gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, display: 'block' });
            gsap.to(drawerRef.current, { x: '0%', duration: 0.4, ease: 'power3.out' });
        } else {
            gsap.to(overlayRef.current, {
                opacity: 0, duration: 0.3, onComplete: () => {
                    if (overlayRef.current) overlayRef.current.style.display = 'none';
                }
            });
            gsap.to(drawerRef.current, { x: '100%', duration: 0.4, ease: 'power3.in' });
        }
    }, [cartOpen]);

    return (
        <>
            <div
                ref={overlayRef}
                onClick={toggleCart}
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
                    top: 0, right: 0, width: '450px', height: '100%',
                    background: 'white',
                    zIndex: 1000,
                    transform: 'translateX(100%)',
                    boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column'
                }}
            >
                <div style={{ padding: '24px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '20px' }}>Your Bag ({cart.length})</h3>
                    <button onClick={toggleCart} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X /></button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: 'center', marginTop: '40px', color: '#666' }}>
                            Your bag is empty.
                            <br />
                            <button onClick={toggleCart} style={{ marginTop: '20px', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}>Continue Shopping</button>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                                <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'contain', background: '#f9f9f9' }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <h4 style={{ fontSize: '16px', fontFamily: 'Inter' }}>{item.name}</h4>
                                        <span style={{ fontWeight: 500 }}>₹{item.price * item.quantity}</span>
                                    </div>
                                    <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>{item.category}</p>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px' }}>
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                style={{ padding: '4px 8px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span style={{ padding: '0 8px', fontSize: '14px' }}>{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                style={{ padding: '4px 8px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} style={{ padding: '8px', color: '#999', background: 'none', border: 'none', cursor: 'pointer' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div style={{ padding: '24px', borderTop: '1px solid #eee', background: '#fcfcfc' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '18px', fontWeight: 600 }}>
                        <span>Subtotal</span>
                        <span>₹{subtotal}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#666', marginBottom: '20px' }}>Shipping and taxes calculated at checkout.</p>
                    <button
                        onClick={toggleCheckout}
                        disabled={cart.length === 0}
                        style={{
                            width: '100%',
                            padding: '16px',
                            background: '#1a1a1a',
                            color: 'white',
                            border: 'none',
                            fontSize: '16px',
                            fontWeight: 500,
                            cursor: cart.length === 0 ? 'not-allowed' : 'pointer',
                            opacity: cart.length === 0 ? 0.5 : 1
                        }}>
                        Checkout
                    </button>
                </div>
            </div>
        </>
    );
};

export default CartDrawer;
