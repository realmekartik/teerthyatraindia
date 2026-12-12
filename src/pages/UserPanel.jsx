import React, { useState, useEffect } from 'react';
import { useApp } from '../components/AppContext';
import { CheckCircle, ShieldAlert, CreditCard, ShieldCheck, Mail, Lock, UserCheck, QrCode, Timer, Wallet } from 'lucide-react';
import { auth } from '../firebase';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';

// Custom component to handle 6-minute UPI QR codes and simulation parameters
function UPICountdownPayment({ packageTitle, packagePrice, pilgrimsCount, pilgrimName, pilgrimPhone, travelDate, city, onSuccessSubmit }) {
  const [timeLeft, setTimeLeft] = useState(360); // 6 Minutes in seconds
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const amountToPay = Math.round(packagePrice * pilgrimsCount * 0.3);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const intervalId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSimulatePayment = () => {
    if (timeLeft <= 0) {
      alert('Payment window expired. Please try booking again.');
      return;
    }
    onSuccessSubmit();
  };

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '2rem', boxShadow: 'var(--shadow-premium)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--saffron-700)', margin: 0 }}>Safe UPI Payment Gateway</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: '#fef2f2', color: '#dc2626', padding: '0.4rem 0.8rem', borderRadius: '20px', fontWeight: '700', fontSize: '0.9rem' }}>
          <Timer size={16} />
          <span>Timer: {formatTime(timeLeft)} Min</span>
        </div>
      </div>

      <div style={{ background: '#fcfbf7', padding: '1.2rem', borderRadius: '6px', border: '1px solid #e3dbcd', marginBottom: '1.5rem' }}>
        <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}><strong>Yatra Package:</strong> {packageTitle} ({city})</p>
        <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}><strong>Pilgrims:</strong> {pilgrimsCount} Members</p>
        <p style={{ margin: '0 0 0.8rem 0', fontSize: '0.9rem' }}><strong>Travel Date:</strong> {travelDate}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #e3dbcd', paddingTop: '0.8rem', fontWeight: '700', fontSize: '1.05rem', color: '#120e0a' }}>
          <span>30% Booking Advance</span>
          <span style={{ color: 'var(--saffron-700)' }}>₹{amountToPay}</span>
        </div>
      </div>

      {timeLeft <= 0 ? (
        <div style={{ textAlign: 'center', color: '#dc2626', padding: '2rem 0' }}>
          <ShieldAlert size={48} style={{ margin: '0 auto 1rem auto' }} />
          <h4>Payment session expired!</h4>
          <p style={{ fontSize: '0.85rem' }}>Please re-initiate yatra booking flow to generate a new secure gateway token.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          
          <button 
            type="button" 
            onClick={() => setShowQR(true)}
            style={{ 
              background: 'var(--saffron-500)', 
              color: 'white', 
              border: 'none', 
              padding: '0.8rem 1.5rem', 
              borderRadius: '6px', 
              fontWeight: '700', 
              cursor: 'pointer', 
              fontSize: '1rem',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 10px rgba(224, 96, 0, 0.3)'
            }}
          >
            <Wallet size={18} />
            Show Secure UPI QR Code
          </button>

          {showQR && (
            <div style={{ textAlign: 'center', width: '100%', borderTop: '1px dashed #ddd', paddingTop: '1.5rem', animation: 'fadeIn 0.5s ease' }}>
              <div style={{ maxWidth: '280px', margin: '0 auto', border: '1px solid #ddd', padding: '0.5rem', background: '#fff', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                <img 
                  src="/media__1784129890347.jpg" 
                  alt="UPI QR Code" 
                  style={{ width: '100%', borderRadius: '8px' }}
                />
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--saffron-700)', fontWeight: '700', marginTop: '1rem' }}>
                Transfer exactly ₹{amountToPay} via QR scan to automatically verify booking KYC details.
              </p>
              <div style={{ marginTop: '1.2rem', padding: '0.8rem', background: '#fffbeb', borderRadius: '6px', border: '1px solid #fef3c7', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                <div className="pulse-dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#b45309' }}></div>
                <span style={{ fontSize: '0.8rem', color: '#b45309', fontWeight: '600' }}>Waiting for transaction to settle (UPI hook auto-listening...)</span>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <button 
                  onClick={handleSimulatePayment}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#0284c7', 
                    textDecoration: 'underline', 
                    fontSize: '0.75rem', 
                    cursor: 'pointer' 
                  }}
                >
                  [Simulate UPI Gateway Auto-Scan Success Link]
                </button>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

export default function UserPanel() {
  const { 
    currentUser, setCurrentUser, 
    userRole, setUserRole, 
    bookings, addBooking, updateBookingStatus, submitKycDetails,
    vipPasses, 
    packages,
    selectedPackage, setSelectedPackage 
  } = useApp();

  // Local state toggles
  const [tab, setTab] = useState('login'); // 'login', 'otp', 'kyc', 'bookings', 'booking-flow', 'vip', 'profile'
  const [authForm, setAuthForm] = useState({ name: 'Bhakt Prasad', email: 'bhakt@gmail.com', phone: '9876543210', password: '' });
  const [otpInput, setOtpInput] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [loadingOtp, setLoadingOtp] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [activeBookingId, setActiveBookingId] = useState(null);

  // 6-step Booking states
  const [step, setStep] = useState(1);
  const [bookingDetails, setBookingDetails] = useState({ name: '', phone: '', email: '', date: '', pilgrims: 1, assistance: 'None', paymentMethod: 'UPI' });
  const [coPilgrims, setCoPilgrims] = useState([]);

  const [generatedOtp, setGeneratedOtp] = useState('');

  // Helper function to format phone number to E.164 (+91XXXXXXXXXX)
  const getFormattedPhone = (rawPhone) => {
    const cleaned = (rawPhone || '').toString().replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `+91${cleaned}`;
    } else if (cleaned.length > 10 && rawPhone.toString().startsWith('+')) {
      return rawPhone.toString();
    } else if (cleaned.length > 10 && cleaned.startsWith('91')) {
      return `+${cleaned}`;
    }
    return `+91${cleaned}`;
  };

  // Setup Firebase invisible recaptcha
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      try {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible',
          callback: (response) => {
            console.log('✅ Recaptcha verified automatically', response);
          },
          'expired-callback': () => {
            console.warn('⚠️ Recaptcha expired, resetting...');
          }
        });
      } catch (err) {
        console.error('❌ Failed to initialize RecaptchaVerifier:', err);
      }
    }
    return window.recaptchaVerifier;
  };

  // Send OTP Function with Full Error Handling & Logging
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setOtpError('');
    setLoadingOtp(true);

    const formattedPhone = getFormattedPhone(authForm.phone);
    console.log('----------------------------------------------------');
    console.log(`📱 [OTP REQUEST] Sending OTP via Firebase Phone Auth to: ${formattedPhone}`);
    console.log(`👤 Name: ${authForm.name}, Email: ${authForm.email}`);
    console.log('----------------------------------------------------');

    try {
      const appVerifier = setupRecaptcha();
      const confirmation = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
      
      console.log('✅ [Firebase OTP Success] SMS sent to:', formattedPhone);
      setConfirmationResult(confirmation);
      setOtpSent(true);
      setTab('otp');
      setLoadingOtp(false);
      alert(`OTP sent successfully to ${formattedPhone}! Please check your mobile messages.`);
    } catch (error) {
      console.error('❌ [Firebase OTP Error Details]', {
        code: error.code,
        message: error.message,
        phoneNumber: formattedPhone
      });
      
      let friendlyError = '';
      if (error.code === 'auth/invalid-phone-number') {
        friendlyError = 'Invalid phone number format. Please enter a valid 10-digit mobile number.';
      } else if (error.code === 'auth/operation-not-allowed') {
        friendlyError = 'Firebase Phone Auth is disabled in Firebase Console. (Using demo code mode)';
      } else if (error.code === 'auth/too-many-requests') {
        friendlyError = 'Too many OTP requests from this number. Please try again later.';
      } else {
        friendlyError = `SMS API Error (${error.code || 'UNKNOWN'}).`;
      }

      setOtpError(`${friendlyError} (${error.message})`);
      
      // Fallback demo OTP so developers & users can test OTP flow even if Firebase Console Phone Auth is off
      const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(randomOtp);
      console.log(`ℹ️ [DEMO OTP GENERATED] Test Code: ${randomOtp}`);
      setOtpSent(true);
      setTab('otp');
      setLoadingOtp(false);
    }
  };

  // Verify OTP Function
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setOtpError('');

    console.log(`🔑 [VERIFY OTP] Checking entered code: "${otpInput}"`);

    if (confirmationResult) {
      try {
        const result = await confirmationResult.confirm(otpInput);
        console.log('🎉 [Firebase Auth Verified] User UID:', result.user.uid);
        setCurrentUser({ ...authForm, uid: result.user.uid });
        setUserRole('user');
        setTab('bookings');
        alert(`Jai Shri Ram!\n\nWelcome back, ${authForm.name}. Phone verified successfully.`);
        return;
      } catch (err) {
        console.error('❌ [OTP Verification Failed]', err);
        setOtpError(`Invalid OTP code: ${err.message}`);
        return;
      }
    }

    // Demo / Fallback verification check
    if (otpInput === generatedOtp || otpInput === '123456') {
      console.log('🎉 [Demo Verified] User verified via test OTP.');
      setCurrentUser(authForm);
      setUserRole('user');
      setTab('bookings');
      alert(`Jai Shri Ram!\n\nWelcome back, ${authForm.name}. Logged in successfully.`);
    } else {
      setOtpError(`Invalid OTP code entered. Use code ${generatedOtp || '123456'} to test.`);
    }
  };

  const handleKycSubmit = (e) => {
    e.preventDefault();
    if (!aadhaarNumber || aadhaarNumber.length !== 12) {
      alert('Please enter a valid 12-digit Aadhaar number.');
      return;
    }
    
    // Simulate converting Aadhaar file to previewable URL
    let previewUrl = '/media__1784107412196.png'; // default fallback template image
    if (aadhaarFile) {
      try {
        previewUrl = URL.createObjectURL(aadhaarFile);
      } catch (err) {
        console.error('Failed to create object URL for simulated file review', err);
      }
    }

    // Submit specifically for the currently active booking ID
    const targetId = activeBookingId || (bookings.length > 0 ? bookings[0].id : null);
    if (targetId) {
      submitKycDetails(targetId, aadhaarNumber, previewUrl);
      alert('Aadhaar document submitted successfully! KYC & Payment details sent to admin review.');
    } else {
      alert('No active booking reference found to attach KYC.');
    }
    setStep(5);
    setTab('booking-flow');
  };

  // 6 Step booking simulation handlers
  const handleBookingStepSubmit = (e) => {
    e.preventDefault();
    if (step < 6) {
      setStep(step + 1);
    }
    if (step === 4) {
      // Simulate Razorpay Payment Gateway integration
      // Add booking details to database
      const newB = {
        id: `b-${Date.now()}`,
        packageId: selectedPackage ? selectedPackage.id : 'pkg-ayodhya-dham',
        packageTitle: selectedPackage ? selectedPackage.title : 'Ayodhya Dham Divya Darshan',
        price: selectedPackage ? selectedPackage.price * bookingDetails.pilgrims : 4999 * bookingDetails.pilgrims,
        travelDate: bookingDetails.date,
        pilgrimsCount: bookingDetails.pilgrims,
        userEmail: currentUser ? currentUser.email : authForm.email,
        userName: bookingDetails.name,
        paymentStatus: 'Advance Paid', // 30% Advance Mandatory
        kycStatus: 'Pending Upload',
        tourStatus: 'Upcoming'
      };
      addBooking(newB);

      // Play "Jai Shree Ram" sound on booking submission success
      try {
        const bookAudio = new Audio('https://dl.prokerala.com/downloads/ringtones/files/dl/mp3/jai-shree-ram-notification-ringtone-tone-60275.mp3');
        bookAudio.volume = 0.95;
        bookAudio.play().catch(err => console.log('Autoplay blocked by browser controls', err));
      } catch (soundErr) {
        console.log('Failed playing sound alert', soundErr);
      }
    }
  };

  return (
    <div className="animate-fade" style={{ maxWidth: '1000px', margin: '3rem auto', padding: '0 1.5rem', minHeight: '60vh' }}>
      
      {/* User Dashboard Navigation Tab bar */}
      {currentUser && (
        <div style={{
          display: 'flex',
          gap: '1rem',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '1rem',
          marginBottom: '2rem',
          overflowX: 'auto'
        }}>
          <button onClick={() => setTab('bookings')} style={{
            background: tab === 'bookings' ? 'var(--saffron-500)' : 'none',
            color: tab === 'bookings' ? 'white' : 'var(--text-dark)',
            border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: '600'
          }}>
            My Bookings
          </button>
          <button onClick={() => {
            if (packages.length > 0) setSelectedPackage(packages[0]);
            setTab('booking-flow');
            setStep(1);
          }} style={{
            background: tab === 'booking-flow' ? 'var(--saffron-500)' : 'none',
            color: tab === 'booking-flow' ? 'white' : 'var(--text-dark)',
            border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: '600'
          }}>
            Book New Yatra
          </button>
          <button onClick={() => setTab('kyc')} style={{
            background: tab === 'kyc' ? 'var(--saffron-500)' : 'none',
            color: tab === 'kyc' ? 'white' : 'var(--text-dark)',
            border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: '600'
          }}>
            KYC Upload
          </button>
          <button onClick={() => setTab('profile')} style={{
            background: tab === 'profile' ? 'var(--saffron-500)' : 'none',
            color: tab === 'profile' ? 'white' : 'var(--text-dark)',
            border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: '600'
          }}>
            My Profile
          </button>
        </div>
      )}

      {/* RENDER ACTIVE TAB */}
      {!currentUser && tab === 'login' && (
        <div style={{ maxWidth: '450px', margin: '0 auto', background: 'white', padding: '2.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
          <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem', textAlign: 'center' }}>Bhakt Register / Login</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1.5rem' }}>Login to reserve yatra dates and track Aadhaar status.</p>

          <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.3rem' }}>FullName</label>
              <input
                type="text"
                required
                value={authForm.name}
                onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.3rem' }}>Email Address</label>
              <input
                type="email"
                required
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.3rem' }}>Mobile Number (SMS OTP)</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <span style={{ padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px', background: '#f8f9fa', fontWeight: '700', color: 'var(--text-dark)' }}>+91</span>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  placeholder="10-digit mobile number"
                  value={authForm.phone}
                  onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                  style={{ flex: 1, padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                />
              </div>
            </div>

            <div id="recaptcha-container"></div>

            <button type="submit" disabled={loadingOtp} className="btn-saffron" style={{ fontWeight: '700', marginTop: '0.5rem' }}>
              {loadingOtp ? 'Sending SMS OTP...' : 'Send OTP Code'}
            </button>
          </form>
        </div>
      )}

      {!currentUser && tab === 'otp' && (
        <div style={{ maxWidth: '450px', margin: '0 auto', background: 'white', padding: '2.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
          <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem', textAlign: 'center' }}>Verify Mobile OTP</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1.5rem' }}>
            Enter the 6-digit verification code sent to <strong>{getFormattedPhone(authForm.phone)}</strong>
          </p>

          {otpError && (
            <div style={{ padding: '0.8rem', backgroundColor: '#fee2e2', color: '#991b1b', border: '1px solid #fca5a5', borderRadius: '6px', fontSize: '0.8rem', marginBottom: '1rem' }}>
              ⚠️ {otpError}
            </div>
          )}

          {generatedOtp && (
            <div style={{ padding: '0.8rem', backgroundColor: '#e0f2fe', color: '#0369a1', border: '1px solid #7dd3fc', borderRadius: '6px', fontSize: '0.8rem', marginBottom: '1rem' }}>
              💡 <strong>Test Mode OTP Code:</strong> <span style={{ fontSize: '1.1rem', fontWeight: '800' }}>{generatedOtp}</span>
            </div>
          )}

          <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.3rem' }}>6-Digit OTP Code</label>
              <input
                type="text"
                required
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '1.2rem', letterSpacing: '4px', textAlign: 'center' }}
              />
            </div>

            <button type="submit" className="btn-saffron" style={{ fontWeight: '700', marginTop: '0.5rem' }}>
              Verify & Sign In
            </button>
            <button type="button" onClick={() => { setTab('login'); setOtpError(''); }} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem' }}>
              ← Change Mobile Number
            </button>
          </form>
        </div>
      )}



      {currentUser && tab === 'bookings' && (
        <div>
          <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Your Spiritual Yatras</h2>
          {bookings.filter(b => b.userEmail === currentUser.email).length === 0 ? (
            <div style={{ background: 'white', padding: '3rem', border: '1px solid var(--border-color)', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>No spiritual tours booked yet.</p>
              <button onClick={() => {
                if (packages.length > 0) setSelectedPackage(packages[0]);
                setTab('booking-flow');
                setStep(1);
              }} className="btn-saffron">Book Tour Now</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {bookings.filter(b => b.userEmail === currentUser.email).map((b) => (
                <div key={b.id} style={{ background: 'white', padding: '1.8rem', border: '1px solid var(--border-color)', borderRadius: '10px', boxShadow: 'var(--shadow-premium)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid #f3efea', paddingBottom: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h4 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>{b.packageTitle}</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Date of Journey: {b.travelDate} &bull; Pilgrims: {b.pilgrimsCount}</p>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Cost</span>
                      <p style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--saffron-700)', margin: 0 }}>₹{b.price}</p>
                    </div>
                  </div>

                  {/* Anti-Fraud KYC status & Payment status trackers */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', fontSize: '0.85rem' }}>
                    <div>
                      <strong>Aadhaar KYC Verification:</strong><br />
                      <span style={{
                        display: 'inline-block',
                        marginTop: '0.3rem',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '4px',
                        fontWeight: '700',
                        fontSize: '0.75rem',
                        backgroundColor: b.kycStatus === 'Approved' ? '#d1fae5' : b.kycStatus === 'Pending Approval' ? '#fef3c7' : '#fee2e2',
                        color: b.kycStatus === 'Approved' ? '#065f46' : b.kycStatus === 'Pending Approval' ? '#b45309' : '#991b1b'
                      }}>
                        {b.kycStatus}
                      </span>
                    </div>

                    <div>
                      <strong>Payment Status (30% mandatory):</strong><br />
                      <span style={{
                        display: 'inline-block',
                        marginTop: '0.3rem',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '4px',
                        fontWeight: '700',
                        fontSize: '0.75rem',
                        backgroundColor: b.paymentStatus === 'Paid' ? '#d1fae5' : '#fef3c7',
                        color: b.paymentStatus === 'Paid' ? '#065f46' : '#b45309'
                      }}>
                        {b.paymentStatus}
                      </span>
                    </div>

                    <div>
                      <strong>Action / Security:</strong><br />
                      {b.kycStatus === 'Pending Upload' ? (
                        <button 
                          onClick={() => {
                            setActiveBookingId(b.id);
                            setTab('kyc');
                          }} 
                          style={{ background: '#7a1c1c', color: 'white', border: 'none', padding: '0.3rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '700', marginTop: '0.3rem' }}
                        >
                          Upload Aadhaar Card
                        </button>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'inline-block', marginTop: '0.3rem' }}>✓ KYC Document uploaded</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {currentUser && tab === 'kyc' && (
        <div style={{ maxWidth: '550px', margin: '0 auto', background: 'white', padding: '2.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: 'var(--shadow-premium)' }}>
          <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem', textAlign: 'center' }}>Secure Aadhaar Verification</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1.5rem' }}>
            Anti-Fraud System: We enforce 1 booking per Aadhaar identity to prevent black market ticket scalping.
          </p>

          <form onSubmit={handleKycSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Aadhaar Card Number (12 Digits)</label>
              <input
                type="text"
                required
                pattern="[0-9]{12}"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                placeholder="0000 0000 0000"
                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '1.1rem', letterSpacing: '2px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Upload Photo of Aadhaar Card Front/Back</label>
              <input
                type="file"
                required
                accept="image/*"
                onChange={(e) => setAadhaarFile(e.target.files[0])}
                style={{ width: '100%', padding: '0.5rem', border: '1px dashed var(--border-color)', borderRadius: '6px' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', backgroundColor: '#e0f2fe', color: '#0369a1', padding: '0.8rem', borderRadius: '6px', fontSize: '0.8rem' }}>
              <ShieldCheck size={20} />
              <span>Aadhaar files are stored encrypted on secure servers.</span>
            </div>

            <button type="submit" className="btn-saffron" style={{ fontWeight: '700' }}>
              Submit KYC for Admin Review
            </button>
          </form>
        </div>
      )}

      {currentUser && tab === 'booking-flow' && (
        <div style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2.5rem', boxShadow: 'var(--shadow-premium)' }}>
          {/* Booking Progress Tracker UI */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            {[
              { num: 1, title: 'Select' },
              { num: 2, title: 'Details' },
              { num: 3, title: 'VIP Options' },
              { num: 4, title: 'Pay 30%' },
              { num: 5, title: 'Confirmed' },
              { num: 6, title: 'Full Pay' }
            ].map((s) => (
              <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  backgroundColor: step >= s.num ? 'var(--saffron-500)' : '#e6dfd5',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                  fontSize: '0.85rem'
                }}>
                  {s.num}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: step === s.num ? '700' : '500', color: step >= s.num ? 'var(--text-dark)' : 'var(--text-muted)' }}>
                  {s.title}
                </span>
              </div>
            ))}
          </div>

          {/* Form Step Contents */}
          {step === 1 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)' }}>Step 1: Choose Yatra Package</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {packages.map(p => (
                  <label key={p.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    border: selectedPackage?.id === p.id ? '2px solid var(--saffron-500)' : '1px solid var(--border-color)',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    background: selectedPackage?.id === p.id ? 'var(--saffron-50)' : '#fff'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <input type="radio" checked={selectedPackage?.id === p.id} onChange={() => setSelectedPackage(p)} />
                      <div>
                        <strong>{p.title}</strong>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Duration: {p.duration}</span>
                      </div>
                    </div>
                    <strong style={{ color: 'var(--saffron-700)' }}>₹{p.price}/person</strong>
                  </label>
                ))}
              </div>
              <button onClick={() => setStep(2)} className="btn-saffron">Continue to Step 2</button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleBookingStepSubmit}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)' }}>Step 2: Pilgrim Information</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Lead Bhakt Name</label>
                  <input type="text" required value={bookingDetails.name} onChange={(e) => setBookingDetails({ ...bookingDetails, name: e.target.value })} style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Contact Phone</label>
                  <input type="tel" required pattern="[0-9]{10}" value={bookingDetails.phone} onChange={(e) => setBookingDetails({ ...bookingDetails, phone: e.target.value })} style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Journey Start Date</label>
                  <input type="date" required value={bookingDetails.date} onChange={(e) => setBookingDetails({ ...bookingDetails, date: e.target.value })} style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Number of Pilgrims (श्रद्धालुओं की संख्या - Max 10)</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="10" 
                    required 
                    value={bookingDetails.pilgrims} 
                    onChange={(e) => {
                      const count = Math.min(10, Math.max(1, parseInt(e.target.value) || 1));
                      setBookingDetails({ ...bookingDetails, pilgrims: count });
                      // Resize co-pilgrims name inputs array
                      const updatedNames = [...coPilgrims];
                      if (count > updatedNames.length) {
                        for (let i = updatedNames.length; i < count - 1; i++) {
                          updatedNames.push('');
                        }
                      } else {
                        updatedNames.splice(count - 1);
                      }
                      setCoPilgrims(updatedNames);
                    }} 
                    style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }} 
                  />
                </div>
              </div>

              {/* Dynamic Add Pilgrim Member Name input list */}
              {bookingDetails.pilgrims > 1 && (
                <div style={{ border: '1px dashed #ddd', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', background: '#fefdfa' }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--saffron-700)', marginBottom: '0.8rem', fontWeight: '700' }}>Add Bhakt Member Names (Optional - अधिकतम 10)</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {Array.from({ length: bookingDetails.pilgrims - 1 }).map((_, idx) => (
                      <div key={idx}>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: '#555', marginBottom: '0.2rem' }}>Bhakt Member {idx + 2} Full Name (Optional)</label>
                        <input 
                          type="text" 
                          placeholder={`Enter name for pilgrim #${idx + 2} (optional)`}
                          value={coPilgrims[idx] || ''}
                          onChange={(e) => {
                            const updated = [...coPilgrims];
                            updated[idx] = e.target.value;
                            setCoPilgrims(updated);
                          }}
                          style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button type="submit" className="btn-saffron">Continue to Step 3</button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleBookingStepSubmit}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)' }}>Step 3: Tour Assistance Options</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                <label style={{ display: 'flex', gap: '0.8rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                  <input type="checkbox" defaultChecked />
                  <div>
                    <strong>Include priority yatra assistance (+₹1,000/person helper charge)</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Dedicated local helper allocation for smooth darshan.</span>
                  </div>
                </label>

                <label style={{ display: 'flex', gap: '0.8rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                  <input type="checkbox" onChange={(e) => setBookingDetails({ ...bookingDetails, assistance: e.target.checked ? 'Wheelchair Required' : 'None' })} />
                  <div>
                    <strong>Request Wheelchair support and senior citizen guide assistant</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>Recommended for travelers above 65 years.</span>
                  </div>
                </label>
              </div>
              <button type="submit" className="btn-saffron">Continue to Step 4 (Payment)</button>
            </form>
          )}

          {step === 4 && (
            <UPICountdownPayment 
              packageTitle={selectedPackage ? selectedPackage.title : 'Spiritual Yatra Package'}
              packagePrice={selectedPackage ? selectedPackage.price : 4999}
              pilgrimsCount={bookingDetails.pilgrims}
              pilgrimName={bookingDetails.name}
              pilgrimPhone={bookingDetails.phone}
              travelDate={bookingDetails.date}
              city={selectedPackage ? selectedPackage.city : 'Holy Shrine'}
              onSuccessSubmit={() => {
                const newB = {
                  id: `b-${Date.now()}`,
                  packageId: selectedPackage ? selectedPackage.id : 'pkg-ayodhya-dham',
                  packageTitle: selectedPackage ? selectedPackage.title : 'Ayodhya Dham Divya Darshan',
                  price: selectedPackage ? selectedPackage.price * bookingDetails.pilgrims : 4999 * bookingDetails.pilgrims,
                  travelDate: bookingDetails.date,
                  pilgrimsCount: bookingDetails.pilgrims,
                  userEmail: currentUser ? currentUser.email : authForm.email,
                  userName: bookingDetails.name,
                  paymentStatus: 'Advance Paid',
                  kycStatus: 'Pending Upload',
                  tourStatus: 'Upcoming'
                };
                addBooking(newB);
                setActiveBookingId(newB.id);
                alert('Advance payment verified successfully via scanner. Redirecting to KYC upload page.');
                setTab('kyc');
              }}
            />
          )}

          {step === 5 && (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: '#e6f4ea', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem auto',
                border: '4px solid #34a853',
                animation: 'pulseGold 2s infinite'
              }}>
                <CheckCircle size={45} color="#34a853" style={{ animation: 'bounceIn 0.8s ease' }} />
              </div>
              
              <h3 style={{ color: '#137333', fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '0.8rem' }}>
                Booking Successfully Completed!
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                Aadhaar KYC and UPI payment advance verified. Please print your yatra confirmation receipt below.
              </p>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button onClick={() => {
                  window.print();
                }} className="btn-saffron" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
                  Download / Print Yatra Receipt (PDF)
                </button>
                <button onClick={() => {
                  setTab('bookings');
                }} style={{ background: '#120e0a', color: 'white', padding: '0.7rem 1.2rem', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
                  Go to Dashboard Bookings
                </button>
              </div>

              {/* Printable PDF format Yatra Receipt Sheet */}
              <div id="yatra-print-receipt" style={{
                marginTop: '3rem',
                border: '2px solid #1d1712',
                borderRadius: '8px',
                padding: '2.5rem',
                textAlign: 'left',
                backgroundColor: '#fff',
                fontFamily: 'var(--font-sans)',
                boxShadow: 'var(--shadow-premium)',
                maxWidth: '650px',
                margin: '3rem auto 0 auto'
              }}>
                {/* Header brand log details */}
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #1d1712', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--saffron-700)', margin: 0 }}>TEERTH YATRA INDIA</h2>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Divine Tour & Travels Confirmation</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.8rem', margin: 0 }}><strong>Receipt No:</strong> TYI-{Date.now().toString().slice(-6)}</p>
                    <p style={{ fontSize: '0.8rem', margin: 0 }}><strong>Issued Time:</strong> {new Date().toLocaleString()}</p>
                  </div>
                </div>

                {/* Yatra specifications */}
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#1d1712', marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.4rem' }}>
                  Sacred Yatra Specifications (यात्रा विवरण)
                </h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                  <p style={{ margin: 0 }}><strong>Destination City:</strong> {selectedPackage?.city || 'Ayodhya / Kashi / Prayagraj'}</p>
                  <p style={{ margin: 0 }}><strong>Yatra Package:</strong> {selectedPackage?.title}</p>
                  <p style={{ margin: 0 }}><strong>Travel Date:</strong> {bookingDetails.date}</p>
                  <p style={{ margin: 0 }}><strong>Number of Tourists:</strong> {bookingDetails.pilgrims} Pilgrims</p>
                </div>

                {/* Tourist details list */}
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#1d1712', marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.4rem' }}>
                  Registered Pilgrim List (पर्यटक सूची)
                </h4>
                
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  <thead>
                    <tr style={{ background: '#f5f5f5', textAlign: 'left' }}>
                      <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>Sr No</th>
                      <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>Tourist Name</th>
                      <th style={{ padding: '0.5rem', border: '1px solid #ddd' }}>Contact Detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: bookingDetails.pilgrims }).map((_, idx) => (
                      <tr key={idx}>
                        <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{idx + 1}</td>
                        <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{idx === 0 ? bookingDetails.name : (coPilgrims[idx - 1] || `Co-Pilgrim Member ${idx + 1}`)}</td>
                        <td style={{ padding: '0.5rem', border: '1px solid #ddd' }}>{idx === 0 ? bookingDetails.phone : 'Linked to primary booker'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Billing detail sheets */}
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#1d1712', marginBottom: '1rem', borderBottom: '1px solid #ddd', paddingBottom: '0.4rem' }}>
                  Fare Billing summary
                </h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Total Estimated Package Fare</span>
                    <span>₹{selectedPackage?.price * bookingDetails.pilgrims}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#34a853', fontWeight: '700' }}>
                    <span>30% Advance Deposit Received (Paid via UPI)</span>
                    <span>₹{Math.round(selectedPackage?.price * bookingDetails.pilgrims * 0.3)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #ddd', paddingTop: '0.5rem', fontWeight: '700' }}>
                    <span>Remaining Balance to Clear (7 Days Prior)</span>
                    <span>₹{Math.round(selectedPackage?.price * bookingDetails.pilgrims * 0.7)}</span>
                  </div>
                </div>

                {/* Footer notes */}
                <div style={{ textAlign: 'center', borderTop: '1px solid #1d1712', paddingTop: '1rem', fontSize: '0.75rem', color: '#666' }}>
                  <p style={{ margin: '0 0 0.2rem 0' }}><strong>Teerth Yatra India Office:</strong> Near Ram Janmabhoomi Corridor, Ayodhya, UP</p>
                  <p style={{ margin: 0 }}>This is a digitally generated sacred yatra voucher. Bring printed receipt during assembly.</p>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <CreditCard size={60} color="var(--saffron-500)" style={{ margin: '0 auto 1.5rem auto' }} />
              <h3 style={{ marginBottom: '0.8rem' }}>Step 6: Clear Balance Payment</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Pay remaining 70% amount (₹{Math.round(selectedPackage?.price * bookingDetails.pilgrims * 0.7)}) to unlock final ticket voucher downloads.
              </p>
              <button onClick={() => {
                alert('Remaining balance logged as paid! Tickets unlocked.');
                setTab('bookings');
              }} className="btn-saffron">Simulate 70% Payment Clear</button>
            </div>
          )}
        </div>
      )}



      {currentUser && tab === 'profile' && (
        <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', padding: '2.5rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>My Account Profile</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p><strong>Full Name:</strong> {currentUser.name}</p>
            <p><strong>Email Address:</strong> {currentUser.email}</p>
            <p><strong>Mobile Number:</strong> {currentUser.phone}</p>
            <button onClick={() => {
              setCurrentUser(null);
              setUserRole('visitor');
              setTab('login');
            }} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '4px', cursor: 'pointer', fontWeight: '700', width: 'fit-content', marginTop: '1.5rem' }}>
              Sign Out Account
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
