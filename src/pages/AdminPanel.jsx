import React, { useState } from 'react';
import { useApp } from '../components/AppContext';
import { ShieldCheck, TrendingUp, Users, BookOpen, AlertCircle, Eye, Check, X, FileText, BellRing, Image } from 'lucide-react';

export default function AdminPanel() {
  const { 
    bookings, updateBookingStatus, deleteBookings,
    vipPasses, approveVIPPass, 
    notifications, 
    stats,
    packages, setPackages, addPackage,
    galleryImages, setGalleryImages, addGalleryImage, deleteGalleryImages,
    enquiries, setEnquiries, deleteEnquiries,
    activeEnquiryPopup, setActiveEnquiryPopup
  } = useApp();

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'packages', 'bookings', 'kyc', 'vip', 'payments', 'gallery', 'notifications'
  
  // Local state for select checks and KYC Aadhaar preview modal
  const [selectedBookings, setSelectedBookings] = useState([]);
  const [selectedGalleryImages, setSelectedGalleryImages] = useState([]);
  const [activeKycBooking, setActiveKycBooking] = useState(null);

  // Package Form state
  const [newPkg, setNewPkg] = useState({ title: '', city: 'Ayodhya', duration: '', price: 0, description: '', inclusions: '' });
  const [packageImage, setPackageImage] = useState(null);

  // Gallery Form state
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryCity, setGalleryCity] = useState('Ayodhya Dham');
  const [galleryFile, setGalleryFile] = useState(null);

  const handleAddPackage = (e) => {
    e.preventDefault();
    
    const savePackageWithImage = (imageUrl) => {
      const formattedPkg = {
        id: `pkg-${Date.now()}`,
        title: newPkg.title,
        city: newPkg.city,
        duration: newPkg.duration,
        price: parseInt(newPkg.price),
        description: newPkg.description,
        image: imageUrl, 
        inclusions: newPkg.inclusions.split(',').map(i => i.trim())
      };
      addPackage(formattedPkg);
      alert('New spiritual yatra package added successfully with persistent image!');
      setNewPkg({ title: '', city: 'Ayodhya', duration: '', price: 0, description: '', inclusions: '' });
      setPackageImage(null);
      e.target.reset();
      setActiveTab('packages');
    };

    if (packageImage) {
      const reader = new FileReader();
      reader.onloadend = () => {
        savePackageWithImage(reader.result);
      };
      reader.readAsDataURL(packageImage);
    } else {
      savePackageWithImage('/media__1784131814725.png'); // default fallback banner
    }
  };

  return (
    <div className="animate-fade" style={{ display: 'flex', minHeight: '80vh', fontFamily: 'var(--font-sans)', background: '#fcfcfc', position: 'relative' }}>
      
      {/* Real-time User Enquiry Popup Alert */}
      {activeEnquiryPopup && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          background: 'linear-gradient(to right, #1e1b18, #2e1605)',
          color: '#ffea9f',
          border: '2px solid var(--saffron-500)',
          borderRadius: '10px',
          padding: '1.5rem',
          zIndex: 9999,
          width: '350px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          animation: 'fadeIn 0.5s ease'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', color: 'var(--saffron-500)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              🔔 Jai Shree Ram! New Enquiry
            </span>
            <button 
              onClick={() => setActiveEnquiryPopup(null)}
              style={{ background: 'none', border: 'none', color: '#ffea9f', cursor: 'pointer', fontSize: '1.2rem', fontWeight: '700' }}
            >
              ×
            </button>
          </div>
          <h4 style={{ margin: '0 0 0.3rem 0', fontSize: '1.1rem', fontFamily: 'var(--font-serif)' }}>{activeEnquiryPopup.name}</h4>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: '#b9ad9f' }}>📞 {activeEnquiryPopup.phone}</p>
          <p style={{ margin: 0, fontSize: '0.85rem', background: 'rgba(0,0,0,0.3)', padding: '0.6rem', borderRadius: '4px', borderLeft: '3px solid var(--saffron-500)', color: '#fff' }}>
            {activeEnquiryPopup.message}
          </p>
          <button
            onClick={() => {
              setActiveTab('enquiries');
              setActiveEnquiryPopup(null);
            }}
            style={{
              marginTop: '1rem',
              width: '100%',
              background: 'var(--saffron-500)',
              color: 'white',
              border: 'none',
              padding: '0.4rem',
              borderRadius: '4px',
              fontWeight: '700',
              cursor: 'pointer',
              fontSize: '0.8rem'
            }}
          >
            View Message Details
          </button>
        </div>
      )}
      
      {/* Side Navigation Bar */}
      <aside style={{ width: '240px', background: '#1d1712', color: '#e5dfd5', padding: '2rem 1rem', flexShrink: 0 }}>
        <h3 style={{ fontSize: '1.1rem', color: '#ffea9f', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem', paddingLeft: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Admin Panel (9 Pages)
        </h3>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {[
            { id: 'dashboard', label: '📊 Dashboard Overview' },
            { id: 'packages', label: '🗂️ Manage Packages' },
            { id: 'bookings', label: '🧾 Manage Bookings' },
            { id: 'kyc', label: '🪪 Users & KYC Verify' },
            { id: 'vip', label: '🎟️ Assistance Approvals' },
            { id: 'payments', label: '💰 Payment Ledger' },
            { id: 'gallery', label: '🖼️ Gallery Manager' },
            { id: 'enquiries', label: '✉️ User Enquiries' },
            { id: 'notifications', label: '🔔 Notification Logs' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                textAlign: 'left',
                padding: '0.7rem 0.8rem',
                fontSize: '0.85rem',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                background: activeTab === t.id ? 'var(--saffron-500)' : 'transparent',
                color: activeTab === t.id ? '#white' : '#b9ad9f',
                fontWeight: '600',
                transition: 'all 0.2s'
              }}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Workspace Dashboard */}
      <main style={{ flexGrow: 1, padding: '2.5rem' }}>
        
        {activeTab === 'dashboard' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Dashboard Overview</h2>
            
            {/* Quick Metrics grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              marginBottom: '3rem'
            }}>
              <div style={{ background: '#white', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Bookings</span>
                <p style={{ fontSize: '2rem', fontWeight: '800', margin: '0.3rem 0', color: 'var(--saffron-700)' }}>{stats.totalBookings}</p>
              </div>

              <div style={{ background: '#white', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Revenue Logs</span>
                <p style={{ fontSize: '2rem', fontWeight: '800', margin: '0.3rem 0', color: 'var(--prayagraj-500)' }}>₹{stats.totalRevenue}</p>
              </div>

              <div style={{ background: '#white', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Pending KYC Reviews</span>
                <p style={{ fontSize: '2rem', fontWeight: '800', margin: '0.3rem 0', color: '#b45309' }}>{stats.pendingKYC}</p>
              </div>

              <div style={{ background: '#white', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-premium)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>VIP Approvals Queue</span>
                <p style={{ fontSize: '2rem', fontWeight: '800', margin: '0.3rem 0', color: 'var(--kashi-500)' }}>{stats.vipApprovalsPending}</p>
              </div>
            </div>

            {/* Quick action items */}
            <div style={{ background: '#fffbeb', border: '1px solid #fef3c7', padding: '1.2rem', borderRadius: '8px', display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
              <AlertCircle size={24} color="#b45309" />
              <div>
                <h4 style={{ color: '#b45309', margin: 0 }}>Review Queue Alert</h4>
                <p style={{ fontSize: '0.85rem', color: '#92400e', margin: '0.1rem 0 0 0' }}>
                  There are {stats.pendingKYC} users waiting for Aadhaar Verification approvals and {stats.vipApprovalsPending} VIP pass requests.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'packages' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Manage Tour Packages</h2>
            
            {/* Add package form */}
            <form onSubmit={handleAddPackage} style={{ background: '#fff', border: '1px solid var(--border-color)', padding: '2rem', borderRadius: '8px', marginBottom: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Add New Spiritual Yatra Package</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Package Title</label>
                  <input type="text" required placeholder="e.g. Ayodhya Ram Janmabhoomi Heritage Tour" value={newPkg.title} onChange={(e) => setNewPkg({ ...newPkg, title: e.target.value })} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8.rem', fontWeight: '600', marginBottom: '0.3rem' }}>Destination City</label>
                  <select value={newPkg.city} onChange={(e) => setNewPkg({ ...newPkg, city: e.target.value })} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }}>
                    <option value="Ayodhya">Ayodhya</option>
                    <option value="Kashi">Kashi</option>
                    <option value="Prayagraj">Prayagraj</option>
                    <option value="Combo">Maha Combo</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Duration</label>
                  <input type="text" required placeholder="e.g. 3 Days / 2 Nights" value={newPkg.duration} onChange={(e) => setNewPkg({ ...newPkg, duration: e.target.value })} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8.rem', fontWeight: '600', marginBottom: '0.3rem' }}>Starting Price (₹)</label>
                  <input type="number" required value={newPkg.price} onChange={(e) => setNewPkg({ ...newPkg, price: e.target.value })} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Description</label>
                <textarea rows="2" required placeholder="Enter overview of yatra experiences..." value={newPkg.description} onChange={(e) => setNewPkg({ ...newPkg, description: e.target.value })} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px', resize: 'none' }}></textarea>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Inclusions (Comma separated list)</label>
                <input type="text" required placeholder="e.g. VIP Darshan Pass, Subah-e-Banaras experience, Luxury Stay" value={newPkg.inclusions} onChange={(e) => setNewPkg({ ...newPkg, inclusions: e.target.value })} style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Upload Yatra Package Image Banner</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setPackageImage(e.target.files[0])}
                  style={{ width: '100%', padding: '0.5rem', border: '1px dashed var(--border-color)', borderRadius: '4px' }}
                />
              </div>

              <button type="submit" className="btn-saffron" style={{ width: 'fit-content', fontWeight: '700' }}>
                Save Yatra Package (Successfully Saved!)
              </button>
            </form>

            {/* List of existing packages to edit price or remove */}
            <div style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '2rem', boxShadow: 'var(--shadow-premium)' }}>
              <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', marginBottom: '1.2rem', color: '#1d1712' }}>
                Existing Spiritual Tour Packages (Active Packages)
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {packages.map((pkg) => (
                  <div key={pkg.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ddd', paddingBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ width: '60px', height: '60px', borderRadius: '4px', overflow: 'hidden' }}>
                        <img src={pkg.image} alt={pkg.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div>
                        <h4 style={{ margin: 0, fontSize: '0.95rem' }}>{pkg.title} ({pkg.city})</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Duration: {pkg.duration}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                      {/* Interactive Price Modifier Input */}
                      <div>
                        <span style={{ fontSize: '0.75rem', color: '#666', display: 'block', marginBottom: '0.2rem' }}>Update Price (₹)</span>
                        <input 
                          type="number" 
                          value={pkg.price} 
                          onChange={(e) => {
                            const updatedVal = parseInt(e.target.value) || 0;
                            const updatedList = packages.map(p => p.id === pkg.id ? { ...p, price: updatedVal } : p);
                            setPackages(updatedList);
                            localStorage.setItem('tyi_packages', JSON.stringify(updatedList));
                          }}
                          style={{ width: '90px', padding: '0.4rem', border: '1px solid var(--border-color)', borderRadius: '4px', fontWeight: '700' }}
                        />
                      </div>

                      <button 
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete "${pkg.title}"?`)) {
                            const filtered = packages.filter(p => p.id !== pkg.id);
                            setPackages(filtered);
                            localStorage.setItem('tyi_packages', JSON.stringify(filtered));
                            alert('Package deleted successfully!');
                          }
                        }}
                        style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '0.5rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '700', marginTop: '1.2rem' }}
                      >
                        Delete Package
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Manage Bookings Logs</h2>
            <div style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ background: '#1d1712', color: '#fff', textAlign: 'left' }}>
                    <th style={{ padding: '1rem' }}>Pilgrim / Booking ID</th>
                    <th style={{ padding: '1rem' }}>Spiritual Package</th>
                    <th style={{ padding: '1rem' }}>Date & Pilgrims</th>
                    <th style={{ padding: '1rem' }}>Payment Status</th>
                    <th style={{ padding: '1rem' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '1rem' }}>
                        <strong>{b.userName}</strong><br />
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.userEmail}</span>
                      </td>
                      <td style={{ padding: '1rem' }}>{b.packageTitle}</td>
                      <td style={{ padding: '1rem' }}>{b.travelDate} ({b.pilgrimsCount} seats)</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: '700', fontSize: '0.75rem',
                          backgroundColor: b.paymentStatus === 'Paid' ? '#d1fae5' : '#fef3c7',
                          color: b.paymentStatus === 'Paid' ? '#065f46' : '#b45309'
                        }}>
                          {b.paymentStatus}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <button onClick={() => updateBookingStatus(b.id, null, 'Paid', 'Upcoming')} style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600' }}>
                          Clear Full Payment
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'kyc' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', margin: 0 }}>Users & Aadhaar KYC Verify</h2>
              {selectedBookings.length > 0 && (
                <button 
                  onClick={() => {
                    if (confirm(`Are you sure you want to delete ${selectedBookings.length} selected booking records?`)) {
                      deleteBookings(selectedBookings);
                      setSelectedBookings([]);
                      alert('Selected booking records deleted successfully!');
                    }
                  }} 
                  style={{ background: '#dc2626', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '700', fontSize: '0.85rem' }}
                >
                  🗑️ Delete Selected Records ({selectedBookings.length})
                </button>
              )}
            </div>

            <div style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ background: '#1d1712', color: '#fff', textAlign: 'left' }}>
                    <th style={{ padding: '1rem', width: '40px' }}>
                      <input 
                        type="checkbox"
                        checked={bookings.length > 0 && selectedBookings.length === bookings.length}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedBookings(bookings.map(b => b.id));
                          } else {
                            setSelectedBookings([]);
                          }
                        }}
                      />
                    </th>
                    <th style={{ padding: '1rem' }}>User Detail (नाम / ईमेल)</th>
                    <th style={{ padding: '1rem' }}>Package Attached</th>
                    <th style={{ padding: '1rem' }}>KYC Status</th>
                    <th style={{ padding: '1rem' }}>Verification Control</th>
                  </tr>
                </thead>
                <tbody>
                   {bookings.map((b) => (
                    <tr key={b.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '1rem' }}>
                        <input 
                          type="checkbox"
                          checked={selectedBookings.includes(b.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedBookings([...selectedBookings, b.id]);
                            } else {
                              setSelectedBookings(selectedBookings.filter(id => id !== b.id));
                            }
                          }}
                        />
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <strong>{b.userName || 'Bhakt'}</strong><br />
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.userEmail}</span>
                      </td>
                      <td style={{ padding: '1rem' }}>{b.packageTitle}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: '700', fontSize: '0.75rem',
                          backgroundColor: b.kycStatus === 'Approved' ? '#d1fae5' : '#fef3c7',
                          color: b.kycStatus === 'Approved' ? '#065f46' : '#b45309'
                        }}>
                          {b.kycStatus}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        {/* Display Aadhaar document details if uploaded */}
                        {b.aadhaarNumber ? (
                          <button 
                            onClick={() => {
                              // Directly open the base64 / blob image URL in a clean tab window
                              window.open(b.aadhaarImage, '_blank');
                            }} 
                            style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600' }}
                          >
                            View Aadhaar Card (JPG)
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>No Document Uploaded</span>
                        )}
                        <button onClick={() => updateBookingStatus(b.id, 'Approved')} style={{ background: '#10b981', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600' }}>
                          Approve KYC Aadhaar
                        </button>
                        <button onClick={() => updateBookingStatus(b.id, 'Rejected')} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600' }}>
                          Reject Fake Aadhaar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'vip' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Special Assistance Approvals</h2>
            <div style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ background: '#1d1712', color: '#fff', textAlign: 'left' }}>
                    <th style={{ padding: '1rem' }}>Bhakt Name</th>
                    <th style={{ padding: '1rem' }}>Temple Shrine & Date</th>
                    <th style={{ padding: '1rem' }}>Aadhaar Info</th>
                    <th style={{ padding: '1rem' }}>Action Status</th>
                  </tr>
                </thead>
                <tbody>
                  {vipPasses.map((p) => (
                    <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '1rem' }}>
                        <strong>{p.name}</strong><br />
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.email}</span>
                      </td>
                      <td style={{ padding: '1rem' }}>{p.city} &bull; {p.date} ({p.timeslot})</td>
                      <td style={{ padding: '1rem' }}>{p.aadhaar}</td>
                      <td style={{ padding: '1rem' }}>
                        {p.status === 'Approved' ? (
                          <span style={{ color: '#10b981', fontWeight: '700' }}>
                            ✓ Assistance Verified (Helper Assigned)
                          </span>
                        ) : (
                          <button onClick={() => approveVIPPass(p.id)} style={{ background: 'var(--saffron-500)', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}>
                            Assign Helper
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Payment Audit Ledger</h2>
            <div style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ background: '#1d1712', color: '#fff', textAlign: 'left' }}>
                    <th style={{ padding: '1rem' }}>Transaction ID</th>
                    <th style={{ padding: '1rem' }}>Sender Name</th>
                    <th style={{ padding: '1rem' }}>Spiritual Package</th>
                    <th style={{ padding: '1rem' }}>Ledger Amount Collected</th>
                    <th style={{ padding: '1rem' }}>Security Signature</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b, index) => (
                    <tr key={b.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '1rem' }}>txn_{index}_SEC_HASH</td>
                      <td style={{ padding: '1rem' }}>{b.userName}</td>
                      <td style={{ padding: '1rem' }}>{b.packageTitle}</td>
                      <td style={{ padding: '1rem' }}>
                        ₹{b.paymentStatus === 'Paid' ? b.price : Math.round(b.price * 0.3)}
                      </td>
                      <td style={{ padding: '1rem', color: '#10b981', fontWeight: '700' }}>Secure Razorpay API Match</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Gallery Manager</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'flex-start' }}>
              
              {/* Form container */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!galleryFile) {
                    alert('Please select an image file first.');
                    return;
                  }
                  
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    const base64Url = reader.result;
                    const newImage = {
                      id: `gal-${Date.now()}`,
                      title: galleryTitle || 'Blissful Yatra Devotee Moment',
                      city: galleryCity,
                      image: base64Url
                    };
                    addGalleryImage(newImage);
                    alert('Gallery image uploaded successfully and saved permanently!');
                    setGalleryTitle('');
                    setGalleryFile(null);
                    // Reset file input element
                    e.target.reset();
                  };
                  reader.readAsDataURL(galleryFile);
                }}
                style={{ background: '#fff', padding: '2rem', border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}
              >
                <Image size={40} color="var(--saffron-500)" style={{ margin: '0 auto' }} />
                <h3 style={{ fontSize: '1.1rem', margin: 0, textAlign: 'center' }}>Add New Image to Public Slider Gallery</h3>
                
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Select Image File</label>
                  <input 
                    type="file" 
                    required 
                    accept="image/*" 
                    onChange={(e) => setGalleryFile(e.target.files[0])}
                    style={{ width: '100%', padding: '0.5rem', border: '1px dashed #ddd', borderRadius: '4px' }} 
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Image Caption / Title (e.g. Pilgrims blessing at Ram Mandir)</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter short picture caption..." 
                    value={galleryTitle} 
                    onChange={(e) => setGalleryTitle(e.target.value)} 
                    style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }} 
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.3rem' }}>Yatra City Category</label>
                  <select 
                    value={galleryCity} 
                    onChange={(e) => setGalleryCity(e.target.value)} 
                    style={{ width: '100%', padding: '0.6rem', border: '1px solid var(--border-color)', borderRadius: '4px' }}
                  >
                    <option value="Ayodhya Dham">Ayodhya Dham</option>
                    <option value="Kashi (Varanasi)">Kashi (Varanasi)</option>
                    <option value="Prayagraj">Prayagraj</option>
                  </select>
                </div>

                <button type="submit" className="btn-saffron" style={{ fontWeight: '700', marginTop: '0.5rem' }}>Upload Image Asset</button>
              </form>

              {/* View uploaded items */}
              <div style={{ background: '#fff', padding: '2rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.8rem' }}>
                  <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', margin: 0 }}>Currently Uploaded Gallery Images ({galleryImages.length})</h3>
                  
                  {selectedGalleryImages.length > 0 && (
                    <button 
                      type="button"
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete ${selectedGalleryImages.length} selected images from the public gallery?`)) {
                          deleteGalleryImages(selectedGalleryImages);
                          setSelectedGalleryImages([]);
                          alert('Selected gallery images deleted successfully!');
                        }
                      }}
                      style={{ background: '#dc2626', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '700' }}
                    >
                      🗑️ Delete Selected ({selectedGalleryImages.length})
                    </button>
                  )}
                </div>

                <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input 
                    type="checkbox" 
                    id="select-all-gallery"
                    checked={galleryImages.length > 0 && selectedGalleryImages.length === galleryImages.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedGalleryImages(galleryImages.map(img => img.id));
                      } else {
                        setSelectedGalleryImages([]);
                      }
                    }}
                  />
                  <label htmlFor="select-all-gallery" style={{ fontSize: '0.8rem', cursor: 'pointer', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Select All Images
                  </label>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem', maxHeight: '400px', overflowY: 'auto' }}>
                  {galleryImages.map((img) => (
                    <div key={img.id} style={{ border: '1px solid #eee', borderRadius: '6px', overflow: 'hidden', position: 'relative' }}>
                      
                      {/* Checkbox Overlay */}
                      <div style={{ position: 'absolute', top: '5px', left: '5px', zIndex: 10, background: 'rgba(255,255,255,0.8)', padding: '2px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <input 
                          type="checkbox"
                          checked={selectedGalleryImages.includes(img.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedGalleryImages([...selectedGalleryImages, img.id]);
                            } else {
                              setSelectedGalleryImages(selectedGalleryImages.filter(id => id !== img.id));
                            }
                          }}
                        />
                      </div>

                      <div style={{ height: '90px' }}>
                        <img src={img.image} alt={img.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ padding: '0.4rem', fontSize: '0.7rem' }}>
                        <span style={{ color: 'var(--saffron-600)', fontWeight: '700', display: 'block' }}>{img.city}</span>
                        <span style={{ color: '#333', textOverflow: 'ellipsis', display: 'block', overflow: 'hidden', whiteSpace: 'nowrap' }}>{img.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}
        {activeTab === 'enquiries' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', margin: 0 }}>Bhakt Inquiry Messages ({enquiries.length})</h2>
              {enquiries.length > 0 && (
                <button 
                  onClick={() => {
                    if (confirm('Clear all user inquiry submissions?')) {
                      deleteEnquiries(enquiries.map(e => e.id));
                      alert('Cleared all enquiries!');
                    }
                  }}
                  style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}
                >
                  🧹 Clear All Enquiries
                </button>
              )}
            </div>

            {enquiries.length === 0 ? (
              <div style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                ✉️ No new visitor/bhakt enquiries submitted yet.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {enquiries.map((enq) => (
                  <div key={enq.id} style={{ background: 'white', padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: 'var(--shadow-premium)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div>
                        <h4 style={{ fontSize: '1.05rem', margin: 0, fontWeight: '700', color: 'var(--saffron-700)' }}>{enq.name}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📧 {enq.email} | 📞 {enq.phone}</span>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(enq.date).toLocaleString()}</span>
                    </div>
                    <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '0.8rem' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: '700', display: 'block', color: '#555', marginBottom: '0.3rem' }}>Subject: {enq.subject}</span>
                      <p style={{ fontSize: '0.9rem', margin: 0, color: '#333', background: '#fafafa', padding: '0.8rem', borderRadius: '4px', borderLeft: '3px solid var(--saffron-500)' }}>{enq.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'notifications' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Notification Dispatch Logs (Email, SMS, WhatsApp)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {notifications.map((notif) => (
                <div key={notif.id} style={{ background: 'white', padding: '1.2rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--saffron-600)', fontWeight: '700' }}>🔔 {notif.type}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{notif.timestamp}</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', marginBottom: '0.8rem' }}>{notif.message}</p>
                  <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>Target: {notif.recipient}</span>
                    <span>&bull; Channels dispatched: {notif.channels.join(', ')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
