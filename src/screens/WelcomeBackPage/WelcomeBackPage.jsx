import { useState, useEffect } from "react";
import "../../styles/Welcome-back.css";
import { useNavigate, useSearchParams } from "react-router-dom";

// Mock user database (In production, replace with an API request to your backend)
const REGISTERED_USERS = [
  { emailOrPhone: "farmer@tomalink.com", password: "password123", role: "farmer" },
  { emailOrPhone: "storage@tomalink.com", password: "password123", role: "storage_facilitator" },
  { emailOrPhone: "buyer@tomalink.com", password: "password123", role: "buyer" },
];

// Helper to format role names cleanly (e.g., storage_facilitator -> Storage Facilitator)
const formatRole = (role) => {
  if (!role) return "USER";
  return role
    .split("_")
    .map((word) => word.toUpperCase())
    .join(" ");
};

const WelcomeBack = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Read selected role from URL query param (?role=farmer, etc.)
  const selectedRole = searchParams.get("role") || "";
  const displayRole = formatRole(selectedRole);

  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Handle standard form login
  const handleLogin = (e) => {
    e.preventDefault();

    const userMatch = REGISTERED_USERS.find(
      (user) =>
        user.emailOrPhone.toLowerCase() === emailOrPhone.trim().toLowerCase() &&
        user.password === password
    );

    if (userMatch) {
      setErrorMsg("");
      // Store session data locally
      localStorage.setItem("userRole", selectedRole || userMatch.role);
      localStorage.setItem("userEmail", userMatch.emailOrPhone);
      
      navigate("/mainpage");
    } else {
      setErrorMsg("Invalid credentials. Please check your details and try again.");
    }
  };

  // Google OAuth Response Handler
  const handleGoogleCallback = (response) => {
    if (response.credential) {
      // Decode JWT token payload (Optional: Send response.credential to backend)
      const base64Url = response.credential.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );

      const googleUser = JSON.parse(jsonPayload);

      localStorage.setItem("userRole", selectedRole || "user");
      localStorage.setItem("userEmail", googleUser.email);
      localStorage.setItem("userName", googleUser.name);

      navigate("/mainpage");
    }
  };

  // Initialize Google Sign-In SDK
  useEffect(() => {
    /* global google */
    if (window.google?.accounts?.id) {
      window.google.accounts.id.initialize({
        client_id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com", // Replace with your OAuth Client ID from Google Cloud Console
        callback: handleGoogleCallback,
      });

      window.google.accounts.id.renderButton(
        document.getElementById("googleSignInDiv"),
        { theme: "outline", size: "large", width: "100%" }
      );
    }
  }, []);

  return (
    <main className="container">
      <div className="page-logo">
        <img src="/Tomalink-logo.jpeg" alt="TomaLink Logo" width="120px" height="auto" />
      </div>

      <header className="welcome-text">
        <h1>WELCOME, {displayRole}!</h1>
      </header>

      <section className="log-or-sign">
        <form onSubmit={handleLogin}>
          {errorMsg && (
            <div className="error-message" style={{ color: "red", marginBottom: "1rem" }}>
              {errorMsg}
            </div>
          )}

          <div className="email-phone">
            <label htmlFor="email_or_phone">Email or Phone:</label>
            <input
              className="custom-input"
              type="text"
              name="email_or_phone"
              id="email_or_phone"
              placeholder="Email or Phone number"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              autoComplete="on"
              required
              autoFocus
            />
          </div>

          <div className="password">
            <label htmlFor="password">Password:</label>
            <input
              className="custom-input"
              type="password"
              name="password"
              id="password"
              minLength="8"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="forgot-pass">
            <p style={{ cursor: "pointer" }} onClick={() => navigate("/forgot-password")}>
              Forgot Password?
            </p>
          </div>

          <div className="login-btn-container">
            <button className="login-btn" type="submit">
              Log in
            </button>
          </div>

          <div className="create-acc-container">
            <button
              className="create-acc-btn"
              type="button"
              onClick={() => navigate(`/signup?role=${selectedRole}`)}
            >
              Create account
            </button>
          </div>

          <div className="divider" >
            <span>or continue with</span>
          </div>

          {/* Google Sign-In Container */}
<div className="google-container">
  <div id="googleSignInDiv"></div>
</div>
        </form>
      </section>
    </main>
  );
};

export default WelcomeBack;
