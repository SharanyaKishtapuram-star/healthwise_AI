// src/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./firebase"; // keep your firebase file as ./firebase
import "./login.css";

/* --- icons --- (same as before) */
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 533.5 544.3">
    <path fill="#4285F4" d="M533.5 278.4c0-18.4-1.6-36.2-4.6-53.5H272v101.2h147.3c-6.4 34.7-25.8 64.1-55 83.8v69.6h88.9c52.2-48 82.3-118.7 82.3-201.1z"/>
    <path fill="#34A853" d="M272 544.3c74 0 136-24.4 181.3-66.3l-88.9-69.6c-24.8 16.7-56.5 26.6-92.4 26.6-71 0-131.2-48-152.7-112.6H28.1v70.9C73.9 482.8 167.7 544.3 272 544.3z"/>
    <path fill="#FBBC05" d="M119.3 325.9c-5.6-16.7-8.8-34.6-8.8-53s3.1-36.3 8.8-53.1V149h-91.8C6.1 188.2 0 226.4 0 272c0 45.5 6.1 83.7 27.5 123l91.8-69.1z"/>
    <path fill="#EA4335" d="M272 107.7c39.9 0 75.7 13.7 103.9 40.8l78-78C405.9 25.6 345.9 0 272 0 167.7 0 73.9 61.6 28.1 149l91.8 70.9C140.8 155.9 201 107.7 272 107.7z"/>
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11A2.5 2.5 0 0 1 19.5 20h-15A2.5 2.5 0 0 1 2 17.5v-11z" stroke="#9AA3B2" strokeWidth="1.2"/>
    <path d="M3.5 6.8l7 5 7-5" stroke="#9AA3B2" strokeWidth="1.2"/>
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="10" width="16" height="10" rx="2" stroke="#9AA3B2" strokeWidth="1.2" />
    <path d="M8 10V8a4 4 0 1 1 8 0v2" stroke="#9AA3B2" strokeWidth="1.2"/>
  </svg>
);

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const navigate = useNavigate();

  // called after successful sign-in to set user state and navigate
  const handleLoginSuccess = (userObj) => {
    // Normalize user object for app state
    const u = {
      uid: userObj.uid,
      name: userObj.displayName || userObj.email.split("@")[0],
      email: userObj.email,
      photoURL: userObj.photoURL || null,
    };
    if (typeof setUser === "function") setUser(u);
    navigate("/dashboard");
  };

  // Google popup sign-in (Firebase)
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      handleLoginSuccess(user);
    } catch (error) {
      console.error("Google sign-in error:", error);
      alert("Google sign-in failed: " + (error.message || error));
    }
  };

  // Basic email/password demo sign-in (replace with real backend auth)
  const handleEmailSignIn = (e) => {
    e.preventDefault();
    if (!email || !pw) {
      alert("Please enter email and password (demo).");
      return;
    }
    // Demo: create a fake user object and continue
    const demoUser = {
      uid: "demo-" + Date.now(),
      displayName: email.split("@")[0],
      email,
    };
    handleLoginSuccess(demoUser);
  };

  return (
    <div className="lp-root">
      <div className="lp-card">
        <div className="lp-logo-wrap">
          <div className="lp-logo-badge">
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="30" fill="#ffffff" />
              <path d="M32 18c1.7 0 3 1.3 3 3v6h6a3 3 0 1 1 0 6h-6v6a3 3 0 1 1-6 0v-6h-6a3 3 0 1 1 0-6h6v-6c0-1.7 1.3-3 3-3z" fill="#8fd5f3"/>
            </svg>
          </div>
        </div>

        <h1 className="lp-title">Welcome to MediSense AI</h1>
        <div className="lp-sub">Sign in to continue</div>

        <form className="lp-form" onSubmit={handleEmailSignIn}>
          <button type="button" className="lp-google" onClick={handleGoogleSignIn}>
            <span className="g-icon"><GoogleIcon /></span>
            Continue with Google
          </button>

          <div className="lp-or">
            <span className="lp-line"></span>
            <span className="lp-or-text">OR</span>
            <span className="lp-line"></span>
          </div>

          <label className="lp-label">Email</label>
          <div className="lp-input">
            <span className="lp-left"><MailIcon /></span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label className="lp-label">Password</label>
          <div className="lp-input">
            <span className="lp-left"><LockIcon /></span>
            <input
              type="password"
              placeholder="••••••••"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
          </div>

          <button className="lp-signin" type="submit">Sign in</button>
        </form>

        <div className="lp-footer-links">
          <a className="lp-link">Forgot password?</a>
          <a className="lp-link">Need an account? <strong>Sign up</strong></a>
        </div>
      </div>
    </div>
  );
}
