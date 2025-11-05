import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBwjobQy5gPP9gW1AyO4GEqvZgGS_yXJkk",
  authDomain: "superdevsafar.firebaseapp.com",
  projectId: "superdevsafar",
  storageBucket: "superdevsafar.firebasestorage.app",
  messagingSenderId: "1092799538181",
  appId: "1:1092799538181:web:312e40f1a6bb7b5cfee86c",
  measurementId: "G-6LTDX84WVE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Set persistence to LOCAL (this will maintain the user's session)
setPersistence(auth, browserLocalPersistence);

// Add custom parameters to Google sign-in
googleProvider.setCustomParameters({
    prompt: 'select_account'
});