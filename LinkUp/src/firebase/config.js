import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD1XhFhe0SKF-xp3S24C9LYzSPBgWBQI8M",
  authDomain: "skilllink-95c7a.firebaseapp.com",
  projectId: "skilllink-95c7a",
  storageBucket: "skilllink-95c7a.firebasestorage.app",
  messagingSenderId: "433532903197",
  appId: "1:433532903197:web:194377c2c4abb92d5f8bf4",
  measurementId: "G-E0Q4QH2BLR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);

export default app;