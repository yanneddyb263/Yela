import React from 'react';
import { ShoppingBag, Search, User, Menu } from 'lucide-react';
import './Navigation.css';

export default function Navigation() {
    return (
        <nav className="navbar glass">
            <div className="container navbar-content">
                <button className="nav-btn mobile-menu">
                    <Menu size={24} />
                </button>

                <div className="navbar-links desktop-only">
                    <a href="/" className="nav-link">Home</a>
                    <a href="/shop" className="nav-link">Collections</a>
                    <a href="/about" className="nav-link">About</a>
                </div>

                <div className="navbar-logo-container">
                    <a href="/" className="navbar-logo">
                        <img src="/images/logo.png" alt="YELA Logo" />
                    </a>
                </div>

                <div className="navbar-actions">
                    <button className="nav-btn desktop-only">
                        <Search size={20} />
                    </button>
                    <button className="nav-btn desktop-only">
                        <User size={20} />
                    </button>
                    <button className="nav-btn cart-btn">
                        <ShoppingBag size={20} />
                        <span className="cart-count">0</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
