import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isLoginMode, setIsLoginMode] = useState(true); // 🔄 Login aur Register mode ko switch karne ke liye state
  const [name, setName] = useState(""); // 📝 Sirf Register mode me kaam aayega
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleAuthAction = async () => {
    if (!email || !password || (!isLoginMode && !name)) {
      alert("Please fill all the details!");
      return;
    }

    try {
      if (isLoginMode) {
        // 🔐 LOGIN FLOW (Aapka original functionality)
        const res = await API.post("/auth/login", {
          email,
          password,
        });

        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      } else {
        // 📝 REGISTER FLOW (Proper Account Creation)
        await API.post("/auth/register", {
          name,
          email,
          password,
        });

        alert("Account created successfully! Please login now. 🎉");
        setIsLoginMode(true); // Account bante hi login window par redirect kar dega
        setName("");
      }
    } catch (err) {
      alert(err.response?.data?.message || (isLoginMode ? "Login failed" : "Registration failed"));
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="w-96 p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
        <h2 className="text-2xl font-bold text-white text-center mb-6">
          AI Mock Interview
        </h2>

        {/* NAME FIELD (Sirf tabhi dikhega jab user Register mode pe toggle karega) */}
        {!isLoginMode && (
          <>
            <label className="text-white text-sm">Full Name</label>
            <input
              className="w-full p-3 mb-4 mt-1 rounded-lg bg-white/90 outline-none text-slate-900"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </>
        )}

        {/* EMAIL */}
        <label className="text-white text-sm">Email</label>
        <input
          className="w-full p-3 mb-4 mt-1 rounded-lg bg-white/90 outline-none text-slate-900"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <label className="text-white text-sm">Password</label>
        <div className="relative mb-5 mt-1">
          <input
            className="w-full p-3 rounded-lg bg-white/90 outline-none pr-10 text-slate-900"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* EYE BUTTON (Aapka original feature) */}
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 cursor-pointer text-gray-600"
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          onClick={handleAuthAction}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg font-semibold transition cursor-pointer"
        >
          {isLoginMode ? "Login" : "Register / Create Account"}
        </button>

        {/* MODE TOGGLER BUTTON */}
        <div className="mt-4 text-center">
          <button
            onClick={() => setIsLoginMode(!isLoginMode)}
            className="text-white text-sm opacity-80 hover:opacity-100 hover:underline cursor-pointer transition"
          >
            {isLoginMode 
              ? "Don't have an account? Register here 🚀" 
              : "Already have an account? Login here"
            }
          </button>
        </div>

        <p className="text-center text-white text-sm mt-4 opacity-70">
          Crack interviews with AI 🚀
        </p>
      </div>
    </div>
  );
}