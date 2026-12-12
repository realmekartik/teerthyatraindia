// Firebase Configuration for Teerth Yatra India
// Replace these values with your actual Firebase project config from:
// https://console.firebase.google.com/ → Project Settings → Your Apps → Config
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDijBJXsvaQPil1B5Gv_ViZOcq8YEQLjao",
  authDomain: "teerthyatraindia-df04e.firebaseapp.com",
  projectId: "teerthyatraindia-df04e",
  storageBucket: "teerthyatraindia-df04e.firebasestorage.app",
  messagingSenderId: "122440207230",
  appId: "1:122440207230:web:9ffc24048ca655b64d812f",
  measurementId: "G-ELPP4RPNHE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
const auth = getAuth(app);

// Initialize Firestore Database
const db = getFirestore(app);

// Firestore collection reference for testimonials/reviews
const testimonialsCollection = collection(db, 'testimonials');

// ----- Firestore Helper Functions -----

// 1. Add a new review to Firestore (called when user submits review)
export async function addReviewToFirestore(reviewData) {
  try {
    const docRef = await addDoc(testimonialsCollection, {
      name: reviewData.name,
      location: reviewData.location,
      rating: reviewData.rating,
      review: reviewData.review,
      date: reviewData.date,
      createdAt: serverTimestamp()
    });
    console.log('✅ Review saved to Firestore with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error adding review to Firestore:', error);
    return null;
  }
}

// 2. Fetch all reviews from Firestore (one-time fetch)
export async function fetchAllReviews() {
  try {
    const q = query(testimonialsCollection, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const reviews = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log(`✅ Fetched ${reviews.length} reviews from Firestore`);
    return reviews;
  } catch (error) {
    console.error('❌ Error fetching reviews from Firestore:', error);
    return [];
  }
}

// 3. Real-time listener for reviews (live updates across all devices)
export function listenToReviews(callback) {
  const q = query(testimonialsCollection, orderBy('createdAt', 'desc'));
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const reviews = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    console.log(`🔄 Real-time update: ${reviews.length} reviews`);
    callback(reviews);
  }, (error) => {
    console.error('❌ Real-time listener error:', error);
  });

  // Return unsubscribe function to clean up listener
  return unsubscribe;
}

// 4. One-time seed: Upload initial reviews if Firestore collection is empty
export async function seedInitialReviews() {
  try {
    const snapshot = await getDocs(testimonialsCollection);
    if (snapshot.size > 0) {
      console.log('Firestore already has reviews, skipping seed.');
      return;
    }

    const seedData = [
      {
        name: 'Rajendra Prasad Sahu',
        location: 'Hyderabad, Telangana',
        rating: 5,
        review: 'Mr. Ayush Kumar made our family trip to Ayodhya and Varanasi completely hassle-free. The VIP pass arrangements for my senior citizen parents was outstanding!',
        date: '2026-06-15'
      },
      {
        name: 'Meenakshi Iyer',
        location: 'Chennai, Tamil Nadu',
        rating: 5,
        review: 'Excellent coordination. The Subah-e-Banaras experience organized by Teerth Yatra India in Varanasi was divine and breathtaking. Highly recommend Ayush Ji!',
        date: '2026-07-02'
      },
      {
        name: 'Dr. Ramesh Malhotra',
        location: 'New Delhi',
        rating: 5,
        review: 'Having studied at DR. RMLAU, Ayush has tremendous local knowledge of Ayodhya. His tour guides are highly professional. Best tourism service.',
        date: '2026-07-10'
      }
    ];

    for (const review of seedData) {
      await addReviewToFirestore(review);
    }
    console.log('🎉 Initial reviews seeded to Firestore!');
  } catch (err) {
    console.warn('Seed skipped (Firestore may not be ready):', err);
  }
}

export { db, auth };
