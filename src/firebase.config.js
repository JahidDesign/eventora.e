// firebase.config.js

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

// ✅ Firebase config (from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyBfhUbErTnQBX2uFRQzG9Vyc3x-HNl8lns",
  authDomain: "eventora-a1acf.firebaseapp.com",
  projectId: "eventora-a1acf",
  storageBucket: "eventora-a1acf.appspot.com",
  messagingSenderId: "1059670010862",
  appId: "1:1059670010862:web:ca032c89ef9fafb2b33cff",
  measurementId: "G-9556HQE6MG"
};

// ✅ Initialize Firebase app
const app = initializeApp(firebaseConfig);

// ✅ Firebase services
const analytics = getAnalytics(app);
const auth = getAuth(app);
const storage = getStorage(app);
const db = getFirestore(app);

// ✅ Export initialized services
export { app, analytics, auth, storage, db };
