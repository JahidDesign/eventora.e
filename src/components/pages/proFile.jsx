import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { deleteDoc, doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase.config';
import { useAuth } from '../../Routes/AuthContext';
import ProfileBanner from './profileSectionbanner';
const ProfileSection = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    document.title = 'User Profile';
    const favicon = document.getElementById('favicon');
    if (favicon) favicon.href = 'Eventora.png';
  }, []);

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

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    if (!currentUser) return;
    try {
      await deleteDoc(doc(db, 'users', currentUser.uid));
      await currentUser.delete();
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error deleting account:', error.message);
      alert('Failed to delete account. Please try again.');
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-700">
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  const {
    uid,
    email,
    displayName,
    phoneNumber,
    photoURL: authPhoto,
    metadata,
  } = currentUser;

  const {
    name = displayName || localStorage.getItem('userName') || email?.split('@')[0] || 'User',
    photoURL = authPhoto || localStorage.getItem('userPhoto') || 'images.jpeg',
    phone = phoneNumber || userData?.phone  || 'N/A',
    city = userData?.city || '',
    country = userData?.country || '',
    createdAt = userData?.createdAt || metadata?.creationTime || 'N/A',
  } = userData || {};

  return (
    <>
    <ProfileBanner />
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10">
        {/* Sidebar */}
        <aside className="w-full md:w-1/3 bg-white shadow-md rounded-2xl p-6 flex flex-col items-center">
          <img
            src={photoURL}
            alt="Profile"
            className="rounded-full w-40 h-40 border-4 border-indigo-500 shadow-md mb-4 object-cover"
          />
          <h1 className="text-2xl font-bold text-gray-800">{name}</h1>
          <p className="text-sm text-gray-600">{email}</p>

          <div className="w-full mt-6 space-y-2">
            <button
              onClick={handleLogout}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Log Out
            </button>
            <button
              onClick={handleDeleteAccount}
              className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
            >
              Delete Account
            </button>
          </div>
        </aside>

        {/* Main Info */}
        <main className="w-full md:w-2/3 space-y-10">
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">About Me</h2>
            <p className="text-gray-700 leading-relaxed">
              Passionate software developer with a focus on frontend technologies like React and JavaScript.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {['JavaScript', 'React', 'Node.js', 'CSS', 'Firebase'].map(skill => (
                <span
                  key={skill}
                  className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Contact Information</h2>
            <ul className="text-gray-700 space-y-1 text-sm">
              <li><strong>Name:</strong> {name}</li>
              <li><strong>Email:</strong> {email || 'N/A'}</li>
              <li><strong>Phone:</strong> {phone}</li>
              <li><strong>Location:</strong> {city && country ? `${city}, ${country}` : city || country || 'N/A'}</li>
              <li><strong>User ID:</strong> {uid}</li>
              <li><strong>Created At:</strong> {createdAt}</li>
            </ul>
          </section>
        </main>
      </div>
    </div>
    </>
  );
};

export default ProfileSection;
