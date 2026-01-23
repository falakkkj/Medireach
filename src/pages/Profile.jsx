import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Activity, FileText, Settings, LogOut, Heart, Calendar, ArrowLeft, Save, MapPin, Clock, Bell, Trash2, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { hospitals } from '../data/mockData'; // Reuse for saved hospitals
import SmartReminders from '../components/SmartReminders';

// --- SUB-COMPONENTS Defined Outside to Prevent Re-renders ---

const Overview = ({ userData, setActiveTab }) => (
    <div className="animate-fade-in">
        {/* Health Stats */}
        <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--color-secondary)' }}>Health Vitals</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                <div style={{ padding: '1rem', background: '#F0FDFA', borderRadius: 'var(--radius-sm)' }}>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>Blood Group</p>
                    <strong style={{ fontSize: '1.25rem', color: 'var(--color-primary-dark)' }}>{userData.bloodGroup}</strong>
                </div>
                <div style={{ padding: '1rem', background: '#F0FDFA', borderRadius: 'var(--radius-sm)' }}>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>Height</p>
                    <strong style={{ fontSize: '1.25rem', color: 'var(--color-primary-dark)' }}>{userData.height} cm</strong>
                </div>
                <div style={{ padding: '1rem', background: '#F0FDFA', borderRadius: 'var(--radius-sm)' }}>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>Weight</p>
                    <strong style={{ fontSize: '1.25rem', color: 'var(--color-primary-dark)' }}>{userData.weight} kg</strong>
                </div>
                <div style={{ padding: '1rem', background: '#FFF7ED', borderRadius: 'var(--radius-sm)' }}>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>Age</p>
                    <strong style={{ fontSize: '1.1rem', color: '#C2410C' }}>{userData.age} Yrs</strong>
                </div>
            </div>
        </div>

        {/* Quick Actions List */}
        <div className="card">
            <h2 style={{ fontSize: '1.4rem', color: 'var(--color-secondary)' }}>Menu</h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                <li onClick={() => setActiveTab('edit')} style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderBottom: '1px solid #F1F5F9', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={18} color="var(--color-primary)" /> Edit Profile</span>
                    <span style={{ color: '#CBD5E1' }}>›</span>
                </li>
                <li onClick={() => setActiveTab('saved')} style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderBottom: '1px solid #F1F5F9', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Heart size={18} color="#EF4444" /> Saved Hospitals</span>
                    <span style={{ color: '#CBD5E1' }}>›</span>
                </li>
                <li onClick={() => setActiveTab('reminders')} style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderBottom: '1px solid #F1F5F9', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Bell size={18} color="#F59E0B" /> Smart Reminders</span>
                    <span style={{ color: '#CBD5E1' }}>›</span>
                </li>
                <li onClick={() => setActiveTab('appointments')} style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderBottom: '1px solid #F1F5F9', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={18} color="#3B82F6" /> Appointments</span>
                    <span style={{ color: '#CBD5E1' }}>›</span>
                </li>
                <li onClick={() => alert("Settings coming soon!")} style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Settings size={18} color="#64748B" /> App Settings</span>
                    <span style={{ color: '#CBD5E1' }}>›</span>
                </li>
            </ul>
        </div>
    </div>
);

const EditProfile = ({ userData, setUserData, handleSaveProfile }) => (
    <div className="card animate-slide-up">
        <h2 style={{ marginBottom: '1.5rem' }}>Edit Profile</h2>
        <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Full Name</label>
                <input type="text" value={userData.name} onChange={e => setUserData({ ...userData, name: e.target.value })} />
            </div>
            <div>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Email</label>
                <input type="email" value={userData.email} disabled style={{ background: '#F1F5F9', cursor: 'not-allowed' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Height (cm)</label>
                    <input type="number" value={userData.height} onChange={e => setUserData({ ...userData, height: e.target.value })} />
                </div>
                <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Weight (kg)</label>
                    <input type="number" value={userData.weight} onChange={e => setUserData({ ...userData, weight: e.target.value })} />
                </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Blood Group</label>
                    <select value={userData.bloodGroup} onChange={e => setUserData({ ...userData, bloodGroup: e.target.value })}>
                        <option>O+</option><option>A+</option><option>B+</option><option>AB+</option><option>O-</option>
                    </select>
                </div>
                <div>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Age</label>
                    <input type="number" value={userData.age} onChange={e => setUserData({ ...userData, age: e.target.value })} />
                </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', justifyContent: 'center' }}>
                <Save size={18} /> Save Changes
            </button>
        </form>
    </div>
);

const Appointments = ({ appointments }) => (
    <div className="animate-slide-up">
        <h2 style={{ marginBottom: '1.5rem', paddingLeft: '0.5rem' }}>My Appointments</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {appointments.map(apt => (
                <div key={apt.id} className="card" style={{ display: 'flex', gap: '1rem', borderLeft: `4px solid ${apt.color === 'blue' ? '#3B82F6' : '#10B981'}` }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 1rem', borderRight: '1px solid #E2E8F0' }}>
                        <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{apt.date.split('-')[2]}</span>
                        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#94A3B8' }}>Mar</span>
                    </div>
                    <div style={{ flex: 1 }}>
                        <h4 style={{ margin: 0 }}>{apt.type}</h4>
                        <p style={{ color: 'var(--color-primary-dark)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{apt.doctor}</p>
                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#64748B' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {apt.time}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: apt.status === 'Upcoming' ? '#D97706' : '#10B981', fontWeight: 600 }}>{apt.status}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const SavedHospitals = () => (
    <div className="animate-slide-up">
        <h2 style={{ marginBottom: '1.5rem', paddingLeft: '0.5rem' }}>Saved Hospitals</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {hospitals.slice(0, 3).map(item => (
                <div key={item.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                    <div style={{ padding: '1rem' }}>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.name}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748B', fontSize: '0.85rem', marginBottom: '1rem' }}>
                            <MapPin size={14} /> {item.address}
                        </div>
                        <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.9rem', padding: '0.5rem' }}>View Details</button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const Reminders = ({ reminders, setReminders }) => {
    const [newReminder, setNewReminder] = useState({ name: '', time: '', days: 'Daily' });

    const addReminder = (e) => {
        e.preventDefault();
        if (!newReminder.name || !newReminder.time) return;
        setReminders([...reminders, { id: Date.now(), ...newReminder }]);
        setNewReminder({ name: '', time: '', days: 'Daily' });
    };

    const deleteReminder = (id) => {
        setReminders(reminders.filter(r => r.id !== id));
    };

    return (
        <div className="animate-slide-up">
            <h2 style={{ marginBottom: '1.5rem', paddingLeft: '0.5rem' }}>Smart Pill Reminders 🔔</h2>

            {/* Add Reminder Form */}
            <div className="card" style={{ marginBottom: '2rem', background: '#F0FDFA', border: '1px solid #CCFBF1' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#0F766E' }}>Add New Reminder</h3>
                <form onSubmit={addReminder} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                    <input
                        type="text"
                        placeholder="Medicine Name (e.g. Vitamin C)"
                        value={newReminder.name}
                        onChange={e => setNewReminder({ ...newReminder, name: e.target.value })}
                    />
                    <input
                        type="time"
                        value={newReminder.time}
                        onChange={e => setNewReminder({ ...newReminder, time: e.target.value })}
                    />
                    <select value={newReminder.days} onChange={e => setNewReminder({ ...newReminder, days: e.target.value })}>
                        <option>Daily</option>
                        <option>Weekdays</option>
                        <option>Weekends</option>
                    </select>
                    <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                        <Plus size={18} /> Add
                    </button>
                </form>
            </div>

            {/* Reminders List */}
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                {reminders.map(item => (
                    <div key={item.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid var(--color-primary)' }}>
                        <div>
                            <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{item.name}</h4>
                            <div style={{ display: 'flex', gap: '1rem', color: '#64748B', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {item.time}</span>
                                <span style={{ background: '#E2E8F0', padding: '0 0.5rem', borderRadius: '4px', fontSize: '0.75rem' }}>{item.days}</span>
                            </div>
                        </div>
                        <button onClick={() => deleteReminder(item.id)} style={{ color: '#EF4444', background: '#FEF2F2', padding: '0.5rem', borderRadius: '50%' }}>
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>

            {reminders.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#94A3B8' }}>
                    <Bell size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                    <p>No reminders set. Stay healthy by tracking your meds!</p>
                </div>
            )}
        </div>
    );
};

export default function Profile() {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview'); // overview, edit, appointments, saved, settings

    // Mock Data
    const [userData, setUserData] = useState({
        name: 'User',
        email: currentUser?.email,
        phone: '+91 98765 43210',
        bloodGroup: 'O+',
        age: 28,
        height: 175,
        weight: 70
    });

    const [appointments, setAppointments] = useState([
        { id: 1, doctor: "Dr. Sarah Smith", type: "General Checkup", date: "2024-03-15", time: "10:00 AM", status: "Upcoming", color: "blue" },
        { id: 2, doctor: "Dr. Ankit Patel", type: "Dental Cleaning", date: "2024-03-10", time: "02:00 PM", status: "Completed", color: "green" }
    ]);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/signin');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();
        alert("Profile Saved Successfully! ✅");
        setActiveTab('overview');
    };

    return (
        <div className="container" style={{ paddingTop: 'calc(var(--header-height) + 2rem)', paddingBottom: '3rem' }}>

            {/* Dynamic Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                {activeTab !== 'overview' && (
                    <button onClick={() => setActiveTab('overview')} style={{ background: 'white', padding: '0.5rem', borderRadius: '50%', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowLeft size={20} />
                    </button>
                )}

                {activeTab === 'overview' && (
                    <div className="card profile-header" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
                        <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0 }}>
                            <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{userData.name.charAt(0)}</span>
                        </div>
                        <div style={{ flex: 1 }}>
                            <h1 style={{ marginBottom: '0.25rem', fontSize: '1.75rem', color: 'var(--color-text-main)' }}>{userData.name}</h1>
                            <span style={{ color: 'var(--color-text-light)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Mail size={14} /> {userData.email}
                            </span>
                        </div>
                        <button onClick={handleLogout} className="btn" style={{ color: '#EF4444', background: '#FEF2F2', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                            <LogOut size={16} /> Logout
                        </button>

                        <style>{`
                            @media (max-width: 640px) {
                                .profile-header {
                                    flex-direction: column;
                                    text-align: center;
                                    gap: 1rem !important;
                                }
                                .profile-header h1 {
                                    font-size: 1.5rem !important;
                                }
                                .profile-header span {
                                    justify-content: center;
                                }
                            }
                        `}</style>
                    </div>
                )}
            </div>

            {/* Content Area */}
            {activeTab === 'overview' && <Overview userData={userData} setActiveTab={setActiveTab} />}
            {activeTab === 'edit' && <EditProfile userData={userData} setUserData={setUserData} handleSaveProfile={handleSaveProfile} />}
            {activeTab === 'appointments' && <Appointments appointments={appointments} />}
            {activeTab === 'saved' && <SavedHospitals />}
            {activeTab === 'reminders' && <SmartReminders />}

        </div>
    );
}
