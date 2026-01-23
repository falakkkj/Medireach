import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import NearbyFacilities from '../components/NearbyFacilities';
import PrescriptionUpload from '../components/PrescriptionUpload';
import { MapPin, Truck, Phone, ChevronRight, Plus, X } from 'lucide-react';

export default function Dashboard() {
    const { currentUser } = useAuth();
    const { location } = useLocation();
    const [showUpload, setShowUpload] = useState(false);

    return (
        <div className="container" style={{ paddingTop: 'calc(var(--header-height) + 2rem)', paddingBottom: '6rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back,</h1>
                <p style={{ color: 'var(--color-text-light)' }}>{currentUser?.email}</p>
                {location && <p style={{ fontSize: '0.9rem', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.5rem' }}><MapPin size={14} /> {location.address.split(',')[0]}</p>}
            </div>

            {/* Quick Actions Grid */}
            <div className="dashboard-grid">

                {/* Healthcare / Nearby */}
                <Link to="/healthcare" className="card" style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    borderLeft: '4px solid var(--color-primary)', textDecoration: 'none', color: 'inherit'
                }}>
                    <div>
                        <div style={{ background: '#DEF7EC', width: 'fit-content', padding: '0.75rem', borderRadius: '12px', marginBottom: '1rem' }}>
                            <MapPin color="var(--color-primary)" size={24} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem' }}>Find Nearby Care</h3>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>Locate the closest hospitals and clinics.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: '600', marginTop: '1.5rem' }}>
                        Search Now <ChevronRight size={16} />
                    </div>
                </Link>

                {/* Medicines */}
                <Link to="/medicines" className="card" style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    borderLeft: '4px solid var(--color-secondary)', textDecoration: 'none', color: 'inherit'
                }}>
                    <div>
                        <div style={{ background: '#E0F2FE', width: 'fit-content', padding: '0.75rem', borderRadius: '12px', marginBottom: '1rem' }}>
                            <Truck color="var(--color-secondary)" size={24} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem' }}>Order Medicines</h3>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>Prescriptions and OTC delivered to you.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-secondary)', fontWeight: '600', marginTop: '1.5rem' }}>
                        Order Now <ChevronRight size={16} />
                    </div>
                </Link>

                {/* Emergency */}
                <Link to="/emergency" className="card" style={{
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    borderLeft: '4px solid var(--color-error)', textDecoration: 'none', color: 'inherit'
                }}>
                    <div>
                        <div style={{ background: '#FEE2E2', width: 'fit-content', padding: '0.75rem', borderRadius: '12px', marginBottom: '1rem' }}>
                            <Phone color="var(--color-error)" size={24} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem' }}>Emergency Help</h3>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>Immediate ambulance and emergency contacts.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-error)', fontWeight: '600', marginTop: '1.5rem' }}>
                        Get Help <ChevronRight size={16} />
                    </div>
                </Link>
            </div>

            {/* Nearby Facilities Section */}
            <NearbyFacilities />

            {/* Upload Prescription Modal/Overlay */}
            {showUpload && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', pading: '1rem'
                }} onClick={() => setShowUpload(false)}>
                    <div style={{
                        background: 'white', padding: '2rem', borderRadius: '16px',
                        width: '100%', maxWidth: '500px', position: 'relative', margin: '1rem'
                    }} onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setShowUpload(false)}
                            style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#64748B' }}
                        >
                            <X size={24} />
                        </button>
                        <PrescriptionUpload onVerificationComplete={(res) => console.log(res)} />
                    </div>
                </div>
            )}

            <button
                onClick={() => setShowUpload(true)}
                title="Upload Prescription"
                style={{
                    position: 'fixed', bottom: '7rem', right: '1.5rem',
                    width: '72px', height: '72px', borderRadius: '50%',
                    background: 'var(--color-secondary)', color: 'white',
                    border: 'none', boxShadow: '0 6px 16px rgba(6, 182, 212, 0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', zIndex: 900,
                    transition: 'transform 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
                <Plus size={36} />
            </button>
        </div>
    );
}
