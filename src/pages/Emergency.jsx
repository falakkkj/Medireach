import React, { useState } from 'react';
import { Phone, AlertTriangle, Shield, MapPin } from 'lucide-react';

export default function Emergency() {
    const [sosActive, setSosActive] = useState(false);

    const handleSOS = () => {
        setSosActive(true);
        // Simulate API call
        setTimeout(() => {
            alert("🚨 EMERGENCY ALERT SENT! \n\nAmbulance dispatched to your location.\nNearby hospitals have been notified.");
            setSosActive(false);
        }, 2000);
    };

    return (
        <div className="container" style={{ paddingTop: 'calc(var(--header-height) + 2rem)', paddingBottom: '2rem' }}>
            <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
                <AlertTriangle size={64} color="var(--color-error)" style={{ marginBottom: '1rem' }} />
                <h1 style={{ fontSize: '3rem', color: 'var(--color-error)', marginBottom: '1rem' }}>Emergency Help</h1>
                <p style={{ fontSize: '1.2rem', color: '#64748B', marginBottom: '3rem' }}>
                    Press the button below to instantly call an ambulance and notify your emergency contacts.
                </p>

                <button
                    onClick={handleSOS}
                    style={{
                        width: '250px',
                        height: '250px',
                        borderRadius: '50%',
                        background: sosActive ? '#7F1D1D' : '#DC2626', // Red 900 (Active) / Red 600 (Idle) - Much stronger
                        color: 'white',
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        boxShadow: '0 0 0 15px rgba(239, 68, 68, 0.2), 0 0 0 30px rgba(239, 68, 68, 0.1)',
                        animation: sosActive ? 'pulse 1s infinite' : 'none',
                        marginBottom: '4rem',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    {sosActive ? 'SENDING...' : 'SOS'}
                </button>

                <style>{`
            @keyframes pulse {
               0% { transform: scale(1); }
               50% { transform: scale(1.05); }
               100% { transform: scale(1); }
            }
          `}</style>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                <div className="card" style={{ borderLeft: '4px solid #F59E0B' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Shield size={24} color="#F59E0B" /> Police Control Room</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '1rem 0' }}>100</p>
                    <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>Call Now</button>
                </div>
                <div className="card" style={{ borderLeft: '4px solid var(--color-error)' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Phone size={24} color="var(--color-error)" /> Ambulance</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '1rem 0' }}>102</p>
                    <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>Call Now</button>
                </div>
                <div className="card" style={{ borderLeft: '4px solid var(--color-primary)' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={24} color="var(--color-primary)" /> Share Location</h3>
                    <p style={{ fontSize: '0.9rem', color: '#64748B', margin: '1rem 0' }}>Share your live location with trusted contacts.</p>
                    <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Share Location</button>
                </div>
            </div>
        </div>
    );
}
