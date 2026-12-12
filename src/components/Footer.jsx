import React from 'react';
import { useApp } from './AppContext';
import { Phone, Mail, MapPin, Landmark, Award, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Footer() {
  const { setCurrentTab, language } = useApp();

  return (
    <footer style={{
      background: 'linear-gradient(to bottom, #1d1712, #120e0a)',
      color: '#e5dfd5',
      padding: '4rem 1.5rem 1.5rem 1.5rem',
      borderTop: '3px solid var(--saffron-500)',
      fontFamily: 'var(--font-sans)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2.5rem',
        marginBottom: '3rem'
      }}>
        {/* Founder Education Credentials & Bio */}
        <div style={{ animation: 'fadeIn 0.8s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
            <div style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              overflow: 'hidden',
              background: '#fff',
              border: '2px solid var(--saffron-500)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img 
                src="/media__1784105245961.png" 
                alt="Teerth Yatra India Logo" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
            <h3 style={{ fontSize: '1.5rem', color: '#ffea9f', fontFamily: 'var(--font-serif)' }}>Teerth Yatra India</h3>
          </div>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: '#b9ad9f', marginBottom: '1.5rem' }}>
            {language === 'hi' 
              ? 'तीर्थ यात्रा इंडिया भारत की एक प्रमुख आध्यात्मिक पर्यटन संस्था है। हम अयोध्या, काशी और प्रयागराज की पावन भूमि पर भक्तों को सुगम और सुरक्षित दर्शन कराने के लिए समर्पित हैं।'
              : 'Teerth Yatra India is India’s premium spiritual tour management brand, ensuring holy pilgrims receive comfortable VIP darshan and divine experiences across Ayodhya, Kashi, and Prayagraj.'}
          </p>

          {/* Owner details highlighting education explicitly requested by user */}
          <div style={{
            background: 'rgba(255, 234, 159, 0.05)',
            borderLeft: '3px solid var(--saffron-500)',
            padding: '0.8rem 1rem',
            borderRadius: '0 8px 8px 0'
          }}>
            <h4 style={{ color: '#ffea9f', fontSize: '0.95rem', marginBottom: '0.3rem', fontFamily: 'var(--font-serif)' }}>
              Mr. Ayush Kumar
            </h4>
            <p style={{ fontSize: '0.8rem', color: '#c9beb0', margin: 0, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Award size={14} color="var(--saffron-500)" />
              <strong>Founder & Owner</strong>
            </p>
            <p style={{ fontSize: '0.78rem', color: '#a89d91', margin: '0.2rem 0 0 0' }}>
              B.Sc. from Dr. Ram Manohar Lohia Avadh University (RMLAU)<br />
              MBA in Tourism Management
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={{ fontSize: '1.2rem', color: '#ffea9f', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)', borderBottom: '1px solid #3d3127', paddingBottom: '0.5rem' }}>
            {language === 'hi' ? 'त्वरित लिंक्स' : 'Quick Navigation'}
          </h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
            <li>
              <button onClick={() => setCurrentTab('packages')} style={{ background: 'none', border: 'none', color: '#b9ad9f', cursor: 'pointer', textAlign: 'left', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--saffron-500)'} onMouseOut={(e) => e.target.style.color = '#b9ad9f'}>
                {language === 'hi' ? 'आध्यात्मिक यात्रा पैकेज' : 'Spiritual Packages'}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentTab('vip-request')} style={{ background: 'none', border: 'none', color: '#b9ad9f', cursor: 'pointer', textAlign: 'left', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--saffron-500)'} onMouseOut={(e) => e.target.style.color = '#b9ad9f'}>
                {language === 'hi' ? 'VIP सुगम दर्शन पास' : 'VIP Pass Application'}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentTab('gallery')} style={{ background: 'none', border: 'none', color: '#b9ad9f', cursor: 'pointer', textAlign: 'left', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--saffron-500)'} onMouseOut={(e) => e.target.style.color = '#b9ad9f'}>
                {language === 'hi' ? 'भक्तों की तस्वीरें' : 'Yatra Gallery'}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentTab('testimonials')} style={{ background: 'none', border: 'none', color: '#b9ad9f', cursor: 'pointer', textAlign: 'left', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--saffron-500)'} onMouseOut={(e) => e.target.style.color = '#b9ad9f'}>
                {language === 'hi' ? 'श्रद्धालुओं की राय' : 'Testimonials & Reviews'}
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentTab('about')} style={{ background: 'none', border: 'none', color: '#b9ad9f', cursor: 'pointer', textAlign: 'left', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--saffron-500)'} onMouseOut={(e) => e.target.style.color = '#b9ad9f'}>
                {language === 'hi' ? 'हमारे विषय में' : 'About Founder Ayush'}
              </button>
            </li>
          </ul>
        </div>

        {/* Security & Support Info */}
        <div>
          <h3 style={{ fontSize: '1.2rem', color: '#ffea9f', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)', borderBottom: '1px solid #3d3127', paddingBottom: '0.5rem' }}>
            {language === 'hi' ? 'सुरक्षा और सहायता' : 'Security & Protection'}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.85rem', color: '#b9ad9f' }}>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} color="#10b981" />
              1 Booking per Aadhaar KYC Card
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} color="#10b981" />
              Secure JWT Sessions & Encrypted Storage
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} color="#10b981" />
              30% Mandatory Advance Refundable Setup
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <HelpCircle size={16} color="var(--saffron-500)" />
              24/7 Helpline Assist for Outer Pilgrims
            </p>
          </div>
        </div>

        {/* Contact Info Details */}
        <div>
          <h3 style={{ fontSize: '1.2rem', color: '#ffea9f', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)', borderBottom: '1px solid #3d3127', paddingBottom: '0.5rem' }}>
            {language === 'hi' ? 'संपर्क केंद्र' : 'Contact Office'}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: '#b9ad9f' }}>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <MapPin size={18} style={{ flexShrink: 0, color: 'var(--saffron-500)' }} />
              <span>wazeerganj japti near hotel raj darbar ( shree ram guest house ) ayodhya U.P -224001</span>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
              <Phone size={18} color="var(--saffron-500)" />
              <a 
                href="https://wa.me/917307249301?text=Jai%20Shree%20Ram!%20I%20want%20to%20enquire%20about%20spiritual%20yatra%20packages."
                target="_blank"
                rel="noreferrer"
                style={{ color: '#25D366', fontWeight: '700', textDecoration: 'underline' }}
              >
                WhatsApp: +91 7307249301
              </a>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
              <Mail size={18} color="var(--saffron-500)" />
              <span>teerthyatraindia.in@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom copyright */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        borderTop: '1px solid #3d3127',
        paddingTop: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: '0.8rem',
        color: '#8e8172'
      }}>
        <span>&copy; 2026 Teerth Yatra India. All Rights Reserved.</span>
        <span>Designed professionally for international and domestic pilgrims visiting Ayodhya, Kashi, and Prayagraj.</span>
      </div>
    </footer>
  );
}
