import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, Truck, Phone, ChevronRight, Shield, Clock, Users, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import SmartReminders from '../components/SmartReminders';
import logo from '../assets/logo.png';

export default function Landing() {
    const { t } = useLanguage();
    const { currentUser } = useAuth();

    return (
        <div style={{ paddingTop: 'var(--header-height)' }}>
            {/* Hero Section */}
            <section style={{
                padding: '5rem 0 7rem',
                background: 'linear-gradient(135deg, var(--color-bg-light) 0%, #E0F2FE 100%)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }}>
                    {/* Responsive grid override inline or css */}
                    <style>{`
            @media (max-width: 900px) {
               .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
               .hero-btns { justify-content: center; }
            }
          `}</style>

                    <div className="hero-content">
                        <div style={{
                            display: 'inline-block',
                            padding: '0.5rem 1rem',
                            background: 'rgba(0, 166, 118, 0.1)',
                            color: 'var(--color-primary-dark)',
                            borderRadius: '50px',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            marginBottom: '1.5rem'
                        }}>
                            {t('hero.tag')}
                        </div>
                        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: '1.1', color: '#0F172A' }}>
                            {t('hero.title1')} <br />
                            <span style={{ color: 'var(--color-primary)' }}>{t('hero.title2')}</span>
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-light)', marginBottom: '2.5rem', maxWidth: '550px' }}>
                            {t('hero.desc')}
                        </p>
                        <div className="hero-btns" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <Link to="/signup" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                                {t('hero.btn.start')}
                            </Link>
                            <Link to="/medicines" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                                {t('hero.btn.order')}
                            </Link>
                        </div>
                    </div>

                    <div className="hero-image" style={{ position: 'relative' }}>
                        {/* Abstract shape or placeholder image */}
                        <div style={{
                            background: 'white',
                            borderRadius: '24px',
                            padding: '2rem',
                            boxShadow: 'var(--shadow-lg)',
                            position: 'relative',
                            zIndex: 2
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                <div style={{ background: '#DEF7EC', padding: '1rem', borderRadius: '50%' }}>
                                    <MapPin color="var(--color-primary)" size={32} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{t('hero.nearby')}</h3>
                                    <p style={{ margin: 0, color: '#64748B' }}>{t('hero.nearby.desc')}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                <div style={{ background: '#E0F2FE', padding: '1rem', borderRadius: '50%' }}>
                                    <Truck color="var(--color-secondary)" size={32} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{t('hero.delivery')}</h3>
                                    <p style={{ margin: 0, color: '#64748B' }}>{t('hero.delivery.desc')}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ background: '#FEE2E2', padding: '1rem', borderRadius: '50%' }}>
                                    <Phone color="var(--color-error)" size={32} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{t('hero.help')}</h3>
                                    <p style={{ margin: 0, color: '#64748B' }}>{t('hero.help.desc')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '6rem 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', color: '#0F172A' }}>{t('features.title')}</h2>
                        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)' }}>{t('features.subtitle')}</p>
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                        <FeatureCard
                            icon={<Search size={32} color="var(--color-primary)" />}
                            title={t('features.care.title')}
                            desc={t('features.care.desc')}
                        />
                        <FeatureCard
                            icon={<Truck size={32} color="var(--color-secondary)" />}
                            title={t('features.meds.title')}
                            desc={t('features.meds.desc')}
                        />
                        <FeatureCard
                            icon={<Phone size={32} color="var(--color-error)" />}
                            title={t('features.emergency.title')}
                            desc={t('features.emergency.desc')}
                        />
                    </div>
                </div>
            </section>



            {/* Daily Smart Reminders Section */}
            <section style={{ padding: '6rem 0', background: '#F8FAFC' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#0F172A' }}>Daily Health Reminders</h2>
                        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)' }}>Never miss a dose again. Manage your medication schedule right here.</p>
                    </div>

                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        {currentUser ? (
                            <SmartReminders />
                        ) : (
                            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                                <div style={{ background: '#F0FDFA', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                    <Clock size={40} color="var(--color-primary)" />
                                </div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Track Your Medicines</h3>
                                <p style={{ color: '#64748B', marginBottom: '2rem' }}>Sign in to create personalized pill reminders and get notified on time.</p>
                                <Link to="/signin" className="btn btn-primary">Login to Set Reminders</Link>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '6rem 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>{t('why.title')}</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <Benefit title={t('why.1.title')} desc={t('why.1.desc')} />
                            <Benefit title={t('why.2.title')} desc={t('why.2.desc')} />
                            <Benefit title={t('why.3.title')} desc={t('why.3.desc')} />
                        </div>
                    </div>
                    <div style={{
                        background: 'var(--color-primary)',
                        borderRadius: '24px',
                        padding: '3rem',
                        color: 'white',
                        textAlign: 'center'
                    }}>
                        <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>10k+</h3>
                        <p style={{ opacity: 0.9, marginBottom: '2rem' }}>{t('why.stat.users')}</p>
                        <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>500+</h3>
                        <p style={{ opacity: 0.9, marginBottom: '2rem' }}>{t('why.stat.hospitals')}</p>
                        <h3 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>15m</h3>
                        <p style={{ opacity: 0.9 }}>{t('why.stat.time')}</p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: '6rem 0', background: 'var(--color-secondary)', color: 'white', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{t('cta.title')}</h2>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', opacity: 0.9 }}>{t('cta.desc')}</p>
                    <Link to="/signup" className="btn" style={{
                        backgroundColor: 'white',
                        color: 'var(--color-secondary)',
                        padding: '1rem 2.5rem',
                        fontSize: '1.2rem'
                    }}>
                        {t('cta.btn')}
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ background: '#0F172A', color: '#94A3B8', padding: '4rem 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white', fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>
                            <img src={logo} alt="MediReach" style={{ height: '50px', background: 'white', borderRadius: '4px' }} />
                            MediReach
                        </div>
                        <p>{t('footer.tagline')}</p>
                    </div>
                    <div>
                        <h4 style={{ color: 'white', marginBottom: '1rem' }}>{t('footer.platform')}</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li><Link to="/about">{t('footer.about')}</Link></li>
                            <li><Link to="/features">{t('footer.features')}</Link></li>
                            <li><Link to="/healthcare">{t('footer.doctors')}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ color: 'white', marginBottom: '1rem' }}>{t('footer.support')}</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li><Link to="/contact">{t('footer.contact')}</Link></li>
                            <li><Link to="/faq">{t('footer.faq')}</Link></li>
                            <li><Link to="/privacy">{t('footer.privacy')}</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="container" style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #1E293B', textAlign: 'center' }}>
                    &copy; 2026 {t('footer.rights')}
                </div>
            </footer >
        </div >
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="card" style={{ padding: '2rem', borderTop: '4px solid var(--color-primary)' }}>
            <div style={{ marginBottom: '1.5rem' }}>{icon}</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'var(--color-text-light)' }}>{desc}</p>
        </div>
    );
}

function Step({ number, title, desc }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ fontSize: '3rem', fontWeight: '700', color: '#E2E8F0' }}>{number}</div>
            <h3 style={{ fontSize: '1.5rem' }}>{title}</h3>
            <p style={{ color: 'var(--color-text-light)' }}>{desc}</p>
        </div>
    );
}

function Benefit({ title, desc }) {
    return (
        <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ background: '#E0F2FE', padding: '0.25rem', borderRadius: '50%', height: 'fit-content' }}>
                <ChevronRight color="var(--color-secondary)" size={20} />
            </div>
            <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{title}</h4>
                <p style={{ color: 'var(--color-text-light)' }}>{desc}</p>
            </div>
        </div>
    );
}
