import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
    const heroRef = useRef(null);
    const textRef = useRef(null);
    const cupRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        tl.from(textRef.current.children, {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        })
            .from(cupRef.current, {
                y: 100,
                opacity: 0,
                duration: 1.2,
                ease: 'power2.out'
            }, '-=0.5');

        // Floating animation
        gsap.to(cupRef.current, {
            y: '-=20',
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }, []);

    return (
        <section id="hero" className="hero" ref={heroRef}>
            <div className="container hero-content">
                <div className="hero-text" ref={textRef}>
                    <p className="subtitle">Premium Quality</p>
                    <h1>Experience the <br /> <span className="highlight">Perfect Brew</span></h1>
                    <p className="description">
                        Artisan roasted beans, delivered fresh to your door. Taste the difference of ethically sourced, precision-roasted coffee.
                    </p>
                    <button className="cta-btn">Order Now</button>
                </div>

                <div className="hero-visual">
                    <div className="glow-effect"></div>
                    {/* Placeholder for the 3D cup if image generation failed */}
                    <div className="coffee-cup-container" ref={cupRef}>
                        <div className="cup-placeholder">
                            <div className="steam steam-1"></div>
                            <div className="steam steam-2"></div>
                            <div className="steam steam-3"></div>
                            <div className="cup-body"></div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding-top: 80px; 
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .subtitle {
          color: var(--color-primary);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        h1 {
          font-size: 4rem;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }

        .highlight {
          color: var(--color-primary);
          font-style: italic;
        }

        .description {
          font-size: 1.1rem;
          color: var(--color-text-muted);
          max-width: 500px;
          margin-bottom: 2.5rem;
        }

        .cta-btn {
          padding: 1rem 2.5rem;
          background: var(--color-primary);
          color: var(--color-black);
          font-weight: 700;
          font-size: 1rem;
          border-radius: 50px;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .cta-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(212, 163, 115, 0.3);
        }

        .hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .glow-effect {
          position: absolute;
          width: 300px;
          height: 300px;
          background: var(--color-primary);
          filter: blur(100px);
          opacity: 0.2;
          border-radius: 50%;
          z-index: -1;
        }

        /* Cup Placeholder Styles */
        .cup-placeholder {
          width: 200px;
          height: 260px;
          background: linear-gradient(135deg, #2A201D 0%, #3E2F2B 100%);
          border-radius: 0 0 100px 100px;
          position: relative;
          box-shadow: inset -10px -10px 20px rgba(0,0,0,0.5), 20px 20px 50px rgba(0,0,0,0.4);
          display: flex;
          justify-content: center;
        }
        
        .cup-placeholder::before {
            content: '';
            position: absolute;
            top: -10px;
            width: 100%;
            height: 20px;
            background: #4E3B36;
            border-radius: 50%;
            box-shadow: inset 0 5px 10px rgba(0,0,0,0.5);
        }

        .steam {
          position: absolute;
          top: -40px;
          width: 8px;
          height: 40px;
          background: rgba(255,255,255,0.4);
          border-radius: 10px;
          filter: blur(8px);
          animation: rise 3s infinite ease-out;
        }
        
        .steam-1 { left: 40%; animation-delay: 0s; }
        .steam-2 { left: 50%; animation-delay: 1s; height: 50px; }
        .steam-3 { left: 60%; animation-delay: 0.5s; }

        @keyframes rise {
          0% { transform: translateY(0) scaleX(1); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(-40px) scaleX(2); opacity: 0; }
        }

        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
          }
          
          .hero-text {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          
          h1 {
            font-size: 3rem;
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
