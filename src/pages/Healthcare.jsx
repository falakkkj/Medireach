import React, { useState, useEffect } from 'react';
import { hospitals } from '../data/mockData';
import { MapPin, Star, Search, Filter, Video, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Healthcare() {
    const [searchTerm, setSearchTerm] = useState('');
    const [location, setLocation] = useState('');
    const [loadingLoc, setLoadingLoc] = useState(false);
    const [filter, setFilter] = useState('All');
    const [items, setItems] = useState([]); // Local state for items
    const { t } = useLanguage();

    // Initialize data
    useEffect(() => {
        setItems(hospitals);
    }, []);

    const handleLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        setLoadingLoc(true);
        navigator.geolocation.getCurrentPosition(async (position) => {
            const { latitude, longitude } = position.coords;
            try {
                // Free Reverse Geocoding via OpenStreetMap (Nominatim)
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                const data = await response.json();

                const city = data.address.city || data.address.town || data.address.suburb || "Current Location";
                setLocation(city);

                // SIMULATE FILTERING BY NEARBY LOCATION
                // In a real app, this would be an API call: /api/doctors?lat=...&lng=...
                // Here we randomly re-assign distances to look "nearby"
                const nearbyItems = hospitals.map(item => ({
                    ...item,
                    distance: (Math.random() * 5 + 0.2).toFixed(1) + ' km', // Random close distance
                    isOnline: Math.random() > 0.3 // 70% chance of online consult
                })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

                setItems(nearbyItems);

            } catch (error) {
                console.error("Error fetching location:", error);
                alert("Could not detect exact address, but showing nearby results based on coords.");

                // Fallback simulation even if reverse geocode fails
                const nearbyItems = hospitals.map(item => ({
                    ...item,
                    distance: (Math.random() * 5 + 0.2).toFixed(1) + ' km',
                    isOnline: Math.random() > 0.3
                })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
                setItems(nearbyItems);

            } finally {
                setLoadingLoc(false);
            }
        }, () => {
            alert("Unable to retrieve your location. Please allow location access.");
            setLoadingLoc(false);
        });
    };

    const filteredItems = items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
            item.address.toLowerCase().includes(searchTerm.toLowerCase());

        // Strict filter if location is manually typed?? No, let's keep it loose for MVP.

        const matchesFilter = filter === 'All' || item.type === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="container" style={{ paddingTop: 'calc(var(--header-height) + 2rem)', paddingBottom: '2rem' }}>

            {/* Header & Search */}
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ marginBottom: '1rem' }}>Find Healthcare Near You</h1>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>

                    {/* Location Input with Auto-Detect */}
                    <div style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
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
                                justifyContent: 'center',
                                padding: '4px'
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
                            placeholder="City or Zip..."
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            style={{ width: '100%', paddingRight: '45px' }}
                        />
                        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                    </div>

                    <div style={{ flex: 2, position: 'relative', minWidth: '250px' }}>
                        <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                        <input
                            type="text"
                            placeholder="Search hospitals, doctors, specialties..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: '3rem', width: '100%' }}
                        />
                    </div>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        style={{ width: 'auto', minWidth: '150px' }}
                    >
                        <option value="All">All Types</option>
                        <option value="Hospital">Hospitals</option>
                        <option value="Clinic">Clinics</option>
                        <option value="Specialist">Specialists</option>
                        <option value="Emergency Center">Emergency</option>
                    </select>
                </div>
            </div>

            {/* Results Grid */}
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {filteredItems.map(item => (
                    <div key={item.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                        <div style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: 0 }}>{item.name}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#FEF08A', padding: '2px 6px', borderRadius: '4px', fontSize: '0.875rem', fontWeight: '600' }}>
                                    <Star size={14} fill="#CA8A04" color="#CA8A04" /> {item.rating}
                                </div>
                            </div>

                            <p style={{ color: 'var(--color-primary)', fontWeight: '500', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.type}</p>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748B', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                <MapPin size={16} /> {item.address} ({item.distance})
                            </div>

                            {/* Consultation Badges */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                {item.isOnline !== false && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#DCFCE7', color: '#166534', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                        <Video size={14} /> Online
                                    </div>
                                )}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#DBEAFE', color: '#1E40AF', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                    <Users size={14} /> Visit Clinic
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                                {item.specialties.map(s => (
                                    <span key={s} style={{ background: '#F1F5F9', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', color: '#475569' }}>{s}</span>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                                    Profile
                                </button>
                                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                                    Book
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredItems.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#94A3B8' }}>
                    <Search size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <p>No healthcare centers found matching your search.</p>
                </div>
            )}
        </div>
    );
}
