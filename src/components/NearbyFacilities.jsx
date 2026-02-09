
import React, { useState } from 'react';
import { useLocation } from '../context/LocationContext';
import { MapPin, Navigation, AlertTriangle, Search } from 'lucide-react';

export default function NearbyFacilities() {
    const {
        location,
        nearbyFacilities,
        loading,
        error,
        permissionStatus,
        requestLocation,
        setManualLocation
    } = useLocation();

    const [manualInput, setManualInput] = useState('');

    const handleManualSubmit = (e) => {
        e.preventDefault();
        if (manualInput.trim()) {
            setManualLocation(manualInput);
        }
    };

    if (loading) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{
                    width: '30px',
                    height: '30px',
                    border: '3px solid #E2E8F0',
                    borderTopColor: 'var(--color-primary)',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    margin: '0 auto 1rem'
                }} />
                <p style={{ color: '#64748B' }}>Finding your location and nearby services...</p>
                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (!location && permissionStatus === 'granted') {
        // Should catch cases where permission is granted but fetch failed or in progress
        return null;
    }

    /* Permission Denied or Not Asked - Show Prompt or Input */
    if (!location || permissionStatus === 'denied') {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '2rem', border: '1px dashed #FDA4AF', background: '#FFF1F2' }}>
                {error && (
                    <div style={{
                        color: '#BE123C',
                        marginBottom: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                    }}>
                        <AlertTriangle size={18} /> {error}
                    </div>
                )}

                <h3 style={{ color: '#881337', marginBottom: '0.5rem' }}>Location Access Needed</h3>
                <p style={{ color: '#9F1239', marginBottom: '1.5rem' }}>
                    We need your location to show nearby hospitals and pharmacies.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                    <button
                        onClick={requestLocation}
                        className="btn btn-primary"
                        style={{ background: '#BE123C', borderColor: '#BE123C' }}
                    >
                        <MapPin size={18} /> Use Current Location
                    </button>

                    <span style={{ color: '#9F1239', fontSize: '0.9rem' }}>— OR —</span>

                    <form onSubmit={handleManualSubmit} style={{ display: 'flex', width: '100%', maxWidth: '300px' }}>
                        <input
                            type="text"
                            placeholder="Enter city or zip code"
                            value={manualInput}
                            onChange={(e) => setManualInput(e.target.value)}
                            style={{
                                flex: 1,
                                padding: '0.5rem',
                                border: '1px solid #FDA4AF',
                                borderRight: 'none',
                                borderRadius: '6px 0 0 6px',
                                outline: 'none'
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                background: '#FFF',
                                border: '1px solid #FDA4AF',
                                borderLeft: 'none',
                                borderRadius: '0 6px 6px 0',
                                padding: '0 0.75rem',
                                cursor: 'pointer',
                                color: '#BE123C'
                            }}
                        >
                            <Search size={18} />
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    /* Location Found - Show Facilities */
    return (
        <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: 0 }}>Nearby Facilities</h2>
                <div style={{ fontSize: '0.9rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} /> {location.address.split(',')[0]}
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                {nearbyFacilities.map(facility => (
                    <div key={facility.id} className="card" style={{ padding: '1rem', borderTop: `4px solid ${facility.type === 'Hospital' ? 'var(--color-error)' : 'var(--color-secondary)'}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                            <span style={{
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                fontWeight: 'bold',
                                color: facility.type === 'Hospital' ? 'var(--color-error)' : 'var(--color-secondary)',
                                letterSpacing: '0.5px'
                            }}>
                                {facility.type}
                            </span>
                            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', background: '#F1F5F9', padding: '2px 8px', borderRadius: '12px' }}>
                                {facility.distance}
                            </span>
                        </div>

                        <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem 0' }}>{facility.name}</h3>
                        <p style={{ fontSize: '0.9rem', color: '#64748B', marginBottom: '1rem', height: '2.5rem', overflow: 'hidden' }}>
                            {facility.address}
                        </p>

                        <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${facility.lat},${facility.lng}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                            style={{
                                width: '100%',
                                justifyContent: 'center',
                                fontSize: '0.9rem',
                                color: 'var(--color-text)',
                                textDecoration: 'none'
                            }}
                        >
                            <Navigation size={16} /> Navigate
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
}
