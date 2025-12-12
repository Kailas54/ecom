import React, { useEffect, useRef, useState } from 'react';
import { X, Check } from 'lucide-react';
import useStore from '../../hooks/useStore';
import { gsap } from 'gsap';

const Checkout = () => {
    const { checkoutOpen, toggleCheckout, cart, clearCart } = useStore();
    const [step, setStep] = useState('form');
    const [loading, setLoading] = useState(false);
    const modalRef = useRef(null);
    const overlayRef = useRef(null);

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);


    useEffect(() => {
        if (checkoutOpen) {
            gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, display: 'flex' });
            gsap.fromTo(modalRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
        } else {
            gsap.to(overlayRef.current, {
                opacity: 0, duration: 0.3, onComplete: () => {
                    if (overlayRef.current) overlayRef.current.style.display = 'none';
                    setStep('form');
                }
            });
        }
    }, [checkoutOpen]);

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (subtotal <= 0) {
            alert("Cart is empty");
            return;
        }

        setLoading(true);

        const formData = new FormData(e.target);
        const email = formData.get('email');
        const address = formData.get('address');

        try {
            const orderRes = await fetch('http://localhost:5000/api/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: subtotal })
            });
            const orderData = await orderRes.json();

            if (!orderData.id) throw new Error('Order creation failed');


            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_placeholder",
                amount: orderData.amount,
                currency: orderData.currency,
                name: "Improps Kitchen Store",
                description: "Premium Kitchen Tools",
                order_id: orderData.id,
                handler: async function (response) {
                    const verifyRes = await fetch('http://localhost:5000/api/verify-payment', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            orderDetails: {
                                customer: { email, address },
                                items: cart,
                                total: subtotal,
                                paymentId: response.razorpay_payment_id
                            }
                        })
                    });

                    const verifyData = await verifyRes.json();
                    if (verifyData.status === 'success') {
                        setStep('success');
                        clearCart();
                    } else {
                        alert('Payment Verification Failed');
                    }
                    setLoading(false);
                },
                prefill: {
                    name: "Customer Name",
                    email: email,
                    contact: "9999999999"
                },
                theme: {
                    color: "#1a1a1a"
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

            rzp.on('payment.failed', function (response) {
                alert(response.error.description);
                setLoading(false);
            });

        } catch (error) {
            console.error(error);
            alert('Failed to initiate payment. Ensure backend is running.');
            setLoading(false);
        }
    };

    if (!checkoutOpen && !overlayRef.current) return null;

    return (
        <div
            ref={overlayRef}
            style={{
                position: 'fixed',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'rgba(0,0,0,0.6)',
                zIndex: 2000,
                opacity: 0,
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(5px)'
            }}
        >
            <div
                ref={modalRef}
                style={{
                    background: 'white',
                    width: '90%',
                    maxWidth: '500px',
                    borderRadius: '8px',
                    padding: '40px',
                    position: 'relative'
                }}
            >
                <button
                    onClick={toggleCheckout}
                    style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                    <X />
                </button>

                {step === 'form' ? (
                    <>
                        <h2 style={{ fontSize: '24px', marginBottom: '24px' }}>Checkout</h2>
                        <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #eee' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <span>Subtotal</span>
                                <span>₹{subtotal}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                                <span>Total</span>
                                <span>₹{subtotal}</span>
                            </div>
                        </div>

                        <form onSubmit={handlePlaceOrder}>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#666' }}>Email</label>
                                <input name="email" type="email" required placeholder="you@example.com" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #ddd' }} />
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: '#666' }}>Shipping Address</label>
                                <input name="address" type="text" required placeholder="123 Main St" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #ddd' }} />
                            </div>

                            <button type="submit" disabled={loading} style={{ width: '100%', padding: '16px', background: '#1a1a1a', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 500, cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                                {loading ? 'Processing...' : `Pay ₹${subtotal}`}
                            </button>
                        </form>
                    </>
                ) : (
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <div style={{ width: '60px', height: '60px', background: '#4ade80', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: 'white' }}>
                            <Check size={32} />
                        </div>
                        <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Payment Successful!</h3>
                        <p style={{ color: '#666', marginBottom: '32px' }}>Order placed. A confirmation email has been sent to the seller.</p>
                        <button onClick={toggleCheckout} style={{ background: 'none', borderBottom: '1px solid black', paddingBottom: '2px', cursor: 'pointer', fontSize: '15px' }}>
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Checkout;
