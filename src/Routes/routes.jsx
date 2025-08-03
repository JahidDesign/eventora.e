// src/Routes/router.js
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

import App from '../App';
import Home from '../components/pages/Home';
import ScheduleBD from '../components/pages/SehedulePages'; 
import ContactUs from '../components/pages/ContactUs';
import Speakers from '../components/pages/Speakers';
import Blog from '../components/pages/Blog';
import AboutUs from '../components/pages/About-Us';
import Accommodation from '../components/pages/Accommodation';
import Gallery from '../components/pages/Gallery';
import PricingTable from '../components/pages/PricingTable';
import ProfileSection from '../components/pages/proFile';
import ErrorPage from '../components/pages/ErrorPage';
import SignInForm from '../components/pages/logning/SignInForm';
import LoginForm from '../components/pages/logning/LognInForm'; 
import BlogPostDetail from '../components/pages/BlogPostDetail';
import EventCardDetails from '../components/pages/HomeSection/EventDetails';
import HotelsBooks from '../components/pages/HomeSection/hotelBooks';
import ResetPassword from '../components/pages/logning/passReset';

// Inline PrivateRoute definition
const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'Sehedule', element: <ScheduleBD /> },
      { path: 'blog', element: <PrivateRoute><Blog /></PrivateRoute> },
      { path: 'profile', element: <PrivateRoute><ProfileSection /></PrivateRoute> },
      { path: 'dashboard', element: <PrivateRoute><EventCardDetails /></PrivateRoute> },
      { path: 'hotel-details', element: <PrivateRoute><HotelsBooks /></PrivateRoute> },
      { path: 'aboutus', element: <AboutUs /> },
      { path: 'accommodation', element: <PrivateRoute><Accommodation /></PrivateRoute> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'pricing-table', element: <PrivateRoute><PricingTable /></PrivateRoute> },
      { path: 'contact', element: <ContactUs /> },
      { path: 'signin', element: <SignInForm /> },
      { path: 'login', element: <LoginForm /> },
      { path: 'reset-password', element: <ResetPassword /> },
      { path: 'speakers', element: <Speakers /> },
      { path: 'post/:id', element: <BlogPostDetail /> }
    ]
  }
]);
