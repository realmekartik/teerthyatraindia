import React, { createContext, useContext, useState, useEffect } from 'react';
import { addReviewToFirestore, listenToReviews, seedInitialReviews } from '../firebase';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation & Role Configuration
  const [currentTab, setCurrentTab] = useState('home'); 
  const [userRole, setUserRole] = useState('visitor'); 
  const [currentUser, setCurrentUser] = useState(null);
  
  // Custom Language State
  const [language, setLanguage] = useState('en'); 

  // Application database stored in LocalStorage for persistence
  const [packages, setPackages] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [vipPasses, setVipPasses] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [enquiries, setEnquiries] = useState([]);

  // Selected package detail for itinerary page
  const [selectedPackage, setSelectedPackage] = useState(null);
  
  // Real-time enquiry toast notifications
  const [activeEnquiryPopup, setActiveEnquiryPopup] = useState(null);

  // System statistics/metrics for admin panel
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    pendingKYC: 0,
    vipApprovalsPending: 0
  });

  // Default initial seed data
  useEffect(() => {
    // 1. Packages Seed
    const initialPackages = [
      {
        id: 'pkg-ayodhya-dham',
        title: 'Ayodhya Ram Janmabhoomi Heritage Tour',
        city: 'Ayodhya',
        duration: '2 Days / 1 Night',
        price: 4999,
        description: 'Explore the birthplace of Lord Rama with priority access to the newly built divine Ram Janmabhoomi Mandir.',
        image: '/media__1784131365233.png', // 1st Image: Ayodhya Ram Mandir
        inclusions: ['Ram Janmabhoomi Darshan', 'Hanuman Garhi', 'Saryu Aarti boat ride', 'Kanak Bhawan visit', 'Luxury hotel stay', 'AC travel transport']
      },
      {
        id: 'pkg-kashi-yatra',
        title: 'Kashi Baba Vishwanath Spiritual Yatra',
        city: 'Kashi',
        duration: '3 Days / 2 Nights',
        price: 6999,
        description: 'Experience Kashi Vishwanath temple, Ganga Aarti, Assi Ghat, and Buddhist heritage at Sarnath.',
        image: '/media__1784131490023.png', // 2nd Image: Varanasi Ghat stairs view
        inclusions: ['Kashi Vishwanath VIP Darshan', 'Dashashwamedh Ganga Aarti', 'Assi Ghat morning Subah-e-Banaras', 'Sarnath archeological yatra', 'Traditional banarasi lunch', 'River Ganga cruise']
      },
      {
        id: 'pkg-prayagraj-sangam',
        title: 'Prayagraj Triveni Sangam Snan Tour',
        city: 'Prayagraj',
        duration: '2 Days / 1 Night',
        price: 3999,
        description: 'Holy bathing at Triveni Sangam, visiting Bade Hanuman Ji, Anand Bhawan, and Akshayvat.',
        image: '/media__1784131547233.png', // 3rd Image: Prayagraj Sangam boat bath view
        inclusions: ['Triveni Sangam Boat Ride & Bathing', 'Bade Hanuman Ji Darshan', 'Anand Bhawan heritage tour', 'Akshayvat Darshan', 'VIP local guide assist', 'Prasad distribution']
      },
      {
        id: 'pkg-trinity-tour',
        title: 'Maha Sacred Trinity (Ayodhya-Kashi-Prayagraj)',
        city: 'Combo',
        duration: '6 Days / 5 Nights',
        price: 14999,
        description: 'The ultimate spiritual tour covering all major sacred temples and historical landmarks across the three holy cities.',
        image: '/media__1784131705232.png', // 5th Image: Maha Trinity composite artwork
        inclusions: ['All VIP Darshan Passes included', 'Ganga & Saryu Aarti visits', 'Triveni Sangam sacred dip', 'Stay in 3-star spiritual stays', 'Full hybrid guide & AC transportation']
      }
    ];

    // 2. Testimonials Seed (used as fallback if Firestore is empty or not configured)
    const initialTestimonials = [
      {
        id: 1,
        name: 'Rajendra Prasad Sahu',
        location: 'Hyderabad, Telangana',
        rating: 5,
        review: 'Mr. Ayush Kumar made our family trip to Ayodhya and Varanasi completely hassle-free. The VIP pass arrangements for my senior citizen parents was outstanding!',
        date: '2026-06-15'
      },
      {
        id: 2,
        name: 'Meenakshi Iyer',
        location: 'Chennai, Tamil Nadu',
        rating: 5,
        review: 'Excellent coordination. The Subah-e-Banaras experience organized by Teerth Yatra India in Varanasi was divine and breathtaking. Highly recommend Ayush Ji!',
        date: '2026-07-02'
      },
      {
        id: 3,
        name: 'Dr. Ramesh Malhotra',
        location: 'New Delhi',
        rating: 5,
        review: 'Having studied at DR. RMLAU, Ayush has tremendous local knowledge of Ayodhya. His tour guides are highly professional. Best tourism service.',
        date: '2026-07-10'
      }
    ];

    // Load from local storage or set defaults
    const localPackages = localStorage.getItem('tyi_packages');
    if (localPackages) setPackages(JSON.parse(localPackages));
    else {
      setPackages(initialPackages);
      localStorage.setItem('tyi_packages', JSON.stringify(initialPackages));
    }

    // Testimonials: Seed initial reviews to Firestore if empty, then listen for real-time updates
    seedInitialReviews(); // One-time: uploads 3 default reviews if Firestore is empty
    let unsubscribeFirestore = null;
    try {
      unsubscribeFirestore = listenToReviews((firestoreReviews) => {
        if (firestoreReviews && firestoreReviews.length > 0) {
          setTestimonials(firestoreReviews);
        } else {
          // Firestore is empty — use seed data as fallback
          setTestimonials(initialTestimonials);
        }
      });
    } catch (err) {
      console.warn('Firestore not available, using localStorage fallback:', err);
      const localTestimonials = localStorage.getItem('tyi_testimonials');
      if (localTestimonials) setTestimonials(JSON.parse(localTestimonials));
      else {
        setTestimonials(initialTestimonials);
        localStorage.setItem('tyi_testimonials', JSON.stringify(initialTestimonials));
      }
    }

    const initialGallery = [
      {
        id: 'gal-1',
        title: 'Devotees group at Shri Hanuman Garhi',
        city: 'Ayodhya Dham',
        image: '/WhatsApp Image 2026-07-13 at 4.21.11 PM (1).jpeg'
      },
      {
        id: 'gal-2',
        title: 'Pilgrims blessing at Ram Janmabhoomi premises',
        city: 'Ayodhya Dham',
        image: '/WhatsApp Image 2026-07-13 at 4.21.13 PM.jpeg'
      },
      {
        id: 'gal-3',
        title: 'Ganga Aarti Subah-e-Banaras Boat Ride',
        city: 'Kashi (Varanasi)',
        image: '/WhatsApp Image 2026-07-13 at 4.21.11 PM.jpeg'
      },
      {
        id: 'gal-4',
        title: 'Bhakt families taking holy Triveni dip',
        city: 'Prayagraj',
        image: '/WhatsApp Image 2026-07-13 at 4.20.58 PM (1).jpeg'
      }
    ];

    setBookings(JSON.parse(localStorage.getItem('tyi_bookings')) || []);
    setVipPasses(JSON.parse(localStorage.getItem('tyi_vippasses')) || []);
    
    const localGallery = localStorage.getItem('tyi_gallery');
    if (localGallery) {
      setGalleryImages(JSON.parse(localGallery));
    } else {
      setGalleryImages(initialGallery);
      localStorage.setItem('tyi_gallery', JSON.stringify(initialGallery));
    }
    
    setNotifications(JSON.parse(localStorage.getItem('tyi_notifications')) || []);
    setEnquiries(JSON.parse(localStorage.getItem('tyi_enquiries')) || []);
  }, []);

  // Update statistics whenever data modifications happen
  useEffect(() => {
    const totalRev = bookings.reduce((sum, b) => sum + (b.paymentStatus === 'Paid' ? b.price : b.paymentStatus === 'Advance Paid' ? b.price * 0.3 : 0), 0);
    const kycPendingCount = bookings.filter(b => b.kycStatus === 'Pending Upload' || b.kycStatus === 'Pending Approval').length;
    const vipPendingCount = vipPasses.filter(v => v.status === 'Pending').length;

    setStats({
      totalBookings: bookings.length,
      totalRevenue: Math.round(totalRev),
      pendingKYC: kycPendingCount,
      vipApprovalsPending: vipPendingCount
    });
  }, [bookings, vipPasses]);

  // DB Mutators
  const addBooking = (newBooking) => {
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem('tyi_bookings', JSON.stringify(updated));

    // Auto trigger system notification log
    addNotificationLog(
      newBooking.userEmail,
      'Booking Form Submitted',
      `Booking request for ${newBooking.packageTitle} initiated. KYC verification and 30% advance is required.`
    );
  };

  const updateBookingStatus = (bookingId, kycStatus, paymentStatus, tourStatus) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        const copy = { ...b };
        if (kycStatus) copy.kycStatus = kycStatus;
        if (paymentStatus) copy.paymentStatus = paymentStatus;
        if (tourStatus) copy.tourStatus = tourStatus;
        
        // Notify on status updates
        addNotificationLog(b.userEmail, 'Booking Status Update', `Your yatra package status updated: Payment status is ${copy.paymentStatus}, KYC is ${copy.kycStatus}.`);
        return copy;
      }
      return b;
    });
    setBookings(updated);
    localStorage.setItem('tyi_bookings', JSON.stringify(updated));
  };

  const deleteBookings = (bookingIdsArray) => {
    const filtered = bookings.filter(b => !bookingIdsArray.includes(b.id));
    setBookings(filtered);
    localStorage.setItem('tyi_bookings', JSON.stringify(filtered));
  };

  const submitKycDetails = (bookingId, aadhaarNumber, aadhaarImageUrl) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          kycStatus: 'Pending Approval',
          aadhaarNumber: aadhaarNumber,
          aadhaarImage: aadhaarImageUrl || '/media__1784107412196.png'
        };
      }
      return b;
    });
    setBookings(updated);
    localStorage.setItem('tyi_bookings', JSON.stringify(updated));
    const matched = bookings.find(b => b.id === bookingId);
    if (matched) {
      addNotificationLog(matched.userEmail, 'Aadhaar KYC Submitted', `Aadhaar document for booking ID ${bookingId} was uploaded successfully.`);
    }
  };

  const requestVIPPass = (newPass) => {
    const updated = [newPass, ...vipPasses];
    setVipPasses(updated);
    localStorage.setItem('tyi_vippasses', JSON.stringify(updated));
    addNotificationLog(newPass.email, 'VIP Pass Requested', `Request for ${newPass.city} VIP Darshan received successfully. Waiting for admin approval.`);
  };

  const approveVIPPass = (passId) => {
    const updated = vipPasses.map(p => {
      if (p.id === passId) {
        addNotificationLog(p.email, 'VIP Pass Approved', `Congratulations! Your VIP Pass for ${p.city} has been approved. Show QR Code at temple entry.`);
        return { ...p, status: 'Approved', qrCodeValue: `VIP-PASS-SECURE-${p.id}-${Math.floor(1000 + Math.random() * 9000)}` };
      }
      return p;
    });
    setVipPasses(updated);
    localStorage.setItem('tyi_vippasses', JSON.stringify(updated));
  };

  const addPackage = (newPkg) => {
    const updated = [newPkg, ...packages];
    setPackages(updated);
    localStorage.setItem('tyi_packages', JSON.stringify(updated));
  };

  const deletePackage = (pkgId) => {
    const filtered = packages.filter(p => p.id !== pkgId);
    setPackages(filtered);
    localStorage.setItem('tyi_packages', JSON.stringify(filtered));
  };

  const updatePackagePrice = (pkgId, newPrice) => {
    const updated = packages.map(p => p.id === pkgId ? { ...p, price: newPrice } : p);
    setPackages(updated);
    localStorage.setItem('tyi_packages', JSON.stringify(updated));
  };

  const addTestimonial = (newTestimonial) => {
    // Save to Firestore (cloud) so all devices see it instantly
    addReviewToFirestore(newTestimonial).then((firestoreId) => {
      if (firestoreId) {
        console.log('✅ Review synced to cloud, ID:', firestoreId);
      }
    }).catch(err => {
      console.warn('Firestore save failed, keeping local:', err);
    });

    // Also update local state immediately for instant UI feedback
    const updated = [newTestimonial, ...testimonials];
    setTestimonials(updated);
    localStorage.setItem('tyi_testimonials', JSON.stringify(updated));
  };

  const addGalleryImage = (newImage) => {
    const updated = [newImage, ...galleryImages];
    setGalleryImages(updated);
    localStorage.setItem('tyi_gallery', JSON.stringify(updated));
  };

  const deleteGalleryImages = (imageIdsArray) => {
    const filtered = galleryImages.filter(img => !imageIdsArray.includes(img.id));
    setGalleryImages(filtered);
    localStorage.setItem('tyi_gallery', JSON.stringify(filtered));
  };

  const addEnquiry = (newEnquiry) => {
    const updated = [newEnquiry, ...enquiries];
    setEnquiries(updated);
    localStorage.setItem('tyi_enquiries', JSON.stringify(updated));

    // Play "Jai Shree Ram" notification sound instantly
    try {
      const ramChantAudio = new Audio('https://dl.prokerala.com/downloads/ringtones/files/dl/mp3/jai-shree-ram-notification-ringtone-tone-60275.mp3');
      ramChantAudio.volume = 0.95;
      ramChantAudio.play().catch(e => console.log('Audio autoplay prevented by user gesture rules', e));
    } catch (err) {
      console.error('Audio initialization failed', err);
    }

    // Set real-time notification toast
    setActiveEnquiryPopup(newEnquiry);
  };

  const deleteEnquiries = (enquiryIdsArray) => {
    const filtered = enquiries.filter(e => !enquiryIdsArray.includes(e.id));
    setEnquiries(filtered);
    localStorage.setItem('tyi_enquiries', JSON.stringify(filtered));
  };

  const addNotificationLog = (recipient, type, message) => {
    const newLog = {
      id: `notif-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      recipient,
      type,
      message,
      timestamp: new Date().toISOString(),
      channels: ['Email', 'WhatsApp', 'SMS']
    };
    const updated = [newLog, ...notifications];
    setNotifications(updated);
    localStorage.setItem('tyi_notifications', JSON.stringify(updated));
  };

  return (
    <AppContext.Provider value={{
      currentTab, setCurrentTab,
      userRole, setUserRole,
      currentUser, setCurrentUser,
      language, setLanguage,
      packages, setPackages,
      bookings, setBookings,
      vipPasses, setVipPasses,
      galleryImages, setGalleryImages,
      notifications, setNotifications,
      testimonials, setTestimonials,
      enquiries, setEnquiries,
      selectedPackage, setSelectedPackage,
      activeEnquiryPopup, setActiveEnquiryPopup,
      stats,
      addBooking,
      updateBookingStatus,
      deleteBookings,
      submitKycDetails,
      requestVIPPass,
      approveVIPPass,
      addPackage,
      deletePackage,
      updatePackagePrice,
      addTestimonial,
      addGalleryImage,
      deleteGalleryImages,
      addEnquiry,
      deleteEnquiries,
      addNotificationLog
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
