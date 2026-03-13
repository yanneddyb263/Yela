import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Truck, ShieldCheck, ArrowLeft, Plus, Minus } from 'lucide-react';
import './ProductDetail.css';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState(1);

    // Demo product resolving based on idea "all IDs lead to a demo product here"
    const product = {
        id: id || 1,
        name: "The Classic Tote",
        price: 295,
        description: "Our signature tote bag, redesigned for the modern professional. Responsibly sourced full-grain leather that uniquely ages with time, featuring a spacious interior that easily fits a 15-inch laptop, water bottle, and daily essentials. Hand-stitched details and reinforced handles ensure a lifetime of durability.",
        images: ["/images/tote.png"],
        rating: 4.9,
        reviews: 128,
        features: [
            "100% full-grain Italian leather",
            "Suede-lined interior",
            "Padded laptop compartment",
            "Hidden magnetic closure",
            "Solid brass hardware"
        ]
    };

    return (
        <div className="pdp-page container animate-fade-in">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={20} /> Back to Shop
            </button>

            <div className="pdp-grid">
                <div className="pdp-gallery">
                    <div className="pdp-main-image bg-muted">
                        <img src={product.images[0]} alt={product.name} />
                    </div>
                </div>

                <div className="pdp-info">
                    <h1 className="pdp-title">{product.name}</h1>
                    <div className="pdp-rating-row">
                        <div className="pdp-stars">
                            <Star size={16} fill="var(--color-primary)" stroke="none" />
                            <Star size={16} fill="var(--color-primary)" stroke="none" />
                            <Star size={16} fill="var(--color-primary)" stroke="none" />
                            <Star size={16} fill="var(--color-primary)" stroke="none" />
                            <Star size={16} fill="var(--color-primary)" stroke="none" />
                        </div>
                        <span className="pdp-reviews">{product.rating} ({product.reviews} Reviews)</span>
                    </div>

                    <p className="pdp-price">${product.price}</p>

                    <p className="pdp-description">
                        {product.description}
                    </p>

                    <div className="pdp-features">
                        <h3>Features</h3>
                        <ul>
                            {product.features.map((feature, idx) => (
                                <li key={idx}>{feature}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="pdp-actions">
                        <div className="pdp-qty">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                aria-label="Decrease quantity"
                            >
                                <Minus size={18} />
                            </button>
                            <span>{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                aria-label="Increase quantity"
                            >
                                <Plus size={18} />
                            </button>
                        </div>
                        <button className="btn btn-primary pdp-add-btn">
                            Add to Cart - ${(product.price * quantity)}
                        </button>
                    </div>

                    <div className="pdp-trust">
                        <div className="trust-item">
                            <Truck size={20} />
                            <span>Free shipping & returns</span>
                        </div>
                        <div className="trust-item">
                            <ShieldCheck size={20} />
                            <span>Lifetime guarantee</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
