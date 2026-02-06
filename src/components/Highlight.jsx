import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Highlight = () => {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        gsap.to(contentRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top center',
                end: 'bottom top',
                scrub: 1
            },
            y: -50,
            opacity: 1
        });
    }, []);

    return (
        <section id="highlight" className="section highlight-section" ref={sectionRef}>
            <div className="container highlight-container">
                <div className="highlight-content" ref={contentRef}>
                    <h2>Experience the <span className="highlight-text">Extraordinary</span></h2>
                    <p>Unlock the secrets of our single-origin roasts. A journey for your senses.</p>
                    <button className="cta-btn secondary">Discover More</button>
                </div>
            </div>
            <style jsx>{`
                .highlight-section {
                    background: linear-gradient(rgba(30, 22, 20, 0.8), rgba(30, 22, 20, 0.8)), url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1951&q=80') center/cover fixed;
                    min-height: 60vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    position: relative;
                }
                .highlight-content {
                    max-width: 700px;
                    opacity: 0.9;
                }
                h2 {
                    font-size: 3.5rem;
                    margin-bottom: 1.5rem;
                }
                .highlight-text {
                    color: var(--color-primary);
                }
                p {
                    font-size: 1.2rem;
                    margin-bottom: 2rem;
                    color: #fff;
                }
                .cta-btn {
                    padding: 1rem 3rem;
                    border: 2px solid var(--color-primary);
                    color: var(--color-primary);
                    font-size: 1.1rem;
                    font-weight: 600;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                    transition: all 0.3s;
                }
                .cta-btn:hover {
                    background: var(--color-primary);
                    color: var(--color-black);
                }
            `}</style>
        </section>
    );
};
export default Highlight;
