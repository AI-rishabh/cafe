import React, { useEffect, useState } from 'react';
import { ShoppingBag, Menu, X, Coffee } from 'lucide-react';
import gsap from 'gsap';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-content">
                <div className="logo">
                    <Coffee size={28} color="var(--color-primary)" />
                    <span>Antigravity Brew</span>
                </div>

                <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
                    <a href="#hero" onClick={() => setMobileMenuOpen(false)}>Home</a>
                    <a href="#menu" onClick={() => setMobileMenuOpen(false)}>Menu</a>
                    <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
                    <a href="#highlight" onClick={() => setMobileMenuOpen(false)}>Highlight</a>
                </div>

                <div className="nav-actions">
                    <button className="cart-btn">
                        <ShoppingBag size={24} />
                        <span className="cart-count">0</span>
                    </button>
                    <button className="menu-btn" onClick={toggleMenu}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.3s ease;
          background: transparent;
        }

        .navbar.scrolled {
          background: rgba(30, 22, 20, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-text);
          cursor: pointer;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          font-weight: 500;
          position: relative;
          transition: color 0.3s;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--color-primary);
          transition: width 0.3s;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .cart-btn {
          position: relative;
          color: var(--color-text);
          transition: transform 0.2s;
        }

        .cart-btn:hover {
          transform: scale(1.1);
          color: var(--color-primary);
        }

        .cart-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--color-primary);
          color: var(--color-black);
          font-size: 0.75rem;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .menu-btn {
          display: none;
          color: var(--color-text);
        }

        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 0;
            right: 0;
            height: 100vh;
            width: 70%;
            background: var(--color-bg-light);
            flex-direction: column;
            padding: 5rem 2rem;
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
            box-shadow: -5px 0 15px rgba(0,0,0,0.5);
          }

          .nav-links.open {
            transform: translateX(0);
          }

          .menu-btn {
            display: block;
            z-index: 1001;
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
