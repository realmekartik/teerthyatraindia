import React, { useState } from 'react';
import { useApp } from './AppContext';
import { Landmark, ShieldAlert, BookOpen, User, Phone, CheckCircle, Languages, Globe } from 'lucide-react';

// Secure Admin Login Portal with un-highlighted styling fields
function AdminLoginModal() {
  const { userRole, setUserRole, setCurrentTab } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'teerthyatrainfo.in' && password === 'Ayushmba77889900') {
      setUserRole('admin');
      setCurrentTab('admin-panel');
      setShowModal(false);
      setEmail('');
      setPassword('');
      setErrorMsg('');
    } else {
      setErrorMsg('Invalid admin credentials. Access Denied.');
    }
  };

  return (
    <>
      <button 
        onClick={() => {
          if (userRole === 'admin') {
            setUserRole('visitor');
            setCurrentTab('home');
          } else {
            setShowModal(true);
          }
        }}
        style={{
          background: userRole === 'admin' ? '#dc2626' : 'rgba(255, 255, 255, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          color: '#ffea9f',
          padding: '0.4rem 0.8rem',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '0.8rem',
          fontWeight: '600'
        }}
      >
        {userRole === 'admin' ? 'Logout Admin' : 'Admin Login'}
      </button>

      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999
        }}>
          <div style={{
            background: '#1d1712',
            padding: '2rem',
            borderRadius: '8px',
            width: '100%',
            maxWidth: '380px',
            border: '1px solid #3d3127'
          }}>
            <h3 style={{ color: '#ffea9f', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)', textAlign: 'center' }}>Admin Login Portal</h3>
            
            {errorMsg && (
              <p style={{ color: '#f87171', fontSize: '0.8rem', textAlign: 'center', marginBottom: '0.8rem' }}>
                {errorMsg}
              </p>
            )}

            {/* Standard non-highlighted login forms preventing browser autocompletion */}
            <form onSubmit={handleLogin} autoComplete="off" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <input 
                  type="text" 
                  name="admin_login_user_field"
                  id="admin_user_field_temp"
                  autoComplete="off"
                  placeholder="Admin Email"
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    background: 'none',
                    border: '1px solid #3d3127',
                    borderRadius: '4px',
                    color: '#fff',
                    outline: 'none'
                  }}
                />
              </div>
              <div>
                <input 
                  type="password" 
                  name="admin_login_pass_field"
                  id="admin_pass_field_temp"
                  autoComplete="new-password"
                  placeholder="Password"
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    background: 'none',
                    border: '1px solid #3d3127',
                    borderRadius: '4px',
                    color: '#fff',
                    outline: 'none'
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button type="submit" className="btn-saffron" style={{ flex: 1, padding: '0.5rem 0' }}>Log In</button>
                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: '#3d3127', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default function Navbar() {
  const { currentTab, setCurrentTab, userRole, setUserRole, currentUser, setCurrentUser, language, setLanguage } = useApp();

  const handleRoleChange = (e) => {
    const role = e.target.value;
    setUserRole(role);
    if (role === 'admin') {
      setCurrentTab('admin-panel');
    } else if (role === 'user') {
      // Seed a default user if none logged in
      if (!currentUser) {
        const defaultUser = { name: 'Bhakt Prasad', email: 'bhakt@gmail.com', phone: '9876543210' };
        setCurrentUser(defaultUser);
      }
      setCurrentTab('user-panel');
    } else {
      setCurrentUser(null);
      setCurrentTab('home');
    }
  };

  const navLinks = [
    { id: 'home', label: language === 'hi' ? 'मुख्य पृष्ठ' : 'Home' },
    { id: 'packages', label: language === 'hi' ? 'यात्रा पैकेज' : 'Tour Packages' },
    { id: 'gallery', label: language === 'hi' ? 'गैलरी' : 'Gallery' },
    { id: 'testimonials', label: language === 'hi' ? 'श्रद्धालु अनुभव' : 'Testimonials' },
    { id: 'about', label: language === 'hi' ? 'हमारे बारे में' : 'About Us' },
    { id: 'contact', label: language === 'hi' ? 'संपर्क करें' : 'Contact Us' }
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(18, 14, 10, 0.95)',
      color: '#fff',
      borderBottom: '2px solid var(--saffron-500)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
      backdropFilter: 'blur(8px)'
    }}>
      {/* Top Banner chants */}
      <div style={{
        background: 'linear-gradient(90deg, var(--saffron-700), var(--saffron-500), var(--saffron-700))',
        textAlign: 'center',
        padding: '0.3rem 1rem',
        fontSize: '0.85rem',
        fontWeight: '700',
        letterSpacing: '2px',
        color: '#fff',
        textTransform: 'uppercase',
        fontFamily: 'var(--font-serif)'
      }}>
        ॐ Jai Shri Ram | Har Har Mahadev | Radhe Radhe ॐ
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0.8rem 1.5rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* Brand Logo Image replacing generic icon */}
        <div 
          onClick={() => setCurrentTab('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}
        >
          <div style={{
            background: '#fff',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 12px rgba(224, 96, 0, 0.7)',
            overflow: 'hidden',
            border: '2px solid var(--saffron-500)'
          }}>
            <img 
              src="/media__1784105245961.png" 
              alt="Teerth Yatra India Logo" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', color: '#ffea9f', margin: 0, lineHeight: 1.1, letterSpacing: '0.5px' }}>
              Teerth Yatra India
            </h1>
            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#dcd3b6' }}>
              Divine Spiritual Tour Services
            </span>
          </div>
        </div>

        {/* Public Desktop Navigation */}
        <nav style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setCurrentTab(link.id)}
              style={{
                background: 'none',
                border: 'none',
                color: currentTab === link.id ? 'var(--saffron-600)' : '#e5dfd5',
                padding: '0.5rem 0.8rem',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)',
                borderRadius: '4px',
                borderBottom: currentTab === link.id ? '2px solid var(--saffron-500)' : '2px solid transparent'
              }}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Utility panel selectors */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
          
          {/* Language Toggle */}
          <button 
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#ffea9f',
              padding: '0.4rem 0.7rem',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            <Languages size={14} />
            {language === 'en' ? 'हिंदी' : 'English'}
          </button>

          {/* Secure Admin Portal Login Modal Trigger */}
          <AdminLoginModal />

          {/* User Button */}
          {userRole === 'user' ? (
            <button
              onClick={() => setCurrentTab('user-panel')}
              style={{
                background: 'var(--saffron-500)',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                fontWeight: '600',
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <User size={15} />
              {currentUser ? currentUser.name.split(' ')[0] : 'My Panel'}
            </button>
          ) : userRole === 'admin' ? (
            <button
              onClick={() => setCurrentTab('admin-panel')}
              style={{
                background: '#7a1c1c',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                fontWeight: '600',
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <ShieldAlert size={15} />
              Admin Portal
            </button>
          ) : (
            <button
              onClick={() => {
                setUserRole('user');
                setCurrentTab('user-panel');
              }}
              style={{
                background: 'transparent',
                border: '1px solid var(--saffron-500)',
                color: '#fff',
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                fontWeight: '600',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              Login
            </button>
          )}

        </div>
      </div>
    </header>
  );
}
