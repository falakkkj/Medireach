import React, { useState } from 'react';
import { medicines } from '../data/mockData';
import { ShoppingCart, Plus, Minus, Trash2, MapPin, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Medicines() {
    const { cart, addToCart, removeFromCart, updateQuantity, total, clearCart } = useCart();
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [selectedStore, setSelectedStore] = useState(null);
    const [location, setLocation] = useState('');
    const [loadingLoc, setLoadingLoc] = useState(false);

    const navigate = useNavigate();

    const handleLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        setLoadingLoc(true);
        navigator.geolocation.getCurrentPosition(async (position) => {
            const { latitude, longitude } = position.coords;
            try {
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                const data = await response.json();
                const city = data.address.city || data.address.town || data.address.suburb || "Current Location";
                setLocation(city);
            } catch (error) {
                console.error("Error fetching location:", error);
                alert("Could not detect location.");
            } finally {
                setLoadingLoc(false);
            }
        }, () => {
            alert("Unable to retrieve location.");
            setLoadingLoc(false);
        });
    };

    // Mock nearby stores with dynamic location
    const stores = [
        { id: 101, name: `Apollo Pharmacy${location ? ' - ' + location : ''}`, distance: "0.8 km", rating: 4.5 },
        { id: 102, name: `MedPlus Chemist${location ? ' - ' + location : ''}`, distance: "1.2 km", rating: 4.2 },
        { id: 103, name: `Wellness Forever${location ? ' - ' + location : ''}`, distance: "2.5 km", rating: 4.8 },
    ];

    const handleCheckout = () => {
        if (cart.length === 0) return;
        navigate('/checkout');
    };

    return (
        <div className="container" style={{ paddingTop: 'calc(var(--header-height) + 2rem)', paddingBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 style={{ margin: 0 }}>Order Medicines</h1>

                {/* Location Detection */}
                <div style={{ position: 'relative', minWidth: '250px' }}>
                    <button
                        onClick={handleLocation}
                        style={{
                            position: 'absolute',
                            right: '12px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            border: 'none',
                            background: 'none',
                            cursor: 'pointer',
                            color: 'var(--color-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        title="Detect my location"
                    >
                        {loadingLoc ? (
                            <div style={{ width: 16, height: 16, border: '2px solid #ccc', borderTopColor: 'var(--color-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                        ) : (
                            <MapPin size={20} />
                        )}
                    </button>
                    <input
                        type="text"
                        placeholder="Detect Delivery Location..."
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        style={{ width: '100%', paddingRight: '45px', paddingLeft: '1rem', paddingTop: '0.8rem', paddingBottom: '0.8rem', borderRadius: '50px', border: '1px solid #CBD5E1' }}
                    />
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            </div>

            {/* Nearby Stores Selection */}
            <div style={{ marginBottom: '3rem' }}>
                <h3 style={{ fontSize: '1.2rem', color: '#64748B', marginBottom: '1rem' }}>Select a nearby store for faster delivery:</h3>
                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
                    {stores.map(store => (
                        <div
                            key={store.id}
                            onClick={() => setSelectedStore(store)}
                            style={{
                                border: selectedStore?.id === store.id ? '2px solid var(--color-primary)' : '1px solid #E2E8F0',
                                borderRadius: '12px',
                                padding: '1rem',
                                minWidth: '200px',
                                cursor: 'pointer',
                                background: selectedStore?.id === store.id ? '#F0FDFA' : 'white',
                                transition: 'all 0.2s'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <Store size={20} color={selectedStore?.id === store.id ? 'var(--color-primary)' : '#64748B'} />
                                <span style={{ fontWeight: 'bold', color: selectedStore?.id === store.id ? 'var(--color-primary)' : '#0F172A' }}>{store.name}</span>
                            </div>
                            <div style={{ fontSize: '0.9rem', color: '#64748B', display: 'flex', justifyContent: 'space-between' }}>
                                <span>{store.distance}</span>
                                <span>⭐ {store.rating}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                {/* Mobile: Stack items */}
                <style>{`
           @media (max-width: 900px) {
             .container > div { grid-template-columns: 1fr !important; }
           }
        `}</style>

                {/* Product List */}
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', alignContent: 'start' }}>
                    {medicines.map(item => (
                        <div key={item.id} className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <img src={item.image} alt={item.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                            <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ marginBottom: 'auto' }}>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.category}</span>
                                    <h3 style={{ fontSize: '1.1rem', margin: '0.25rem 0' }}>{item.name}</h3>
                                    <p style={{ fontSize: '0.9rem', color: '#64748B', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.description}</p>
                                </div>

                                {/* Delivery Info */}
                                <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <MapPin size={12} />
                                    {selectedStore
                                        ? `Available at ${selectedStore.name}`
                                        : 'Available near you'}
                                </div>

                                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>₹{item.price}</span>
                                    <button onClick={() => addToCart(item)} className="btn btn-primary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                                        <Plus size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Cart Sidebar */}
                <div>
                    <div className="card" style={{ position: 'sticky', top: 'calc(var(--header-height) + 1rem)' }}>
                        <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <ShoppingCart /> Your Cart
                        </h2>
                        <div style={{ height: '1px', background: '#E2E8F0', margin: '1rem 0' }} />

                        {cart.length === 0 ? (
                            <p style={{ color: '#94A3B8', textAlign: 'center', padding: '2rem 0' }}>Your cart is empty.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {cart.map(item => (
                                    <div key={item.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                        <img src={item.image} style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ fontSize: '1rem', margin: 0 }}>{item.name}</h4>
                                            <p style={{ fontSize: '0.9rem', color: '#64748B' }}>₹{item.price * item.quantity}</p>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#F1F5F9', borderRadius: '4px' }}>
                                            <button onClick={() => updateQuantity(item.id, -1)} style={{ padding: '4px', background: 'none' }}><Minus size={14} /></button>
                                            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, 1)} style={{ padding: '4px', background: 'none' }}><Plus size={14} /></button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--color-error)', background: 'none' }}><Trash2 size={18} /></button>
                                    </div>
                                ))}

                                <div style={{ height: '1px', background: '#E2E8F0', margin: '1rem 0' }} />
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                    <span>Total:</span>
                                    <span>₹{total}</span>
                                </div>

                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
                                    onClick={handleCheckout}
                                    disabled={orderPlaced}
                                >
                                    {orderPlaced ? 'Processing...' : 'Checkout Now'}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
