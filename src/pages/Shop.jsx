import React from 'react';
import { Star, Filter, ChevronDown } from 'lucide-react';
import './Shop.css';

export default function Shop() {
    const products = [
        { id: 1, name: "The Classic Tote", price: "$295", image: "/images/tote.png", rating: 5 },
        { id: 2, name: "Signature Crossbody", price: "$185", image: "/images/crossbody.png", rating: 4.8 },
        { id: 3, name: "Modern Weekender", price: "$345", image: "/images/tote.png", rating: 4.9 },
        { id: 4, name: "Mini Bucket Bag", price: "$210", image: "/images/crossbody.png", rating: 4.7 },
        { id: 5, name: "Everyday Backpack", price: "$280", image: "/images/tote.png", rating: 4.9 },
        { id: 6, name: "Evening Clutch", price: "$150", image: "/images/crossbody.png", rating: 4.6 },
    ];

    return (
        <div className="shop-page container">
            <div className="shop-header">
                <h1 className="text-heading">All Collections</h1>
                <p className="text-subheading">Responsibly sourced materials, beautifully crafted designs.</p>
            </div>

            <div className="shop-toolbar">
                <div className="shop-filters">
                    <button className="toolbar-btn">
                        <Filter size={18} /> Filter
                    </button>
                </div>
                <div className="shop-sort">
                    <button className="toolbar-btn">
                        Sort by: Featured <ChevronDown size={18} />
                    </button>
                </div>
            </div>

            <div className="shop-grid">
                {products.map((product) => (
                    <div key={product.id} className="shop-product-card">
                        <div className="shop-product-image-wrap">
                            <img src={product.image} alt={product.name} className="shop-product-image" />
                            <button className="shop-add-to-cart-btn">Add to Cart</button>
                        </div>
                        <div className="shop-product-info">
                            <div>
                                <h3 className="shop-product-name">{product.name}</h3>
                                <div className="shop-product-rating">
                                    <Star size={14} fill="var(--color-primary)" stroke="none" />
                                    <span>{product.rating}</span>
                                </div>
                            </div>
                            <div className="shop-product-price">{product.price}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
