import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.config";
import { useAuth } from "../Routes/AuthContext";
import { AnimatePresence, motion } from "framer-motion";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const userRef = useRef(null);
  const pagesRef = useRef(null);

  const displayName =
    currentUser?.displayName ||
    localStorage.getItem("userName") ||
    currentUser?.email?.split("@")[0];

  const photoURL =
    currentUser?.photoURL ||
    localStorage.getItem("userPhoto") ||
    "/default-avatar.png";

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("userName");
    localStorage.removeItem("userPhoto");
    navigate("/login");
  };

  const navLinkStyle = ({ isActive }) =>
    `uppercase px-4 py-2 text-sm font-medium transition ${
      isActive ? "text-white bg-purple-600 rounded-full shadow" : "text-gray-700 hover:text-purple-600"
    }`;

  const toggle = (setter) => () => setter((prev) => !prev);
  const closeAll = () => {
    setMobileOpen(false);
    setPagesOpen(false);
    setUserOpen(false);
  };

  useEffect(() => {
    const handleClick = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
      if (pagesRef.current && !pagesRef.current.contains(e.target)) setPagesOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
  }, [mobileOpen]);

  const PagesDropdown = () => (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute top-12 left-0 md:left-auto w-full md:w-[800px] px-4 z-50"
    >
      <div className="bg-white border rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden">
        <div className="md:w-1/2 bg-gray-100">
          <img
            src="https://i.ibb.co/8nrmwJnq/brooke-cagle-u-HVRv-Dr7pg-unsplash.jpg"
            alt="Pages"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:w-1/2">
          <ul className="divide-y divide-gray-200">
            {["AboutUs", "Accommodation", "Gallery", "PricingTable"].map((page) => (
              <li key={page}>
                <NavLink
                  to={`/${page}`}
                  onClick={closeAll}
                  className="block px-6 py-3 text-sm hover:bg-gray-100 uppercase"
                >
                  {page.replace(/([A-Z])/g, " $1").trim()}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );

  const UserMenu = () => (
    <motion.ul
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-50"
    >
      <li>
        <NavLink to="/profile" onClick={closeAll} className="block px-4 py-2 hover:bg-gray-100">Profile</NavLink>
      </li>
      <li>
        <NavLink to="/dashboard" onClick={closeAll} className="block px-4 py-2 hover:bg-gray-100">Dashboard</NavLink>
      </li>
      <li>
        <NavLink to="/hotel-details" onClick={closeAll} className="block px-4 py-2 hover:bg-gray-100">Hotel Booking</NavLink>
      </li>
      <li>
        <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-red-500 hover:bg-red-100">
          Logout
        </button>
      </li>
    </motion.ul>
  );

  const NavLinks = () =>
    ["Sehedule", "Speakers", "Blog", "Contact"].map((page) => (
      <li key={page}>
        <NavLink to={`/${page}`} onClick={closeAll} className={navLinkStyle}>
          {page}
        </NavLink>
      </li>
    ));

  return (
    <header className="bg-white shadow sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <NavLink to="/" className="flex items-center gap-2" onClick={closeAll}>
          <img src="https://i.ibb.co/PZwc3ywn/even.png" alt="Eventora" className="w-full h-14 object-contain" />
          {/* <span className="text-purple-600 text-xl font-bold tracking-wider">Eventora</span> */}
        </NavLink>

        <button onClick={toggle(setMobileOpen)} className="md:hidden text-gray-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navLinkStyle} onClick={closeAll}>Home</NavLink>
          <div className="relative" ref={pagesRef}>
            <button
              onClick={toggle(setPagesOpen)}
              className="uppercase text-sm text-gray-700 hover:text-purple-600 font-medium"
            >
              Pages
            </button>
            <AnimatePresence>{pagesOpen && <PagesDropdown />}</AnimatePresence>
          </div>
          {NavLinks()}
          <div className="relative" ref={userRef}>
            {currentUser ? (
              <button onClick={toggle(setUserOpen)} className="flex items-center gap-2">
                <img src={photoURL} alt="User" className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-500" />
                <span className="text-sm font-semibold uppercase">{displayName}</span>
              </button>
            ) : (
              <NavLink
                to="/login"
                className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-5 py-2 rounded-full hover:from-purple-600 hover:to-indigo-700 transition text-sm font-medium"
              >
                Login
              </NavLink>
            )}
            <AnimatePresence>{userOpen && <UserMenu />}</AnimatePresence>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={closeAll}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="fixed top-0 left-0 w-64 h-full bg-white z-50 p-6 space-y-4 shadow-lg"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-4">
                <NavLink to="/" className="text-purple-600 text-xl font-bold" onClick={closeAll}>
                  Eventora
                </NavLink>
                <button onClick={closeAll} className="text-2xl">&times;</button>
              </div>
              <ul className="space-y-3">
                <li><NavLink to="/" onClick={closeAll} className={navLinkStyle}>Home</NavLink></li>
                <li><button onClick={toggle(setPagesOpen)} className="uppercase text-sm hover:text-purple-600">Pages</button></li>
                {NavLinks()}
                <li>
                  {currentUser ? (
                    <button onClick={toggle(setUserOpen)} className="flex items-center gap-2">
                      <img src={photoURL} alt="User" className="w-8 h-8 rounded-full object-cover" />
                      <span className="text-sm font-semibold uppercase">{displayName}</span>
                    </button>
                  ) : (
                    <NavLink
                      to="/login"
                      onClick={closeAll}
                      className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-4 py-2 rounded-full hover:from-purple-600 hover:to-indigo-700 transition"
                    >
                      Login
                    </NavLink>
                  )}
                  <AnimatePresence>{userOpen && <UserMenu />}</AnimatePresence>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
