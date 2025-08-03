import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  fetchSignInMethodsForEmail,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "../../../firebase.config";
import { IoEyeSharp } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa6";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const methods = await fetchSignInMethodsForEmail(auth, email);
      if (methods.length > 0 && !methods.includes("password")) {
        setError("This email is registered with another provider. Try Google login.");
        return;
      }

      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      localStorage.setItem("userPhoto", user.photoURL || "");
      localStorage.setItem("userName", user.displayName || "");
      navigate("/");
    } catch {
      setError("Google login failed. Try again.");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-lg">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800">Log in</h2>
          <p className="mt-1 text-sm text-gray-500">Welcome back! Please log in to continue.</p>
        </div>

        {error && (
          <p className="text-red-600 text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2  border rounded-lg bg-gray-50 text-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg bg-gray-50 text-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-600 cursor-pointer"
              >
                {showPassword ? <IoEyeSharp size={20} /> : <FaEyeSlash size={18} />}
              </span>
            </div>
            <div className="text-right mt-2">
              <NavLink
                to="/reset-password"
                className="text-sm text-indigo-600 hover:underline"
              >
                Forgot password?
              </NavLink>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-500 transition"
          >
            Log in
          </button>
        </form>

        <div className="my-4 text-center text-gray-500 text-sm">or</div>

        <button
          onClick={handleGoogleLogin}
          className="w-full py-2 bg-white border flex items-center justify-center rounded-lg hover:bg-gray-100 transition text-black"
        >
          <svg className="h-5 w-5 mr-2" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.4 0 6.4 1.2 8.7 3.1l6.4-6.4C34.6 2.5 29.7 0 24 0 14.6 0 6.5 6.3 2.6 15l7.8 6.1C12.1 14.3 17.5 9.5 24 9.5z" />
            <path fill="#34A853" d="M46.1 24.4c0-1.5-.1-2.9-.4-4.3H24v8.2h12.5c-.6 3-2.2 5.6-4.7 7.4l7.5 5.8c4.4-4.1 7.1-10.2 7.1-17.1z" />
            <path fill="#FBBC05" d="M10.4 28.9c-1-3-1-6.2 0-9.2L2.6 13.5c-3.6 6.9-3.6 15.2 0 22.1l7.8-6.7z" />
            <path fill="#4285F4" d="M24 47.5c5.7 0 10.5-1.9 14-5.1l-7.5-5.8c-2 1.4-4.5 2.2-7.5 2.2-6.5 0-12-4.8-13.7-11.3l-7.8 6.1c3.8 8.7 11.9 15 22.5 15z" />
          </svg>
          Log in with Google
        </button>

        <p className="text-sm text-center mt-6 text-gray-700">
          Don’t have an account?{" "}
          <NavLink to="/signin" className="text-indigo-600 hover:underline font-medium">
            Sign up
          </NavLink>
        </p>
      </div>
    </main>
  );
};

export default LoginForm;
