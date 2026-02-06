import React, { useEffect, useRef } from 'react';
import { Bean, Heart, Award, Users } from 'lucide-react';
import gsap from 'gsap';

const Features = () => {
    const featuresRef = useRef(null);

    useEffect(() => {
        const items = featuresRef.current.children;
        gsap.from(items, {
            scrollTrigger: {
                trigger: featuresRef.current,
                start: 'top 80%',
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });
    }, []);

    return (
        <section id="features" className="section features-section">
            <div className="container">
                <div className="features-grid" ref={featuresRef}>
                    <div className="feature-item">
                        <div className="icon-box"><Bean size={32} /></div>
                        <h3>Premium Beans</h3>
                        <p>Sourced from the finest growers in Ethiopia and Colombia.</p>
                    </div>
                    <div className="feature-item">
                        <div className="icon-box"><Heart size={32} /></div>
                        <h3>Made with Love</h3>
                        <p>Every cup is crafted with passion and precision.</p>
                    </div>
                    <div className="feature-item">
                        <div className="icon-box"><Award size={32} /></div>
                        <h3>Award Winning</h3>
                        <p>Recognized for excellence in roasting and brewing.</p>
                    </div>
                    <div className="feature-item">
                        <div className="icon-box"><Users size={32} /></div>
                        <h3>Expert Baristas</h3>
                        <p>Our team is trained to deliver perfection in every sip.</p>
                    </div>
                </div>
            </div>
            <style jsx>{`
                .features-section {
                    background: var(--color-bg);
                    padding: 8rem 0;
                }
                .features-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 3rem;
                    text-align: center;
                }
                .feature-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
                .icon-box {
                    width: 80px;
                    height: 80px;
                    background: rgba(212, 163, 115, 0.1);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--color-primary);
                    margin-bottom: 1.5rem;
                    transition: transform 0.3s;
                }
                .feature-item:hover .icon-box {
                    transform: scale(1.1);
                    background: var(--color-primary);
                    color: var(--color-black);
                }
                h3 {
                    margin-bottom: 1rem;
                    font-size: 1.25rem;
                }
                p {
                    color: var(--color-text-muted);
                    font-size: 1rem;
                    line-height: 1.6;
                }
            `}</style>
        </section>
    );
};
export default Features;
