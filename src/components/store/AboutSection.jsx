import React from 'react';
import { MapPin } from 'lucide-react';

const AboutSection = () => {
    return (
        <section id="about" style={{ padding: '100px 40px', background: '#f9f9f9', borderTop: '1px solid #eee' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h2 style={{ fontSize: '36px', marginBottom: '24px', fontFamily: 'Playfair Display' }}>Our Roots</h2>
                <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#555', marginBottom: '40px' }}>
                    Born from a passion for culinary excellence, Improps brings professional-grade tools to the home kitchen.
                    We believe that every meal tells a story, and the right tools help you write it.
                </p>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '16px 24px', background: 'white', border: '1px solid #ddd', borderRadius: '50px' }}>
                    <MapPin size={20} color="#1a1a1a" />
                    <span style={{ fontWeight: 500, letterSpacing: '0.5px' }}>ATTINGAL, KERALA</span>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
