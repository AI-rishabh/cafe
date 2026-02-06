import React from 'react';
import { Coffee, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <div className="logo">
                        <Coffee size={24} color="var(--color-primary)" />
                        <span>Antigravity Brew</span>
                    </div>
                    <p>Elevating your coffee experience to new heights.</p>
                </div>

                <div className="footer-links">
                    <div className="link-column">
                        <h4>Shop</h4>
                        <a href="#">Beans</a>
                        <a href="#">Equipment</a>
                        <a href="#">Subscriptions</a>
                    </div>
                    <div className="link-column">
                        <h4>About</h4>
                        <a href="#">Our Story</a>
                        <a href="#">Sustainability</a>
                        <a href="#">Careers</a>
                    </div>
                    <div className="link-column">
                        <h4>Contact</h4>
                        <a href="#">Support</a>
                        <a href="#">Wholesale</a>
                        <a href="#">Locations</a>
                    </div>
                </div>

                <div className="footer-social">
                    <a href="#"><Facebook size={20} /></a>
                    <a href="#"><Instagram size={20} /></a>
                    <a href="#"><Twitter size={20} /></a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Antigravity Brew. All rights reserved.</p>
            </div>

            <style jsx>{`
                .footer {
                    background: var(--color-bg-light);
                    padding: 5rem 0 2rem;
                    margin-top: auto;
                }
                .footer-content {
                    display: flex;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 3rem;
                    margin-bottom: 4rem;
                }
                .footer-brand {
                    max-width: 300px;
                }
                .logo {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-family: var(--font-heading);
                    font-size: 1.5rem;
                    font-weight: 700;
                    margin-bottom: 1rem;
                }
                .footer-brand p {
                    color: var(--color-text-muted);
                }
                .footer-links {
                    display: flex;
                    gap: 4rem;
                }
                .link-column {
                    display: flex;
                    flex-direction: column;
                    gap: 0.8rem;
                }
                .link-column h4 {
                    color: var(--color-primary);
                    margin-bottom: 0.5rem;
                    font-size: 1.1rem;
                }
                .link-column a {
                    color: var(--color-text-muted);
                    transition: color 0.3s;
                }
                .link-column a:hover {
                    color: var(--color-primary);
                }
                .footer-social {
                    display: flex;
                    gap: 1.5rem;
                }
                .footer-social a {
                    width: 40px;
                    height: 40px;
                    background: rgba(255,255,255,0.05);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: background 0.3s, color 0.3s;
                }
                .footer-social a:hover {
                    background: var(--color-primary);
                    color: var(--color-black);
                }
                .footer-bottom {
                    border-top: 1px solid rgba(255,255,255,0.05);
                    padding-top: 2rem;
                    text-align: center;
                    color: var(--color-text-muted);
                    font-size: 0.9rem;
                }
                @media (max-width: 768px) {
                    .footer-content {
                        flex-direction: column;
                    }
                    .footer-links {
                        flex-wrap: wrap;
                        gap: 2rem;
                    }
                }
            `}</style>
        </footer>
    );
};
export default Footer;
