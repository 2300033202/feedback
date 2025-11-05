import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import SignUp from "./SignUp";

const Login = () => {
  const [isSignin, setIsSignin] = useState(true);
  const [loading, setLoading] = useState(false);
  const emailRef = useRef();
  const pwdRef = useRef();
  const navigate = useNavigate();

  const showSignin = () => {
    setIsSignin(true);
    if (emailRef.current) emailRef.current.value = "";
    if (pwdRef.current) pwdRef.current.value = "";
  };

  const showSignup = () => setIsSignin(false);

  // ✅ FORGET PASSWORD
  const forgetPassword = async () => {
    const email = emailRef.current?.value.trim();
    if (!email || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      return alert("Enter a valid email");
    }

    try {
      const res = await fetch(`http://localhost:8419/users/forgetpassword/${email}`);
      const text = await res.text();
      const [code, msg] = text.split("::");
      alert(msg || text);
    } catch (err) {
      alert(err.message || "Server error");
    }
  };

  // ✅ SIGNIN HANDLER
  const signin = async (e) => {
    e?.preventDefault();

    const email = emailRef.current?.value.trim();
    const password = pwdRef.current?.value;

    if (!email || !password) return alert("Please fill all fields");
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) return alert("Invalid email format");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8419/users/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const text = await res.text();

      if (!text) return alert("Server error");

      // ✅ Backend format → "200::<token>::<fullname>::<role>"
      const parts = text.split("::");

      const code = parts[0];
      const token = parts[1];
      const fullname = parts[2];
      const role = parts[3];

      if (code !== "200") {
        alert("Invalid credentials");
        return;
      }

      // ✅ Save in LocalStorage (main)
      localStorage.setItem("token", token);
      localStorage.setItem("fullname", fullname);
      localStorage.setItem("role", role);
      localStorage.setItem("email", email);

      // ✅ Save in SessionStorage (optional)
      sessionStorage.setItem("fullname", fullname);
      sessionStorage.setItem("email", email);

      alert("Login successful!");

      setTimeout(() => {
        if (role?.toUpperCase() === "ADMIN") navigate("/admin");
        else if (role?.toUpperCase() === "OFFICER") navigate("/officerdashboard");
        else navigate("/dashboard");
      }, 300);

    } catch (err) {
      alert(err.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        <h1 className="text-center text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          Officer Grievance Portal
        </h1>

        {isSignin ? (
          <form onSubmit={signin} className="space-y-4">

            {/* ✅ Email */}
            <div>
              <label className="block text-sm font-medium text-purple-700">Email</label>
              <input
                ref={emailRef}
                type="email"
                placeholder="Enter your email"
                className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* ✅ Password */}
            <div>
              <label className="block text-sm font-medium text-purple-700">Password</label>
              <input
                ref={pwdRef}
                type="password"
                placeholder="Enter your password"
                className="w-full h-12 border border-gray-300 rounded-lg bg-gray-50 px-4 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* ✅ Forgot Password */}
            <div className="text-center text-xs text-gray-600">
              <span
                onClick={forgetPassword}
                className="text-pink-500 cursor-pointer hover:underline"
              >
                Forgot Password?
              </span>
            </div>

            {/* ✅ Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full h-12 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white rounded-lg font-semibold text-lg transition-all shadow-md ${loading ? "opacity-50 cursor-not-allowed" : "hover:from-yellow-400 hover:via-pink-500 hover:to-purple-700"}`}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            {/* ✅ Switch to Signup */}
            <p className="text-center text-sm mt-4 text-gray-600">
              New user?{" "}
              <span
                onClick={showSignup}
                className="text-pink-500 font-medium cursor-pointer hover:underline"
              >
                Sign Up
              </span>
            </p>
          </form>
        ) : (
          <SignUp showSignin={showSignin} />
        )}
      </div>
    </div>
  );
};

export default Login;
