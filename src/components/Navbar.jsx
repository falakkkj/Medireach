import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Heart, User, LogOut, Globe } from 'lucide-react';

import logo from '../assets/logo.png';

export default function Navbar() {
    const { currentUser, logout } = useAuth();
    const { t, language, toggleLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate('/');
        } catch {
            console.error("Failed to log out");
        }
    }

    return (
        <nav style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            borderBottom: '1px solid rgba(0,0,0,0.05)'
        }}>
            <div className="container" style={{
                height: 'var(--header-height)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                <Link to="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1E3A8A'
                }}>
                    <img src={logo} alt="MediReach" style={{ height: '60px', objectFit: 'contain' }} />
                    <span>MediReach</span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'none', gap: '2rem', alignItems: 'center' }}>
                    <style>{`
            @media (min-width: 768px) {
              .desktop-menu { display: flex !important; }
              .mobile-toggle { display: none !important; }
            }
          `}</style>

                    <Link to="/healthcare" style={{ fontWeight: 500 }}>{t('nav.findCare')}</Link>
                    <Link to="/medicines" style={{ fontWeight: 500 }}>{t('nav.medicines')}</Link>
                    <Link to="/emergency" style={{ fontWeight: 500, color: 'var(--color-error)' }}>{t('nav.emergency')}</Link>

                    {/* Language Toggle */}
                    <button
                        onClick={toggleLanguage}
                        className="btn btn-secondary"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem', display: 'flex', gap: '0.4rem' }}
                        title="Switch Language"
                    >
                        <Globe size={16} />
                        {language === 'en' ? 'हिन्दी' : 'English'}
                    </button>

                    {currentUser ? (
                        <>
                            <Link to="/dashboard" style={{ fontWeight: 500 }}>{t('nav.dashboard')}</Link>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Link to="/profile" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                                    <User size={18} />
                                </Link>
                                <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                                    <LogOut size={18} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/signin" className="btn btn-secondary">{t('nav.signIn')}</Link>
                            <Link to="/signup" className="btn btn-primary">{t('nav.getStarted')}</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {/* Mobile Lang Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={toggleLanguage}
                        style={{ background: 'none', fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--color-primary)' }}
                    >
                        {language === 'en' ? 'HI' : 'EN'}
                    </button>
                    <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ background: 'none' }}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: 'var(--header-height)',
                    left: 0,
                    right: 0,
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    <Link to="/healthcare" onClick={() => setIsOpen(false)}>{t('nav.findCare')}</Link>
                    <Link to="/medicines" onClick={() => setIsOpen(false)}>{t('nav.medicines')}</Link>
                    <Link to="/emergency" onClick={() => setIsOpen(false)} style={{ color: 'var(--color-error)' }}>{t('nav.emergency')}</Link>
                    <div style={{ height: '1px', background: '#eee', margin: '0.5rem 0' }} />
                    {currentUser ? (
                        <>
                            <Link to="/dashboard" onClick={() => setIsOpen(false)}>{t('nav.dashboard')}</Link>
                            <Link to="/profile" onClick={() => setIsOpen(false)}>{t('nav.profile')}</Link>
                            <button onClick={() => { handleLogout(); setIsOpen(false); }} style={{ textAlign: 'left', background: 'none', fontSize: '1rem' }}>{t('nav.signOut')}</button>
                        </>
                    ) : (
                        <>
                            <Link to="/signin" className="btn btn-secondary" onClick={() => setIsOpen(false)} style={{ justifyContent: 'center' }}>{t('nav.signIn')}</Link>
                            <Link to="/signup" className="btn btn-primary" onClick={() => setIsOpen(false)} style={{ justifyContent: 'center' }}>{t('nav.getStarted')}</Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
}
