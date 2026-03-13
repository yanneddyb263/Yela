import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import './Cart.css';

export default function Cart({ isOpen, onClose }) {
    // Demo cart state
    const cartItems = [
        { id: 1, name: "The Classic Tote", price: 295, quantity: 1, image: "/images/tote.png" },
        { id: 2, name: "Signature Crossbody", price: 185, quantity: 2, image: "/images/crossbody.png" },
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <>
            <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
            <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h2>Your Cart ({cartItems.length})</h2>
                    <button className="cart-close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <div className="cart-empty">
                            <ShoppingBag size={48} />
                            <p>Your cart is empty.</p>
                            <button className="btn btn-primary" onClick={onClose}>Continue Shopping</button>
                        </div>
                    ) : (
                        <div className="cart-items">
                            {cartItems.map(item => (
                                <div key={item.id} className="cart-item">
                                    <div className="cart-item-img">
                                        <img src={item.image} alt={item.name} />
                                    </div>
                                    <div className="cart-item-details">
                                        <div className="cart-item-top">
                                            <h4 className="cart-item-name">{item.name}</h4>
                                            <p className="cart-item-price">${item.price}</p>
                                        </div>
                                        <div className="cart-item-bottom">
                                            <div className="cart-qty-control">
                                                <button><Minus size={14} /></button>
                                                <span>{item.quantity}</span>
                                                <button><Plus size={14} /></button>
                                            </div>
                                            <button className="cart-item-remove">Remove</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal}</span>
                        </div>
                        <p className="cart-taxes-note">Taxes and shipping calculated at checkout.</p>
                        <button className="btn btn-primary cart-checkout-btn">Checkout • ${subtotal}</button>
                    </div>
                )}
            </div>
        </>
    );
}
