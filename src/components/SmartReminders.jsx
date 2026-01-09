import React, { useState, useEffect } from 'react';
import { Bell, Clock, Plus, Trash2 } from 'lucide-react';

export default function SmartReminders() {
    // Initialize from localStorage or default mock data
    const [reminders, setReminders] = useState(() => {
        const saved = localStorage.getItem('medireach_reminders');
        return saved ? JSON.parse(saved) : [
            { id: 1, name: 'Vitamin D', time: '09:00', days: 'Daily' },
            { id: 2, name: 'Antibiotics', time: '20:00', days: 'Daily' }
        ];
    });

    const [newReminder, setNewReminder] = useState({ name: '', time: '', days: 'Daily' });

    // Save to localStorage whenever reminders change
    useEffect(() => {
        localStorage.setItem('medireach_reminders', JSON.stringify(reminders));
    }, [reminders]);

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
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <Bell size={24} color="#F59E0B" />
                <h2 style={{ margin: 0 }}>Smart Pill Reminders</h2>
            </div>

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
}
