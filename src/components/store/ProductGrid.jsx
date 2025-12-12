import React from 'react';
import useStore from '../../hooks/useStore';
import { Plus } from 'lucide-react';

const ProductGrid = () => {
    const { products, addToCart, searchQuery } = useStore();


    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <section style={{ padding: '80px 40px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '32px', fontFamily: 'Playfair Display', fontWeight: 700, marginBottom: '40px' }}>
                {searchQuery ? `Results for "${searchQuery}"` : 'Best Deals'}
            </h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '30px'
            }}>
                {filteredProducts.length === 0 ? (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: '#666' }}>
                        No products found.
                    </div>
                ) : (
                    filteredProducts.map(product => (
                        <div key={product.id} className="product-card" style={{
                            border: '1px solid #eee',
                            borderRadius: '12px',
                            padding: '24px',
                            position: 'relative',
                            transition: 'all 0.3s ease',
                            background: '#fff',
                            cursor: 'pointer'
                        }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.08)';
                                e.currentTarget.style.transform = 'translateY(-5px)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >

                            <span style={{
                                position: 'absolute',
                                top: '16px',
                                left: '16px',
                                background: '#6f6768',
                                color: 'white',
                                padding: '4px 12px',
                                borderRadius: '100px',
                                fontSize: '11px',
                                fontWeight: 600,
                                zIndex: 10
                            }}>
                                Best Deal
                            </span>


                            <div style={{
                                height: '200px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '20px'
                            }}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '100%',
                                        objectFit: 'contain'
                                    }}
                                />
                            </div>


                            <div style={{ textAlign: 'center' }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 600, fontFamily: 'Inter', marginBottom: '8px' }}>
                                    {product.name}
                                </h3>
                                <p style={{ fontSize: '14px', color: '#6f6768', fontWeight: 700 }}>
                                    ₹{product.price.toLocaleString()}
                                </p>
                            </div>


                            <button
                                onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                                style={{
                                    marginTop: '16px',
                                    width: '100%',
                                    padding: '10px',
                                    borderRadius: '8px',
                                    border: '1px solid #eee',
                                    background: 'transparent',
                                    color: '#1a1a1a',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    fontSize: '13px'
                                }}
                                onMouseOver={(e) => { e.target.style.background = '#6f6768'; e.target.style.color = '#fff'; }}
                                onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#1a1a1a'; }}
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
};

export default ProductGrid;
