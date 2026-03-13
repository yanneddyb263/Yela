import React from 'react';
import './Footer.css';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <div className="footer-logo-container">
                        <a href="/" className="footer-logo">
                            <img src="/images/logo.png" alt="YELA Logo" />
                        </a>
                    </div>
                    <p className="footer-description">
                        Premium bags designed for the modern journey. Elevate your everyday style with our crafted collections.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-link"><Instagram size={20} /></a>
                        <a href="#" className="social-link"><Facebook size={20} /></a>
                        <a href="#" className="social-link"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-section">
                    <h3 className="footer-title">Shop</h3>
                    <ul className="footer-links">
                        <li><a href="#">All Bags</a></li>
                        <li><a href="#">Tote Bags</a></li>
                        <li><a href="#">Crossbody</a></li>
                        <li><a href="#">Backpacks</a></li>
                        <li><a href="#">New Arrivals</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3 className="footer-title">Company</h3>
                    <ul className="footer-links">
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Sustainability</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Press</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3 className="footer-title">Support</h3>
                    <ul className="footer-links">
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Shipping & Returns</a></li>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">Size Guide</a></li>
                    </ul>
                </div>
            </div>

            <div className="container">
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Yela. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
