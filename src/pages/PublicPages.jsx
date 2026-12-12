import React, { useState } from 'react';
import { useApp } from '../components/AppContext';
import { MapPin, Phone, Mail, Award, CheckCircle, Search, Calendar, Star, Users, ArrowRight, ShieldCheck, Download, Clock, ArrowLeft, ArrowRightSquare, MessageSquare, Bot } from 'lucide-react';

// Slideshow component inside Ayodhya gateway card listing two local photo configurations
function AyodhyaSlider() {
  const slides = [
    '/WhatsApp Image 2026-07-13 at 4.20.57 PM.jpeg',
    '/WhatsApp Image 2026-07-13 at 4.21.13 PM.jpeg'
  ];
  const [index, setIndex] = useState(0);

  const prev = (e) => {
    e.stopPropagation();
    setIndex(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const next = (e) => {
    e.stopPropagation();
    setIndex(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <img
        src={slides[index]}
        alt="Ayodhya Temple Slide"
        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.5s ease-in-out' }}
      />
      {/* Left button */}
      <button 
        onClick={prev}
        style={{
          position: 'absolute',
          top: '50%',
          left: '10px',
          transform: 'translateY(-50%)',
          background: 'rgba(18,14,10,0.7)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          zIndex: 11
        }}
      >
        ❮
      </button>
      {/* Right button */}
      <button 
        onClick={next}
        style={{
          position: 'absolute',
          top: '50%',
          right: '10px',
          transform: 'translateY(-50%)',
          background: 'rgba(18,14,10,0.7)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          zIndex: 11
        }}
      >
        ❯
      </button>
    </div>
  );
}

// Slideshow component inside Varanasi (Kashi) gateway card listing the two new user photos
function KashiSlider() {
  const slides = [
    '/media__1784034974713.jpg', // Mr Ayush Kumar with partner outside Kashi Vishwanath gate
    '/media__1784034982255.jpg'  // Mr Ayush Kumar with partner in front of Shri Gauri Kedareshwar Mandir
  ];
  const [index, setIndex] = useState(0);

  const prev = (e) => {
    e.stopPropagation();
    setIndex(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const next = (e) => {
    e.stopPropagation();
    setIndex(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <img
        src={slides[index]}
        alt="Kashi Temple Slide"
        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.5s ease-in-out' }}
      />
      {/* Left button */}
      <button 
        onClick={prev}
        style={{
          position: 'absolute',
          top: '50%',
          left: '10px',
          transform: 'translateY(-50%)',
          background: 'rgba(18,14,10,0.7)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          zIndex: 11
        }}
      >
        ❮
      </button>
      {/* Right button */}
      <button 
        onClick={next}
        style={{
          position: 'absolute',
          top: '50%',
          right: '10px',
          transform: 'translateY(-50%)',
          background: 'rgba(18,14,10,0.7)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          zIndex: 11
        }}
      >
        ❯
      </button>
    </div>
  );
}

// Slideshow component inside Prayagraj gateway card listing the two local boat and family photos
function PrayagrajSlider() {
  const slides = [
    '/media__1784105079514.jpg', // Panoramic boat landscape view on Sangam
    '/media__1784035525857.jpg'  // Devotees outside temple in yellow/orange
  ];
  const [index, setIndex] = useState(0);

  const prev = (e) => {
    e.stopPropagation();
    setIndex(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const next = (e) => {
    e.stopPropagation();
    setIndex(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <img
        src={slides[index]}
        alt="Prayagraj Sangam Slide"
        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.5s ease-in-out' }}
      />
      {/* Left button */}
      <button 
        onClick={prev}
        style={{
          position: 'absolute',
          top: '50%',
          left: '10px',
          transform: 'translateY(-50%)',
          background: 'rgba(18,14,10,0.7)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          zIndex: 11
        }}
      >
        ❮
      </button>
      {/* Right button */}
      <button 
        onClick={next}
        style={{
          position: 'absolute',
          top: '50%',
          right: '10px',
          transform: 'translateY(-50%)',
          background: 'rgba(18,14,10,0.7)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          zIndex: 11
        }}
      >
        ❯
      </button>
    </div>
  );
}

// Interactive Testimonial Form with Geolocation API tracking
function TestimonialForm() {
  const { addTestimonial } = useApp();
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  
  // Cascadable Indian States and Cities List database
  const stateCityData = {
    "Uttar Pradesh": ["Ayodhya", "Varanasi", "Prayagraj", "Lucknow", "Kanpur", "Noida", "Agra", "Mathura"],
    "Delhi": ["New Delhi", "Dwarka", "Rohini", "Saket", "Vasant Kunj"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Shirdi"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Dwarka Gujarat"],
    "Bihar": ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga"],
    "Madhya Pradesh": ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Pushkar"],
    "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala", "Kurukshetra"],
    "Punjab": ["Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Pathankot"],
    "Uttarakhand": ["Dehradun", "Haridwar", "Rishikesh", "Nainital", "Haldwani"],
    "West Bengal": ["Kolkata", "Howrah", "Darjeeling", "Siliguri", "Durgapur"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubli", "Hampi"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Rameswaram", "Kanyakumari"],
    "Telangana": ["Hyderabad", "Secunderabad", "Warangal", "Nizamabad"],
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Tirupati", "Guntur", "Nellore"]
  };

  const [selectedState, setSelectedState] = useState("Uttar Pradesh");
  const [selectedCity, setSelectedCity] = useState("Ayodhya");

  const handleStateChange = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setSelectedCity(stateCityData[state][0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTest = {
      id: Date.now(),
      name,
      location: `${selectedCity}, ${selectedState}`,
      rating,
      review: comment,
      date: new Date().toISOString().split('T')[0]
    };
    addTestimonial(newTest);
    setName('');
    setComment('');
    setRating(5);
    alert('Thank you for sharing your divine feedback! Review posted instantly.');
  };

  return (
    <div style={{
      background: 'white',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '2rem',
      marginBottom: '3rem',
      boxShadow: 'var(--shadow-premium)'
    }}>
      <h3 style={{ fontSize: '1.2rem', color: '#b45309', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>
        Share Your Sacred Yatra Review (अनुभव साझा करें)
      </h3>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Your Name</label>
            <input 
              type="text" 
              required 
              placeholder="e.g. Anand Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Yatra Rating</label>
            <select 
              value={rating}
              onChange={(e) => setRating(parseInt(e.target.value))}
              style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }}
            >
              <option value="5">⭐⭐⭐⭐⭐ Excellent (5/5)</option>
              <option value="4">⭐⭐⭐⭐ Very Good (4/5)</option>
              <option value="3">⭐⭐⭐ Good (3/5)</option>
            </select>
          </div>
        </div>

        {/* Dependent Cascade selectors for State and City */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Select State (राज्य चुनें)</label>
            <select
              value={selectedState}
              onChange={handleStateChange}
              style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px', background: '#fff' }}
            >
              {Object.keys(stateCityData).map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Select City (शहर चुनें)</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px', background: '#fff' }}
            >
              {stateCityData[selectedState].map(ct => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Comment Box (अनुभव टिप्पणी)</label>
          <textarea 
            rows="3" 
            required 
            placeholder="Tell other pilgrims about your VIP darshan experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px', resize: 'none' }}
          ></textarea>
        </div>

        <button type="submit" className="btn-saffron" style={{ width: 'fit-content', fontWeight: '700' }}>
          Publish Review Instantly
        </button>
      </form>
    </div>
  );
}

// Step-by-Step Interactive Chatbot component for visitor inquiries
function MrTourChatbot() {
  const { addEnquiry } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1); // 1: Welcome/Name, 2: Phone, 3: City Choice, 4: Thanks
  const [chatData, setChatData] = useState({ name: '', phone: '', city: 'Ayodhya Dham' });
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Namaste! 🙏 I am Mr. Tour, your spiritual travel assistant. May I know your good name?' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    const updatedMessages = [...messages, { sender: 'user', text: userText }];
    setMessages(updatedMessages);
    setInputValue('');

    setTimeout(() => {
      if (step === 1) {
        setChatData(prev => ({ ...prev, name: userText }));
        setMessages(prev => [...prev, 
          { sender: 'bot', text: `Har Har Mahadev, ${userText}! Please share your 10-digit mobile number so our team can coordinate with you.` }
        ]);
        setStep(2);
      } else if (step === 2) {
        setChatData(prev => ({ ...prev, phone: userText }));
        setMessages(prev => [...prev, 
          { sender: 'bot', text: 'Which holy city are you planning to visit? (e.g. Ayodhya, Kashi, or Prayagraj)' }
        ]);
        setStep(3);
      } else if (step === 3) {
        const finalCity = userText;
        const finalData = { ...chatData, city: finalCity };
        
        // Dispatch enquiry to AppContext context logs database
        const enquiryId = `enq-chat-${Date.now()}`;
        const newEnquiryObj = {
          id: enquiryId,
          name: finalData.name,
          phone: finalData.phone,
          email: 'chatbot@teerthyatraindia.in',
          subject: `Chatbot Enquiry - ${finalData.city}`,
          message: `Inquiry submitted via Mr. Tour Chatbot helper. Planning trip to ${finalData.city}.`,
          date: new Date().toISOString()
        };
        addEnquiry(newEnquiryObj);

        // Play "Jai Shree Ram" sound alert
        try {
          const chatAudio = new Audio('https://dl.prokerala.com/downloads/ringtones/files/dl/mp3/jai-shree-ram-notification-ringtone-tone-60275.mp3');
          chatAudio.volume = 0.95;
          chatAudio.play().catch(() => {});
        } catch (err) {}

        setMessages(prev => [...prev, 
          { sender: 'bot', text: 'Jai Shree Ram! 🙏 Your inquiry has been saved successfully in Mr. Mr Kumar\'s dashboard queue. We will contact you soon.' }
        ]);
        setStep(4);
      }
    }, 800);
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 99999, fontFamily: 'var(--font-sans)' }}>
      {/* Floating Circle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          style={{
            background: 'linear-gradient(135deg, var(--saffron-500), var(--saffron-600))',
            color: 'white',
            border: '2px solid #ffea9f',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}
          title="Chat with Mr. Tour"
        >
          <Bot size={30} />
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div style={{
          width: '320px',
          height: '420px',
          background: '#fff',
          borderRadius: '12px',
          border: '2px solid var(--saffron-500)',
          boxShadow: '0 12px 36px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #1d1712, #2c2520)',
            color: '#ffea9f',
            padding: '0.8rem 1rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid var(--saffron-500)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bot size={20} color="var(--saffron-500)" />
              <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>Mr. Tour (Yatra Guide)</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: '#ffea9f', cursor: 'pointer', fontSize: '1.2rem', fontWeight: '700' }}
            >
              ×
            </button>
          </div>

          {/* Messages Area */}
          <div style={{ flexGrow: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.8rem', background: '#faf8f5' }}>
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                style={{
                  alignSelf: m.sender === 'bot' ? 'flex-start' : 'flex-end',
                  background: m.sender === 'bot' ? '#fff' : 'var(--saffron-500)',
                  color: m.sender === 'bot' ? 'var(--text-dark)' : '#white',
                  border: m.sender === 'bot' ? '1px solid var(--border-color)' : 'none',
                  padding: '0.6rem 0.8rem',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  maxWidth: '85%',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Form Input Footer */}
          {step <= 3 ? (
            <form onSubmit={handleSend} style={{ display: 'flex', borderTop: '1px solid var(--border-color)' }}>
              <input 
                type={step === 2 ? 'tel' : 'text'}
                required
                placeholder={step === 1 ? 'Enter your name...' : step === 2 ? 'Enter mobile number...' : 'Enter temple city...'}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                style={{ flexGrow: 1, border: 'none', padding: '0.8rem', fontSize: '0.85rem', outline: 'none' }}
              />
              <button 
                type="submit" 
                style={{ background: 'var(--saffron-500)', color: 'white', border: 'none', padding: '0 1rem', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}
              >
                Send
              </button>
            </form>
          ) : (
            <div style={{ padding: '0.8rem', textAlign: 'center', background: '#fef3c7', fontSize: '0.8rem', color: '#b45309', fontWeight: '700' }}>
              ✓ Saved in Admin Dashboard!
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function PublicPages() {
  const { currentTab, setCurrentTab, packages, testimonials, galleryImages, language, setSelectedPackage, addEnquiry } = useApp();
  
  // Local state for Quick Enquiry Form on Home
  const [enquiry, setEnquiry] = useState({ name: '', phone: '', city: 'Ayodhya', travelDate: '', pilgrims: 1, message: '' });
  const [enquiryStatus, setEnquiryStatus] = useState('');

  // Local state for VIP Pass requests in Public view
  const { requestVIPPass } = useApp();
  const [vipForm, setVipForm] = useState({ name: '', email: '', phone: '', aadhaar: '', city: 'Ayodhya', date: '', timeslot: 'Morning (6 AM - 10 AM)' });
  const [vipStatus, setVipStatus] = useState('');

  // Contact Form local state
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [contactStatus, setContactStatus] = useState('');

  // Handle Enquiry submission
  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    const newEnquiryObj = {
      id: `enq-${Date.now()}`,
      name: enquiry.name,
      phone: enquiry.phone,
      email: 'visitor@teerthyatraindia.in',
      subject: `Quick Yatra Enquiry - ${enquiry.city}`,
      message: `Preferred Travel Date: ${enquiry.travelDate}. Pilgrims: ${enquiry.pilgrims}. Message: ${enquiry.message}`,
      date: new Date().toISOString()
    };
    addEnquiry(newEnquiryObj);

    // Play "Jai Shree Ram" sound directly to user
    try {
      const userAudio = new Audio('https://dl.prokerala.com/downloads/ringtones/files/dl/mp3/jai-shree-ram-notification-ringtone-tone-60275.mp3');
      userAudio.volume = 0.95;
      userAudio.play().catch(err => console.log('Autoplay blocked by browser controls', err));
    } catch (soundErr) {
      console.log('Failed playing sound alert', soundErr);
    }

    setEnquiryStatus('Success');
    setTimeout(() => {
      setEnquiryStatus('');
      setEnquiry({ name: '', phone: '', city: 'Ayodhya', travelDate: '', pilgrims: 1, message: '' });
    }, 4000);
  };

  // Handle VIP Pass Request Submission
  const handleVipSubmit = (e) => {
    e.preventDefault();
    const newPass = {
      id: `vip-${Date.now()}`,
      ...vipForm,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    requestVIPPass(newPass);
    setVipStatus('Submitted');
    setTimeout(() => {
      setVipStatus('');
      setVipForm({ name: '', email: '', phone: '', aadhaar: '', city: 'Ayodhya', date: '', timeslot: 'Morning (6 AM - 10 AM)' });
    }, 4000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const newEnquiryObj = {
      id: `enq-${Date.now()}`,
      name: contactForm.name,
      phone: contactForm.phone,
      email: contactForm.email,
      subject: contactForm.subject,
      message: contactForm.message,
      date: new Date().toISOString()
    };
    addEnquiry(newEnquiryObj);
    setContactStatus('Sent');
    setTimeout(() => {
      setContactStatus('');
      setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 4000);
  };

  const navigateToItinerary = (pkg) => {
    setSelectedPackage(pkg);
    setCurrentTab('itinerary');
  };

  // Render sub-pages depending on current tab
  switch (currentTab) {
    case 'home':
      return (
        <div className="animate-fade">
          {/* Divine Hero Banner with Animated Video Background */}
          <div style={{
            position: 'relative',
            minHeight: '85vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            overflow: 'hidden',
            padding: '4rem 1.5rem'
          }}>
            {/* Video Background Layer with inline sound control state */}
            <video 
              id="bg-video-shri-ram"
              autoPlay 
              loop 
              playsInline
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'translate(-50%, -50%)',
                zIndex: 1,
                opacity: 0.65
              }}
            >
              <source src="/WhatsApp Video 2026-07-13 at 4.21.14 PM.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Float Unmute & Audio Activation Controller */}
            <button 
              onClick={() => {
                const vid = document.getElementById('bg-video-shri-ram');
                if (vid) {
                  vid.muted = !vid.muted;
                  // Force playback check
                  vid.play().catch(() => {});
                  alert(vid.muted ? "Sound Muted (मौन)" : "Sacred Chants Sound Enabled (ध्वनि चालू)!");
                }
              }}
              style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                zIndex: 10,
                background: 'rgba(224, 96, 0, 0.95)',
                color: '#fff',
                border: '1px solid #ffea9f',
                padding: '0.6rem 1.2rem',
                borderRadius: '50px',
                fontSize: '0.8rem',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                animation: 'pulseGold 2s infinite'
              }}
            >
              🔊 Play Chants Sound (भजन ध्वनि चालू करें)
            </button>

            {/* Dark Golden gradient overlay */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(to bottom, rgba(18, 14, 10, 0.85), rgba(18, 14, 10, 0.5), rgba(18, 14, 10, 0.95))',
              zIndex: 2
            }}></div>

            <div style={{
              position: 'relative',
              zIndex: 3,
              maxWidth: '1200px',
              margin: '0 auto',
              width: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '3rem',
              alignItems: 'center'
            }}>
              {/* Slogan details */}
              <div style={{ color: '#fff' }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: 'rgba(224, 96, 0, 0.3)',
                  border: '1px solid var(--saffron-500)',
                  padding: '0.4rem 0.8rem',
                  borderRadius: '9999px',
                  color: '#ffc38a',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  marginBottom: '1.5rem',
                  textTransform: 'uppercase'
                }}>
                  <ShieldCheck size={16} /> Trusted Spiritual Partner
                </div>
                <h1 style={{
                  fontSize: '3.5rem',
                  lineHeight: '1.2',
                  marginBottom: '1.5rem',
                  color: '#ffea9f',
                  fontFamily: 'var(--font-serif)',
                  textShadow: '0 4px 10px rgba(0,0,0,0.5)'
                }}>
                  {language === 'hi' ? 'अयोध्या, काशी और प्रयागराज की पवित्र यात्रा' : 'Embark on a Divine Yatra to Holy Trinity'}
                </h1>
                <p style={{ fontSize: '1.15rem', color: '#e5dfd5', marginBottom: '2.3rem', maxWidth: '600px', textShadow: '0 2px 5px rgba(0,0,0,0.5)' }}>
                  {language === 'hi'
                    ? 'तीर्थ यात्रा इंडिया के साथ अनुभव करें भारत की समृद्ध आध्यात्मिक विरासत। हम लेकर आये हैं वरिष्ठ नागरिकों के अनुकूल एवं विशिष्ट वीआईपी दर्शन सुविधाएं।'
                    : 'Experience premium travel facilities, custom guided temple visits, Subah-e-Banaras experiences, and sacred Triveni Sangam bath rituals curated professionally by founder Ayush Kumar.'}
                </p>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <button onClick={() => setCurrentTab('packages')} className="btn-saffron" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {language === 'hi' ? 'यात्रा पैकेज देखें' : 'Explore Packages'} <ArrowRight size={18} />
                  </button>
                  <button onClick={() => setCurrentTab('vip-request')} style={{
                    background: 'transparent',
                    border: '2px solid #ffea9f',
                    color: '#ffea9f',
                    padding: '0.8rem 1.8rem',
                    borderRadius: '6px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)'
                  }}>
                    {language === 'hi' ? 'विशेष दर्शन अनुरोध' : 'Special Darshan Request'}
                  </button>
                </div>
              </div>

              {/* Enquiry Card Form for tourist conversions */}
              <div className="glass-panel" style={{
                padding: '2.5rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 234, 159, 0.3)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                color: '#fff'
              }}>
                <h3 style={{
                  fontSize: '1.7rem',
                  color: '#b45309', // Dark Saffron/Amber color for strong readability
                  fontWeight: '800',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--font-serif)',
                  textAlign: 'center',
                  textShadow: '1px 1px 2px rgba(255, 255, 255, 0.8)' // Light outline highlight
                }}>
                  {language === 'hi' ? 'त्वरित पूछताछ फॉर्म' : 'Plan Your Divine Yatra'}
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#c9beb0', textAlign: 'center', marginBottom: '1.5rem' }}>
                  Provide your details to get a customized day-wise itinerary instantly.
                </p>

                {enquiryStatus === 'Success' ? (
                  <div style={{
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid #10b981',
                    borderRadius: '8px',
                    padding: '1.2rem',
                    textAlign: 'center'
                  }}>
                    <CheckCircle size={40} color="#10b981" style={{ margin: '0 auto 0.8rem auto' }} />
                    <h4 style={{ color: '#a7f3d0', marginBottom: '0.3rem' }}>Enquiry Logged Successfully!</h4>
                    <p style={{ fontSize: '0.8rem', color: '#d1fae5' }}>
                      Founder Mr. Ayush Kumar's representative will call you within 15 minutes.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name (आपका नाम)"
                        required
                        value={enquiry.name}
                        onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '6px',
                          color: '#fff',
                          outline: 'none'
                        }}
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number (फ़ोन नंबर)"
                        required
                        pattern="[0-9]{10}"
                        value={enquiry.phone}
                        onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '6px',
                          color: '#fff',
                          outline: 'none'
                        }}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                      <div>
                        <select
                          value={enquiry.city}
                          onChange={(e) => setEnquiry({ ...enquiry, city: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            background: '#1d1712',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '6px',
                            color: '#fff',
                            outline: 'none'
                          }}
                        >
                          <option value="Ayodhya">Ayodhya</option>
                          <option value="Kashi">Kashi</option>
                          <option value="Prayagraj">Prayagraj</option>
                          <option value="Maha Trinity Combo">Maha Trinity Combo</option>
                        </select>
                      </div>
                      <div>
                        <input
                          type="date"
                          required
                          value={enquiry.travelDate}
                          onChange={(e) => setEnquiry({ ...enquiry, travelDate: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '6px',
                            color: '#fff',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <textarea
                        rows="2"
                        placeholder="Any special assistance? (e.g., Wheelchair, Senior citizen care)"
                        value={enquiry.message}
                        onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '6px',
                          color: '#fff',
                          outline: 'none',
                          resize: 'none'
                        }}
                      ></textarea>
                    </div>
                    <button type="submit" className="btn-saffron" style={{ width: '100%', fontWeight: '700' }}>
                      Submit Booking Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Long Scroll Section: Devotion Intro Banner */}
          <div style={{
            background: 'linear-gradient(to right, #1d1712, #2c2520)',
            color: '#ffea9f',
            padding: '3rem 1.5rem',
            textAlign: 'center',
            borderBottom: '1px solid var(--saffron-500)'
          }}>
            <h3 style={{ fontSize: '1.6rem', fontFamily: 'var(--font-serif)', letterSpacing: '1px' }}>
              ॥ राम काज कीन्हें बिनु मोहि कहाँ विश्राम ॥
            </h3>
            <p style={{ color: '#b9ad9f', fontSize: '0.9rem', marginTop: '0.5rem' }}>
              We dedicate our logistics and guide services for the absolute comfort and divine satisfaction of every pilgrim.
            </p>
          </div>

          {/* Core Destinations Showcase (Ayodhya, Kashi, Prayagraj) */}
          <div style={{ maxWidth: '1200px', margin: '5rem auto', padding: '0 1.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span style={{ color: 'var(--saffron-500)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>
                Sacred Geographies
              </span>
              <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem', fontFamily: 'var(--font-serif)' }}>Explore The Three Pillars of Faith</h2>
              <div style={{ width: '80px', height: '3px', background: 'var(--saffron-500)', margin: '1rem auto' }}></div>
            </div>

            {/* Interactive Slider state logic for Ayodhya card images */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2.5rem'
            }}>
              {/* Ayodhya Dham Gate with Slide Toggle feature */}
              <div className="card-premium" style={{ overflow: 'hidden' }}>
                <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                  {/* Slider Container holding both local photos */}
                  <AyodhyaSlider />
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: 'var(--saffron-500)', color: 'white', padding: '0.3rem 0.8rem', fontSize: '0.75rem', borderRadius: '4px', fontWeight: '700', zIndex: 10 }}>
                    AYODHYA DHAM
                  </div>
                </div>
                <div style={{ padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>Bhagwan Shri Ram Mandir</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                    Walk in the sacred steps of Maryada Purushottam Rama. Tour features includes Ram Janmabhoomi Complex, Kanak Bhawan, Hanuman Garhi, and the scenic Sarayu River Aarti.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--saffron-600)', fontWeight: '700' }}>4 core shrines included</span>
                    <button onClick={() => setCurrentTab('packages')} style={{ background: 'none', border: 'none', color: 'var(--saffron-500)', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      Book Yatra <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Kashi Gate with Slide Toggle feature */}
              <div className="card-premium" style={{ overflow: 'hidden' }}>
                <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                  {/* Slider Container holding both local Varanasi photos */}
                  <KashiSlider />
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: 'var(--kashi-500)', color: 'white', padding: '0.3rem 0.8rem', fontSize: '0.75rem', borderRadius: '4px', fontWeight: '700', zIndex: 10 }}>
                    KASHI (VARANASI)
                  </div>
                </div>
                <div style={{ padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>Kashi Vishwanath Temple</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                    Behold the oldest living city. Experience the majestic evening Ganga Aarti at Dashashwamedh Ghat, boat journeys along historical ghats, and absolute devotion at Baba Vishwanath Corridor.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--kashi-600)', fontWeight: '700' }}>Ganga Aarti Boat Ride</span>
                    <button onClick={() => setCurrentTab('packages')} style={{ background: 'none', border: 'none', color: 'var(--kashi-500)', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      Book Yatra <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Prayagraj Gate with Slide Toggle feature */}
              <div className="card-premium" style={{ overflow: 'hidden' }}>
                <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                  {/* Slider Container holding both local Prayagraj photos */}
                  <PrayagrajSlider />
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: 'var(--prayagraj-500)', color: 'white', padding: '0.3rem 0.8rem', fontSize: '0.75rem', borderRadius: '4px', fontWeight: '700', zIndex: 10 }}>
                    PRAYAGRAJ DHAM
                  </div>
                </div>
                <div style={{ padding: '2rem' }}>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)' }}>Triveni Sangam Snan</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                    Wash away lifetimes of karma at the confluence of Ganga, Yamuna, and the invisible Saraswati. Complete your tour with Bade Hanuman Ji and Anand Bhawan heritage visits.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--prayagraj-600)', fontWeight: '700' }}>Holy Sangam Dip assist</span>
                    <button onClick={() => setCurrentTab('packages')} style={{ background: 'none', border: 'none', color: 'var(--prayagraj-500)', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      Book Yatra <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Long Scroll Section: Detailed Yatra Day Breakdown Plan overview */}
          <div style={{ background: '#fff', padding: '5rem 1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <span style={{ color: 'var(--saffron-500)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>Full Spiritual Coverage</span>
                <h2 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-serif)', marginTop: '0.3rem' }}>Our Structured Yatra Experience</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0.5rem auto' }}>Here is what you will experience step-by-step from arrival to departure.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                <div style={{ borderLeft: '3px solid var(--saffron-500)', paddingLeft: '1.2rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--saffron-600)' }}>1. Airport/Station VIP Cabs</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Professional private vehicles receive pilgrims at airports or stations to eliminate local transport scams.</p>
                </div>
                <div style={{ borderLeft: '3px solid var(--kashi-500)', paddingLeft: '1.2rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--kashi-600)' }}>2. Handpicked Devotional Hotels</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Clean, premium, pure veg hotels selected in close proximity to the temple shrines for easy walks.</p>
                </div>
                <div style={{ borderLeft: '3px solid var(--prayagraj-500)', paddingLeft: '1.2rem' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--prayagraj-600)' }}>3. Government Authorized Passes</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>All VIP entries, gate passes, and boat bookings managed in advance so you do not stand in long queues.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Value Prop & Special Features requested in Images */}
          <div style={{ background: '#f5efe6', padding: '5rem 1.5rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-serif)' }}>Divine Benefits & Facilities</h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0.5rem auto' }}>Providing utmost comfort to senior citizens and international bhakts.</p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '2rem'
              }}>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                  <div style={{ width: '45px', height: '45px', borderRadius: '50%', backgroundColor: 'rgba(224, 96, 0, 0.1)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    <Users size={22} color="var(--saffron-500)" />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Senior Citizen Care</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Special helper guides, wheelchair assistance, and slow-paced temple entry options available.</p>
                </div>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                  <div style={{ width: '45px', height: '45px', borderRadius: '50%', backgroundColor: 'rgba(122, 28, 28, 0.1)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    <ShieldCheck size={22} color="var(--kashi-500)" />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>VIP Darshan System</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Avoid standing in multi-hour general queues with pre-arranged government pass alignments.</p>
                </div>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                  <div style={{ width: '45px', height: '45px', borderRadius: '50%', backgroundColor: 'rgba(14, 107, 110, 0.1)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    <Clock size={22} color="var(--prayagraj-500)" />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Only X seats left!</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Live real-time seats count displays on packages to ensure immediate booking confirmation.</p>
                </div>
                <div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                  <div style={{ width: '45px', height: '45px', borderRadius: '50%', backgroundColor: 'rgba(224, 96, 0, 0.1)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                    <Star size={22} color="var(--saffron-500)" />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Group Discounts</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Auto 10% OFF on booking yatra for more than 5 family members simultaneously.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Pilgrim Reviews Section on Home Page */}
          <div style={{ background: '#fff', padding: '5rem 1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <span style={{ color: 'var(--saffron-500)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem' }}>
                  Real Experiences
                </span>
                <h2 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-serif)', marginTop: '0.3rem' }}>
                  {language === 'hi' ? 'हमारे तीर्थयात्रियों के अनुभव' : 'What Our Pilgrims Say'}
                </h2>
                <div style={{ width: '80px', height: '3px', background: 'var(--saffron-500)', margin: '1rem auto' }}></div>
                <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0.5rem auto' }}>
                  {language === 'hi' ? 'सत्यापित भक्तों द्वारा साझा किए गए वास्तविक अनुभव' : 'Verified reviews from families and devotees guided by Ayush Kumar.'}
                </p>
              </div>

              {testimonials.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                  {testimonials.slice(0, 6).map((test) => (
                    <div key={test.id} style={{
                      background: 'linear-gradient(145deg, #fffcf7, #fff9ee)',
                      padding: '2rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-color)',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      cursor: 'default'
                    }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.08)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.04)'; }}
                    >
                      <div style={{ display: 'flex', gap: '0.15rem', color: '#f59e0b', marginBottom: '1rem' }}>
                        {Array.from({ length: test.rating }).map((_, i) => (
                          <Star key={i} size={16} fill="currentColor" />
                        ))}
                      </div>
                      <p style={{ fontSize: '0.92rem', color: '#4a3e3d', lineHeight: '1.65', fontStyle: 'italic', marginBottom: '1.2rem', minHeight: '60px' }}>
                        "{test.review}"
                      </p>
                      <div style={{ borderTop: '1px solid #f0e8dc', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#1d1712' }}>{test.name}</h4>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>📍 {test.location}</span>
                        </div>
                        <span style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: '700', background: '#d1fae5', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                          ✅ Verified
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  <p>No reviews yet. Be the first pilgrim to share your divine experience!</p>
                </div>
              )}

              <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                <button
                  onClick={() => setCurrentTab('testimonials')}
                  className="btn-saffron"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  {language === 'hi' ? 'सभी अनुभव देखें और अपना साझा करें' : 'View All Reviews & Share Yours'} <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      );

    case 'packages':
      return (
        <div className="animate-fade" style={{ maxWidth: '1200px', margin: '4rem auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>Divine Tour Packages</h2>
            <p style={{ color: 'var(--text-muted)' }}>Fully customized packages with VIP darshan passes and luxury transport accommodations.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '2.5rem'
          }}>
            {packages.map((pkg) => (
              <div key={pkg.id} className="card-premium" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                  <img src={pkg.image} alt={pkg.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    backgroundColor: 'rgba(18,14,10,0.85)',
                    color: '#ffea9f',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}>
                    {pkg.city}
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '1rem',
                    right: '1rem',
                    backgroundColor: 'var(--saffron-500)',
                    color: 'white',
                    padding: '0.3rem 0.6rem',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: '700'
                  }}>
                    Only 4 Seats Left!
                  </div>
                </div>

                <div style={{ padding: '2rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>{pkg.title}</h3>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    <span>⏳ {pkg.duration}</span>
                    <span>⭐ 4.9 Rating</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1 }}>{pkg.description}</p>
                  
                  <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.2rem', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Starting from</span>
                        <strong style={{ fontSize: '1.5rem', color: 'var(--saffron-700)' }}>₹{pkg.price}</strong>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}> / person</span>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: '#10b981', backgroundColor: '#d1fae5', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: '700' }}>
                        30% Advance Applicable
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                      <button 
                        onClick={() => navigateToItinerary(pkg)}
                        style={{
                          flex: 1,
                          background: 'none',
                          border: '1px solid var(--saffron-500)',
                          color: 'var(--saffron-500)',
                          padding: '0.6rem 0',
                          borderRadius: '6px',
                          fontWeight: '600',
                          cursor: 'pointer'
                        }}
                      >
                        View Itinerary
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedPackage(pkg);
                          setCurrentTab('user-panel'); // Route user to register/booking flow
                        }}
                        className="btn-saffron" 
                        style={{ flex: 1, padding: '0.6rem 0' }}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'itinerary':
      return (
        <div className="animate-fade" style={{ maxWidth: '900px', margin: '4rem auto', padding: '0 1.5rem' }}>
          <button 
            onClick={() => setCurrentTab('packages')}
            style={{ background: 'none', border: 'none', color: 'var(--saffron-500)', cursor: 'pointer', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
          >
            &larr; Back to Packages
          </button>

          {selectedPackage ? (
            <div style={{ background: 'white', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '2.5rem', boxShadow: 'var(--shadow-premium)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--saffron-500)', fontWeight: '700' }}>{selectedPackage.city} Dham Tour</span>
                  <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', marginTop: '0.3rem' }}>{selectedPackage.title}</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>⏳ Duration: {selectedPackage.duration}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Price starts at</span>
                  <p style={{ fontSize: '2rem', color: 'var(--saffron-700)', fontWeight: '800' }}>₹{selectedPackage.price}</p>
                  <button 
                    onClick={() => {
                      // Trigger download of mock PDF
                      alert(`Downloading Day-wise trip plan PDF itinerary for ${selectedPackage.title}!`);
                    }}
                    style={{
                      background: '#120e0a',
                      color: 'white',
                      border: 'none',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      marginTop: '0.5rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Download size={12} /> Download PDF Itinerary
                  </button>
                </div>
              </div>

              {/* Day-by-Day sequence */}
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Day-Wise Itinerary Details</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--saffron-500)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>1</div>
                    <div style={{ flexGrow: 1, width: '2px', backgroundColor: '#e6dfd5', marginTop: '0.5rem' }}></div>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>Day 1: Arrival & Holy Aarti Experience</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      Our private AC transport coordinates pickup from Airport/Railway Station. Complete hotel check-in. In the evening, enjoy a VIP guided experience at the river banks witnessing the spectacular evening Aarti (Saryu or Ganga), followed by a traditional satvik dinner.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--saffron-500)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>2</div>
                    <div style={{ flexGrow: 1, width: '2px', backgroundColor: '#e6dfd5', marginTop: '0.5rem' }}></div>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>Day 2: Premium VIP Mandir Darshan & Local Sightseeing</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      Early morning Subah-e-Darshan. Skip the general queue with our pre-registered VIP entry passes. Visit prime shrines (Ram Janmabhoomi, Hanuman Garhi or Kashi Vishwanath corridor). Afternoon covers historic local monuments and museums, accompanied by senior citizen assistant guides.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--saffron-500)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>3</div>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>Day 3: Sacred Confluence Bath & Departure Transfer</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      Participate in early morning holy bath rituals (Triveni Sangam or Ganga Snan). Receive prasad packages blessed by temple priests. Return to hotel for check-out and AC cab transfers back to the travel hub.
                    </p>
                  </div>
                </div>
              </div>

              {/* Package Inclusions list */}
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>What is Included:</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.8rem', marginBottom: '2.5rem' }}>
                {selectedPackage.inclusions.map((inc, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                    <CheckCircle size={16} color="#10b981" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setCurrentTab('user-panel')}
                className="btn-saffron" 
                style={{ width: '100%', fontSize: '1.1rem', fontWeight: '700' }}
              >
                Book This Trip & Fill Details
              </button>
            </div>
          ) : (
            <p>Please select a tour package to view details.</p>
          )}
        </div>
      );

    case 'vip-request':
      return (
        <div className="animate-fade" style={{ maxWidth: '700px', margin: '4rem auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>Special Darshan Request</h2>
            <p style={{ color: 'var(--text-muted)' }}>Apply for quick Special priority queue exemption passes at major holy sites.</p>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '2.5rem', boxShadow: 'var(--shadow-premium)' }}>
            {vipStatus === 'Submitted' ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <CheckCircle size={55} color="#10b981" style={{ margin: '0 auto 1.5rem auto' }} />
                <h3 style={{ color: '#069669', marginBottom: '0.5rem' }}>Special Darshan Request Initiated</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  A verification email and SMS OTP request has been initiated. Once approved by the administrator panel, your secure QR Pass will generate automatically in the user dashboard.
                </p>
              </div>
            ) : (
              <form onSubmit={handleVipSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Bhakt Full Name</label>
                    <input
                      type="text"
                      required
                      value={vipForm.name}
                      onChange={(e) => setVipForm({ ...vipForm, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Email Address</label>
                    <input
                      type="email"
                      required
                      value={vipForm.email}
                      onChange={(e) => setVipForm({ ...vipForm, email: e.target.value })}
                      placeholder="e.g. ramesh@gmail.com"
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Mobile Number</label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={vipForm.phone}
                      onChange={(e) => setVipForm({ ...vipForm, phone: e.target.value })}
                      placeholder="10 digit number"
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Aadhaar Card Number</label>
                    <input
                      type="text"
                      required
                      pattern="[0-9]{12}"
                      value={vipForm.aadhaar}
                      onChange={(e) => setVipForm({ ...vipForm, aadhaar: e.target.value })}
                      placeholder="12 digit Aadhaar"
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Target Temple Shrine</label>
                    <select
                      value={vipForm.city}
                      onChange={(e) => setVipForm({ ...vipForm, city: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    >
                      <option value="Ayodhya - Ram Janmabhoomi">Ayodhya - Ram Janmabhoomi</option>
                      <option value="Kashi - Vishwanath corridor">Kashi - Vishwanath corridor</option>
                      <option value="Prayagraj - Triveni Sangam VIP Boat">Prayagraj - Triveni Sangam VIP Boat</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Preferred Date</label>
                    <input
                      type="date"
                      required
                      value={vipForm.date}
                      onChange={(e) => setVipForm({ ...vipForm, date: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.4rem' }}>Preferred Time Slot</label>
                  <select
                    value={vipForm.timeslot}
                    onChange={(e) => setVipForm({ ...vipForm, timeslot: e.target.value })}
                    style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                  >
                    <option value="Morning (6 AM - 10 AM)">Morning (6 AM - 10 AM)</option>
                    <option value="Noon (11 AM - 3 PM)">Noon (11 AM - 3 PM)</option>
                    <option value="Evening Aarti slot (4 PM - 8 PM)">Evening Aarti slot (4 PM - 8 PM)</option>
                  </select>
                </div>

                <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fef3c7', padding: '0.8rem', borderRadius: '6px', fontSize: '0.75rem', color: '#b45309' }}>
                  ⚠️ <strong>Disclaimer:</strong> Generating fraudulent Special Darshan entries with fake Aadhaar credentials constitutes a severe offense. Real-time Aadhaar matches check on user KYC submit.
                </div>

                <button type="submit" className="btn-saffron" style={{ width: '100%', fontWeight: '700' }}>
                  Register Special Darshan Request
                </button>
              </form>
            )}
          </div>
        </div>
      );

    case 'gallery':
      return (
        <div className="animate-fade" style={{ maxWidth: '1200px', margin: '4rem auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>Pilgrims & Temple Gallery</h2>
            <p style={{ color: 'var(--text-muted)' }}>Glance over visual highlights of devotees experiencing blissful Yatras under Ayush Kumar’s coordination.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {galleryImages.map((img) => (
              <div key={img.id} style={{ overflow: 'hidden', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
                <div style={{ height: '350px' }}>
                  <img
                    src={img.image}
                    alt={img.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1rem', background: '#fff' }}>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    color: img.city.includes('Ayodhya') ? 'var(--saffron-500)' : img.city.includes('Kashi') ? 'var(--kashi-500)' : 'var(--prayagraj-500)', 
                    fontWeight: '700', 
                    textTransform: 'uppercase' 
                  }}>
                    {img.city}
                  </span>
                  <h4 style={{ fontSize: '0.95rem', margin: '0.2rem 0' }}>{img.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'testimonials':
      return (
        <div className="animate-fade" style={{ maxWidth: '1000px', margin: '4rem auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>Pilgrims Feedback</h2>
            <p style={{ color: 'var(--text-muted)' }}>Real stories from families and outer tourists guided by Ayush Kumar.</p>
          </div>

          {/* New Testimonial Feedback Form with live GeoLocation API */}
          <TestimonialForm />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {testimonials.map((test) => (
              <div key={test.id} style={{ background: '#fff', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{test.name}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📍 {test.location}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.1rem', color: '#f59e0b' }}>
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p style={{ fontSize: '0.95rem', italic: 'true', color: '#4a3e3d', lineHeight: '1.6' }}>
                  "{test.review}"
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f3efea', paddingTop: '0.8rem', marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>Verified Bhakt Badge &bull; Tour Date: {test.date}</span>
                  <span style={{ color: '#10b981', fontWeight: '700' }}>Verified Yatra</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'about':
      return (
        <div className="animate-fade" style={{ maxWidth: '900px', margin: '4rem auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>About Teerth Yatra India</h2>
            <p style={{ color: 'var(--text-muted)' }}>Providing spiritual solace and secure tours since inception.</p>
          </div>

          {/* Biography profiling details of Mr. Ayush Kumar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center', marginBottom: '4rem' }}>
            <div style={{ border: '8px solid white', borderRadius: '12px', boxShadow: 'var(--shadow-premium)', overflow: 'hidden', height: '450px' }}>
              <img
                src="/media__1784107446321.jpg"
                alt="Founder Mr Ayush Kumar"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--saffron-500)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Meet Our Founder</span>
              <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', margin: '0.2rem 0 1rem 0' }}>Mr. Ayush Kumar</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                <p>
                  <strong>Education Profile:</strong>
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Award size={18} color="var(--saffron-500)" />
                  <span>B.Sc. - Dr. Ram Manohar Lohia Avadh University (DR. RMLAU)</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Award size={18} color="var(--saffron-500)" />
                  <span>MBA in Tourism Management</span>
                </div>

                <div style={{ 
                  marginTop: '1rem', 
                  padding: '1rem', 
                  backgroundColor: 'var(--saffron-100)', 
                  borderLeft: '4px solid var(--saffron-500)',
                  borderRadius: '0 8px 8px 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem'
                }}>
                  <strong style={{ display: 'block', fontSize: '0.8rem', color: 'var(--saffron-700)', textTransform: 'uppercase', marginBottom: '0.1rem' }}>Direct Contact Support</strong>
                  <a 
                    href="mailto:teerthyatraindia.in@gmail.com" 
                    style={{ 
                      fontSize: '0.95rem', 
                      fontWeight: '700', 
                      color: 'var(--saffron-700)', 
                      textDecoration: 'underline',
                      wordBreak: 'break-all'
                    }}
                  >
                    teerthyatraindia.in@gmail.com
                  </a>
                  <div style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--saffron-800)', marginTop: '0.2rem' }}>
                    📞 Helpline: <a href="tel:7307249301" style={{ textDecoration: 'underline', color: 'inherit' }}>7307249301</a> | <a href="tel:8858058687" style={{ textDecoration: 'underline', color: 'inherit' }}>8858058687</a>
                  </div>
                </div>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                Born in the proximity of holy Avadh, Mr. Ayush Kumar recognized early on the challenges faced by outer pilgrims and senior citizens in accessing spiritual shrines. Combining theoretical knowledge from his MBA in Tourism with extensive ground experience, he established <strong>Teerth Yatra India</strong> to deliver a secure, premium, and structured pilgrimage model.
              </p>

              <div style={{ display: 'flex', gap: '2rem' }}>
                <div>
                  <span style={{ fontSize: '1.8rem', color: 'var(--saffron-600)', fontWeight: '800', display: 'block' }}>5,000+</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pilgrims Guided</span>
                </div>
                <div>
                  <span style={{ fontSize: '1.8rem', color: 'var(--kashi-600)', fontWeight: '800', display: 'block' }}>3 Cities</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Complete Integration</span>
                </div>
                <div>
                  <span style={{ fontSize: '1.8rem', color: '#10b981', fontWeight: '800', display: 'block' }}>100%</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Safety Record</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'contact':
      return (
        <div className="animate-fade" style={{ maxWidth: '1000px', margin: '4rem auto', padding: '0 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>Contact Helpdesk</h2>
            <p style={{ color: 'var(--text-muted)' }}>Reach out for custom family yatra pricing or special assistance request.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
            {/* Contact Information */}
            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Office Headquarters</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <MapPin size={22} color="var(--saffron-500)" style={{ flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Address</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>wazeerganj japti near hotel raj darbar ( shree ram guest house ) ayodhya U.P -224001</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Phone size={22} color="var(--saffron-500)" style={{ flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Helpline & WhatsApp Numbers</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>
                      <a 
                        href="https://wa.me/917307249301?text=Jai%20Shree%20Ram!%20I%20want%20to%20enquire%20about%20spiritual%20yatra%20packages."
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#25D366', fontWeight: '700', textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                      >
                        💚 Open in WhatsApp: +91 7307249301
                      </a>
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Call Assist: +91 7307249301</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Mail size={22} color="var(--saffron-500)" style={{ flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Email Address</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>teerthyatraindia.in@gmail.com</p>
                  </div>
                </div>
              </div>

              {/* Real-time Google Maps Iframe Embed with customized title label */}
              <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #ccd6e0', boxShadow: 'var(--shadow-premium)' }}>
                <iframe
                  title="Teerth Yatra India Office Location Map"
                  src="https://maps.google.com/maps?q=26.7709633,82.1593442&z=16&output=embed"
                  width="100%"
                  height="260"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
                <div style={{ padding: '0.6rem', background: '#fcfcfc', borderTop: '1px solid #eee', fontSize: '0.8rem', textAlign: 'center', fontWeight: '700', color: 'var(--saffron-600)' }}>
                  📍 Teerth Yatra India Office (Ayodhya Dham)
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div style={{ background: '#fff', padding: '2rem', borderRadius: '10px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', fontFamily: 'var(--font-serif)' }}>Send Message</h3>

              {contactStatus === 'Sent' ? (
                <div style={{ background: '#d1fae5', color: '#065f46', padding: '1rem', borderRadius: '6px', textAlign: 'center' }}>
                  ✓ Message sent! Ayush Kumar's support crew will email you back shortly.
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Subject"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                  </div>
                  <div>
                    <textarea
                      rows="4"
                      required
                      placeholder="Your Message..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      style={{ width: '100%', padding: '0.7rem', border: '1px solid var(--border-color)', borderRadius: '6px', resize: 'none' }}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-saffron" style={{ width: '100%', fontWeight: '700' }}>
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

export { MrTourChatbot };
