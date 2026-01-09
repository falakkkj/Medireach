import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, Truck, Phone, ChevronRight } from 'lucide-react';

export default function Dashboard() {
    const { currentUser } = useAuth();

    return (
        <div className="container" style={{ paddingTop: 'calc(var(--header-height) + 2rem)', paddingBottom: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back,</h1>
                <p style={{ color: 'var(--color-text-light)' }}>{currentUser?.email}</p>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

                {/* Quick Access Cards */}
                <Link to="/healthcare" className="card" style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderLeft: '4px solid var(--color-primary)',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    color: 'inherit'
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

                <Link to="/medicines" className="card" style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderLeft: '4px solid var(--color-secondary)',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    color: 'inherit'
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

                <Link to="/emergency" className="card" style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderLeft: '4px solid var(--color-error)',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    color: 'inherit'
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

            <div style={{ marginTop: '3rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Recent Activity</h2>
                <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    <p>No recent orders or searches found.</p>
                    <Link to="/medicines" className="btn btn-secondary" style={{ marginTop: '1rem' }}>Start Ordering</Link>
                </div>
            </div>
        </div>
    );
}
