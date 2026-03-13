import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
    const featuredProducts = [
        {
            id: 1,
            name: "The Classic Tote",
            price: "$295",
            image: "/images/tote.png",
            rating: 5,
        },
        {
            id: 2,
            name: "Signature Crossbody",
            price: "$185",
            image: "/images/crossbody.png",
            rating: 4.8,
        },
        {
            id: 3,
            name: "Modern Weekender",
            price: "$345",
            image: "/images/tote.png", // reusing for demo
            rating: 4.9,
        }
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg">
                    <img src="/images/hero.png" alt="Luxury bag on marble podium" />
                </div>
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <div className="hero-text-box animate-fade-in">
                        <span className="hero-caps">The Spring Collection</span>
                        <h1 className="hero-heading">Elevate Your Everyday.</h1>
                        <p className="hero-subtext">
                            Discover our latest collection of meticulously crafted leather bags. Designed for the modern journey, wherever it takes you.
                        </p>
                        <a href="/shop" className="btn btn-primary hero-btn">
                            Explore Collection <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </a>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories container">
                <div className="category-card">
                    <div className="category-img bg-muted">
                        <img src="/images/crossbody.png" alt="Crossbody Bags" />
                    </div>
                    <div className="category-content">
                        <h3>Crossbody</h3>
                        <a href="#" className="category-link">Shop Now</a>
                    </div>
                </div>
                <div className="category-card">
                    <div className="category-img bg-muted">
                        <img src="/images/tote.png" alt="Tote Bags" />
                    </div>
                    <div className="category-content">
                        <h3>Totes</h3>
                        <a href="#" className="category-link">Shop Now</a>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured container">
                <div className="section-header">
                    <h2 className="section-title">Featured Pieces</h2>
                    <a href="/shop" className="section-link">View All</a>
                </div>

                <div className="product-grid">
                    {featuredProducts.map((product) => (
                        <div key={product.id} className="product-card">
                            <div className="product-image-wrap">
                                <img src={product.image} alt={product.name} className="product-image" />
                                <button className="add-to-cart-btn">Add to Cart</button>
                            </div>
                            <div className="product-info">
                                <div>
                                    <h3 className="product-name">{product.name}</h3>
                                    <div className="product-rating">
                                        <Star size={14} fill="var(--color-primary)" stroke="none" />
                                        <span>{product.rating}</span>
                                    </div>
                                </div>
                                <div className="product-price">{product.price}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Brand Story */}
            <section className="brand-story">
                <div className="container story-container">
                    <div className="story-content">
                        <h2 className="story-title">Crafted with Intention.</h2>
                        <p className="story-text">
                            Every Yela bag is created with a commitment to sustainable practices and enduring quality. We believe a bag is not just an accessory, but a companion for life's moments.
                        </p>
                        <a href="/about" className="btn btn-outline">Read Our Story</a>
                    </div>
                    <div className="story-image">
                        <img src="/images/hero.png" alt="Brand Craftsmanship" />
                    </div>
                </div>
            </section>
        </div>
    );
}
