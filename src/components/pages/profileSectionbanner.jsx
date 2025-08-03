import { useState, useEffect } from 'react';
import { getDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase.config';
import { useAuth } from '../../Routes/AuthContext';

const ProfileBanner = () => {
  const { currentUser } = useAuth();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!currentUser) return;
      try {
        const docSnap = await getDoc(doc(db, 'users', currentUser.uid));
        if (docSnap.exists()) setUserData(docSnap.data());
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };
    fetchUserData();
  }, [currentUser]);

  const displayName = currentUser?.displayName;
  const email = currentUser?.email;

  const {
    name = displayName || localStorage.getItem('userName') || email?.split('@')[0] || 'User',
  } = userData || {};

  return (
      <section
      className="relative overflow-hidden bg-indigo-600 bg-cover bg-center min-h-[400px] md:min-h-[500px] flex items-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(49, 46, 129, 0.8), rgba(49, 46, 129, 0.8)), url('https://i.ibb.co/pjZkHXfB/simon-berger-twuk-N12-EN7c-unsplash.jpg')",
      }}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Welcome, {name}. 
            </h1>
            <p className="text-white text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
              Below is your account information—manage your preferences and explore your profile.
            </p>
          </div>

          {/* Placeholder for Button or Image */}
          <div className="text-center lg:text-right">
            {/* You can add a button or image here if needed */}
          </div>
        </div>
      </div>

      {/* Decorative SVGs */}
      <span className="absolute top-0 right-0 -z-10 opacity-30">
        <svg width="388" height="250" viewBox="0 0 388 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            opacity="0.05"
            d="M203 -28.5L0 250.5H881.5V-28.5H203Z"
            fill="url(#paint0_linear)"
          />
          <defs>
            <linearGradient id="paint0_linear" x1="60.5" y1="111" x2="287" y2="111" gradientUnits="userSpaceOnUse">
              <stop offset="0.52" stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      <span className="absolute top-4 left-4 -z-10 opacity-40">
      
      </span>
    </section>
  );
};

export default ProfileBanner;
