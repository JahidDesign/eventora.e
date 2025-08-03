// src/Routes/AuthContext.js
import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from 'firebase/auth';
import { auth, db, storage } from '../firebase.config';
import { doc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signUp = async (email, password, fullName, imageFile) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    let photoURL = '';

    if (imageFile) {
      const imageRef = ref(storage, `users/${user.uid}/profile.jpg`);
      await uploadBytes(imageRef, imageFile);
      photoURL = await getDownloadURL(imageRef);
    }

    await updateProfile(user, {
      displayName: fullName,
      photoURL
    });

    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      displayName: fullName,
      email: user.email,
      photoURL,
      role: 'customer',
      createdAt: new Date()
    });

    localStorage.setItem('userName', fullName);
    localStorage.setItem('userPhoto', photoURL);

    return user;
  };

  const logIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const googleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    await setDoc(
      doc(db, 'users', user.uid),
      {
        uid: user.uid,
        displayName: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        role: 'customer',
        createdAt: new Date()
      },
      { merge: true }
    );

    localStorage.setItem('userName', user.displayName || '');
    localStorage.setItem('userPhoto', user.photoURL || '');

    return user;
  };

  const logOut = () => {
    localStorage.removeItem('userName');
    localStorage.removeItem('userPhoto');
    return signOut(auth);
  };

  const value = {
    currentUser,
    signUp,
    logIn,
    logOut,
    googleSignIn,
    isAuthenticated: !!currentUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
