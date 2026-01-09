import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, User, CreditCard, CheckCircle } from 'lucide-react';

export default function Checkout() {
    const { cart, total, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        city: '',
        zip: ''
    });

    if (cart.length === 0 && !success) {
        return (
            <div className="container" style={{ paddingTop: '150px', textAlign: 'center' }}>
                <h2>Your cart is empty</h2>
                <button onClick={() => navigate('/medicines')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Browse Medicines
                </button>
            </div>
        );
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            clearCart();
        }, 2000);
    };

    if (success) {
        return (
            <div className="container" style={{ paddingTop: '150px', textAlign: 'center', maxWidth: '500px' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <CheckCircle size={64} color="var(--color-primary)" />
                </div>
                <h1 style={{ marginBottom: '1rem' }}>Order Placed!</h1>
                <p style={{ color: '#64748B', marginBottom: '2rem', fontSize: '1.2rem' }}>
                    Thank you, <strong>{formData.name}</strong>! <br />
                    Your medicines will be delivered to: <br />
                    <span style={{ color: '#0F172A', fontWeight: '500' }}>{formData.address}, {formData.city}</span>
                </p>
                <button onClick={() => navigate('/')} className="btn btn-secondary">
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: 'calc(var(--header-height) + 2rem)', paddingBottom: '4rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>Checkout</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '3rem' }}>
                <style>{`
           @media (max-width: 800px) {
             .container > div { grid-template-columns: 1fr !important; }
             .order-summary { order: -1; } /* Show summary first on mobile?? Maybe not. */
           }
         `}</style>

                {/* Address Form */}
                <div>
                    <div className="card" style={{ padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MapPin size={24} color="var(--color-primary)" /> Delivery Address
                        </h2>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
                                <div style={{ position: 'relative' }}>
                                    <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        style={{ width: '100%', paddingLeft: '3rem', padding: '0.8rem 1rem 0.8rem 3rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number</label>
                                <div style={{ position: 'relative' }}>
                                    <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                                    <input
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                        style={{ width: '100%', paddingLeft: '3rem', padding: '0.8rem 1rem 0.8rem 3rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Address</label>
                                <textarea
                                    required
                                    value={formData.address}
                                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1', minHeight: '80px', fontFamily: 'inherit' }}
                                    placeholder="Flat/House No, Building, Street"
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>City</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.city}
                                        onChange={e => setFormData({ ...formData, city: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                                        placeholder="Mumbai"
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>ZIP Code</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.zip}
                                        onChange={e => setFormData({ ...formData, zip: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #CBD5E1' }}
                                        placeholder="400001"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn btn-primary"
                                style={{ padding: '1rem', fontSize: '1.1rem', justifyContent: 'center', marginTop: '1rem' }}
                            >
                                {loading ? 'Processing Order...' : `Pay ₹${total} & Place Order`}
                            </button>

                            <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#64748B' }}>
                                <CreditCard size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                                Cash on Delivery available
                            </p>
                        </form>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="order-summary">
                    <div className="card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>Order Summary</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                            {cart.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                                    <span>{item.name} <span style={{ color: '#94A3B8' }}>x{item.quantity}</span></span>
                                    <span style={{ fontWeight: '500' }}>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ borderTop: '2px dashed #E2E8F0', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold' }}>
                            <span>Total</span>
                            <span>₹{total}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
