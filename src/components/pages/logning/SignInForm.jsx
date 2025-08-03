// import { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
// import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
// import { auth, storage, db } from "../../../firebase.config";
// import ProfileSection from "../proFile";
// import { IoEyeSharp } from "react-icons/io5";
// import { FaEyeSlash } from "react-icons/fa";
// import { doc, setDoc } from "firebase/firestore";

// const SignInForm = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     photo: null,
//     email: "",
//     password: "",
//     phone: "",
//     city: "",
//     country: "",
//   });
//   const [previewUrl, setPreviewUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [accountCreated, setAccountCreated] = useState(false);
//   const [userData, setUserData] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "photo" && files.length > 0) {
//       const file = files[0];
//       setFormData((prev) => ({ ...prev, photo: file }));
//       setPreviewUrl(URL.createObjectURL(file));
//     } else {
//       setFormData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const validatePassword = (password) => {
//     const rules = [];
//     if (!/[A-Z]/.test(password)) rules.push("one uppercase");
//     if (!/[a-z]/.test(password)) rules.push("one lowercase");
//     if (!/[0-9]/.test(password)) rules.push("one number");
//     if (!/[^A-Za-z0-9]/.test(password)) rules.push("one special character");
//     if (password.length < 6) rules.push("minimum 6 characters");
//     return rules;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setSuccess("");

//     const password = formData.password;
//     const missingRules = validatePassword(password);

//     if (missingRules.length > 0) {
//       setError(`Password must include ${missingRules.join(", ")}.`);
//       setLoading(false);
//       return;
//     }

//     try {
//       const { user } = await createUserWithEmailAndPassword(auth, formData.email, password);

//       let photoURL = "";
//       if (formData.photo) {
//         const photoRef = ref(storage, `users/${user.uid}/profile.jpg`);
//         await uploadBytes(photoRef, formData.photo);
//         photoURL = await getDownloadURL(photoRef);
//       }

//       await updateProfile(user, { displayName: formData.name, photoURL });

//       const userDataToSave = {
//         uid: user.uid,
//         name: formData.name,
//         email: formData.email,
//         photoURL: photoURL || "",
//         phone: formData.phone,
//         city: formData.city,
//         country: formData.country,
//         createdAt: new Date().toISOString(),
//       };

//       await setDoc(doc(db, "users", user.uid), userDataToSave);

//       localStorage.setItem("user", JSON.stringify(userDataToSave));
//       navigate("/Profile", { state: { userData: userDataToSave } });

//       setUserData(userDataToSave);
//       setSuccess("Account created successfully!");
//       setAccountCreated(true);
//     } catch (err) {
//       console.error("Signup error:", err);
//       setError(err.message || "Account creation failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleGoogleSignIn = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const provider = new GoogleAuthProvider();
//       const result = await signInWithPopup(auth, provider);
//       const user = result.user;

//       const userDataToSave = {
//         uid: user.uid,
//         name: user.displayName || "",
//         email: user.email || "",
//         photoURL: user.photoURL || "",
//         phone: "",
//         city: "",
//         country: "",
//         createdAt: new Date().toISOString(),
//       };

//       await setDoc(doc(db, "users", user.uid), userDataToSave, { merge: true });

//       localStorage.setItem("user", JSON.stringify(userDataToSave));

//       setUserData(userDataToSave);
//       setSuccess("Signed in with Google!");
//       setAccountCreated(true);
//     } catch (err) {
//       console.error("Google sign-in error:", err);
//       setError("Google sign-in failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return accountCreated ? (
//     <ProfileSection userData={userData} />
//   ) : (
//     <div className="min-h-screen bg-white flex items-center justify-center px-4 py-8 text-black">
//       <div className="bg-white rounded-xl shadow-lg w-full max-w-5xl flex flex-col lg:flex-row overflow-hidden">
//         <div className="hidden lg:flex flex-col justify-center items-center bg-white w-full lg:w-1/2 p-8">
//           <img src="/Eventora.png" alt="Eventora" className="w-64" />
//           <h2 className="text-2xl font-bold mt-6">Welcome to Eventora</h2>
//           <p className="mt-2 text-center">Create your account to join!</p>
//         </div>

//         <div className="w-full lg:w-1/2 p-6 sm:p-10 bg-white">
//           <h2 className="text-2xl font-semibold text-center mb-6">Create Your Account</h2>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               type="text"
//               placeholder="Full Name"
//               required
//               className="w-full border border-gray-300 px-4 py-2 rounded-md"
//             />

//             <label className="flex justify-center items-center border border-dashed border-gray-300 bg-white px-3 py-4 rounded-md cursor-pointer text-gray-600 hover:border-gray-400">
//               <span className="text-sm">Upload Profile Photo</span>
//               <input
//                 id="photo"
//                 name="photo"
//                 onChange={handleChange}
//                 type="file"
//                 className="sr-only"
//               />
//             </label>

//             {previewUrl && (
//               <img
//                 src={previewUrl}
//                 alt="Preview"
//                 className="w-20 h-20 rounded-full mt-2 border object-cover mx-auto"
//               />
//             )}

//             <input
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               type="email"
//               placeholder="Email Address"
//               required
//               className="w-full border border-gray-300 px-4 py-2 rounded-md"
//             />

//             <input
//               name="phone"
//               value={formData.phone}
//               onChange={handleChange}
//               type="tel"
//               placeholder="Phone Number (e.g. +1234567890)"
//               required
//               className="w-full border border-gray-300 px-4 py-2 rounded-md"
//             />

//             <input
//               name="city"
//               value={formData.city}
//               onChange={handleChange}
//               type="text"
//               placeholder="City"
//               required
//               className="w-full border border-gray-300 px-4 py-2 rounded-md"
//             />

//             <input
//               name="country"
//               value={formData.country}
//               onChange={handleChange}
//               type="text"
//               placeholder="Country"
//               required
//               className="w-full border border-gray-300 px-4 py-2 rounded-md"
//             />

//             <div className="relative">
//               <input
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Password"
//                 required
//                 className="w-full border border-gray-300 px-4 py-2 rounded-md"
//               />
//               <span
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
//               >
//                 {showPassword ? (
//                   <IoEyeSharp className="w-6" />
//                 ) : (
//                   <FaEyeSlash className="w-6" />
//                 )}
//               </span>
//             </div>

//             {error && <p className="text-red-600 text-sm text-center">{error}</p>}
//             {success && <p className="text-green-600 text-sm text-center">{success}</p>}

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition"
//             >
//               {loading ? "Creating Account..." : "Sign Up"}
//             </button>

//             <button
//               type="button"
//               onClick={handleGoogleSignIn}
//               className="mt-4 w-full flex items-center justify-center bg-white border border-gray-300 rounded-lg shadow-sm px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
//             >
//               <svg className="h-5 w-5 mr-2" viewBox="0 0 48 48">
//                 <path fill="#EA4335" d="M24 9.5c3.33 0 6.01 1.2 7.85 2.93l5.86-5.86C34.9 3.24 29.8 1 24 1 14.73 1 6.94 6.9 3.24 14.61l6.92 5.37C12.35 14.3 17.7 9.5 24 9.5z" />
//                 <path fill="#34A853" d="M24 46c6.48 0 11.9-2.17 15.87-5.9l-7.4-6.06c-2.14 1.4-4.9 2.2-8.47 2.2-6.27 0-11.6-4.82-13.6-11.25l-7.22 5.56C7.1 40.2 14.91 46 24 46z" />
//                 <path fill="#4A90E2" d="M46.24 24.58c0-1.52-.12-3.04-.35-4.49H24v8.5h12.5c-.54 3.07-2.22 5.66-4.72 7.42l7.4 6.06c4.34-4.01 6.85-9.9 6.85-15.49z" />
//                 <path fill="#FBBC05" d="M10.4 27.45c-.5-1.48-.78-3.04-.78-4.7s.28-3.22.78-4.7L3.24 14.61C1.7 17.94 1 21.4 1 24.95s.7 7 2.24 10.34l7.16-5.58z" />
//               </svg>
//               Sign up with Google
//             </button>
//           </form>

//           <p className="text-sm text-center mt-6">
//             Already have an account?
//             <NavLink to="/login" className="text-blue-500 font-medium ml-1 underline">
//               Login
//             </NavLink>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignInForm;

import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";
import {
  auth,
  storage,
  db,
} from "../../../firebase.config";
import { doc, setDoc } from "firebase/firestore";
import ProfileSection from "../proFile";
import { IoEyeSharp } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";

const SignInForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    photo: null,
    email: "",
    password: "",
    phone: "",
    city: "",
    country: "",
  });
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [accountCreated, setAccountCreated] = useState(false);
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();
  const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all duration-200 bg-white text-black placeholder-gray-500";

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo" && files.length > 0) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, photo: file }));
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validatePassword = (password) => {
    const rules = [];
    if (!/[A-Z]/.test(password)) rules.push("one uppercase");
    if (!/[a-z]/.test(password)) rules.push("one lowercase");
    if (!/[0-9]/.test(password)) rules.push("one number");
    if (!/[^A-Za-z0-9]/.test(password)) rules.push("one special character");
    if (password.length < 6) rules.push("minimum 6 characters");
    return rules;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const missingRules = validatePassword(formData.password);
    if (missingRules.length > 0) {
      setError(`Password must include ${missingRules.join(", ")}.`);
      setLoading(false);
      return;
    }

    try {
      const { user } = await createUserWithEmailAndPassword(auth, formData.email, formData.password);

      let photoURL = "";
      if (formData.photo) {
        const photoRef = ref(storage, `users/${user.uid}/profile.jpg`);
        await uploadBytes(photoRef, formData.photo);
        photoURL = await getDownloadURL(photoRef);
      }

      await updateProfile(user, {
        displayName: formData.name,
        photoURL,
      });

      const userDataToSave = {
        uid: user.uid,
        name: formData.name,
        email: formData.email,
        photoURL,
        phone: formData.phone,
        city: formData.city,
        country: formData.country,
        createdAt: new Date().toISOString(),
      };

      await setDoc(doc(db, "users", user.uid), userDataToSave);
      localStorage.setItem("user", JSON.stringify(userDataToSave));
      setUserData(userDataToSave);
      setAccountCreated(true);
      setSuccess("Account created successfully!");
      navigate("/Profile", { state: { userData: userDataToSave } });
    } catch (err) {
      setError(err.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userDataToSave = {
        uid: user.uid,
        name: user.displayName || "",
        email: user.email || "",
        photoURL: user.photoURL || "",
        phone: "",
        city: "",
        country: "",
        createdAt: new Date().toISOString(),
      };

      await setDoc(doc(db, "users", user.uid), userDataToSave, { merge: true });
      localStorage.setItem("user", JSON.stringify(userDataToSave));
      setUserData(userDataToSave);
      setAccountCreated(true);
      setSuccess("Signed in with Google!");
    } catch (err) {
      setError("Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  if (accountCreated) return <ProfileSection userData={userData} />;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-white">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row shadow-lg rounded-2xl overflow-hidden bg-white">
        {/* Left visual */}
        <div className="w-full lg:w-1/2 bg-gray-50 p-8 flex flex-col items-center justify-center">
          <img src="/Eventora.png" alt="Eventora" className="w-32 sm:w-40 md:w-52 mb-4" />
          <h2 className="text-xl font-semibold text-center text-gray-800">Welcome to Eventora</h2>
          <p className="text-center text-gray-600 mt-2 text-sm sm:text-base">Create your account and start exploring.</p>
          {previewUrl && (
            <img src={previewUrl} alt="Preview" className="w-24 h-24 mt-6 rounded-full object-cover border" />
          )}
        </div>

        {/* Right form */}
        <div className="w-full lg:w-1/2 p-6 sm:p-10">
          <h2 className="text-2xl font-semibold text-center text-gray-900 mb-6">Create Account</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input name="name" value={formData.name} onChange={handleChange} required placeholder="Full Name" className={inputClass} />
            <label className="block text-black cursor-pointer text-center border border-dashed border-gray-300 px-4 py-3 rounded-md hover:border-gray-400">
              Upload Profile Photo
              <input name="photo" type="file" onChange={handleChange} className="sr-only" />
            </label>
            <input name="email" value={formData.email} onChange={handleChange} type="email" required placeholder="Email Address" className={inputClass} />
            <input name="phone" value={formData.phone} onChange={handleChange} type="tel" required placeholder="Phone Number" className={inputClass} />
            <input name="city" value={formData.city} onChange={handleChange} required placeholder="City" className={inputClass} />
            <input name="country" value={formData.country} onChange={handleChange} required placeholder="Country" className={inputClass} />
            <div className="relative">
              <input
                name="password"
                value={formData.password}
                onChange={handleChange}
                type={showPassword ? "text" : "password"}
                required
                placeholder="Password"
                className={inputClass}
              />
              <span
                className="absolute text-black right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <IoEyeSharp /> : <FaEyeSlash />}
              </span>
            </div>

            {error && <p className="text-sm text-red-600 text-center">{error}</p>}
            {success && <p className="text-sm text-green-600 text-center">{success}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-md font-semibold hover:bg-gray-800 transition"
            >
              {loading ? "Creating..." : "Sign Up"}
            </button>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="mt-3 w-full border text-black border-gray-300 text-sm py-2 rounded-md flex items-center justify-center hover:bg-gray-100"
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 mr-2" />
              Sign up with Google
            </button>
          </form>

          <p className="text-sm text-black font-semibold text-center mt-6">
            Already have an account?
            <NavLink to="/login" className="text-blue-500 ml-1 underline">Login</NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInForm;

