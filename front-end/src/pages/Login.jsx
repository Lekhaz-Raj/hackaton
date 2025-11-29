import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/auth";

// Password strength function
function getPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[A-Z]/.test(password) || /[^A-Za-z0-9]/.test(password)) score++;

  if (score === 0) return "";
  if (score === 1) return "Weak";
  if (score === 2) return "Medium";
  return "Strong";
}

export default function Login() {
  const navigate = useNavigate();

  // States
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [role, setRole] = useState("");
  const [adminKey, setAdminKey] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const strength = getPasswordStrength(password);

  // Validation
  const validate = () => {
    let err = {};

    if (!email.trim()) err.email = "*Required";
    if (!password.trim()) err.password = "*Required";

    if (isSignup) {
      if (!name.trim()) err.name = "*Required";
      if (!confirmPassword.trim()) err.confirmPassword = "*Required";
      if (password !== confirmPassword) {
        err.confirmPassword = "Passwords do not match";
      }
    } else {
      if (!role) err.role = "*Required";
      if (role === "Admin" && !adminKey) err.adminKey = "*Required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // SIGNUP (User only)
  const handleSignup = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role: "User",
        }),
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.msg);
        setLoading(false);
        return;
      }

      alert("Signup successful! Please login.");
      setIsSignup(false);
    } catch (err) {
      alert("Server error");
    }
    setLoading(false);
  };

  // LOGIN
  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          role,
          adminKey: role === "Admin" ? adminKey : null,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.msg);
        setLoading(false);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      if (data.role === "Admin") navigate("/admin");
      else navigate("/user");
    } catch (err) {
      alert("Server error");
    }
    setLoading(false);
  };

  // SUBMIT
  const handleSubmit = () => {
    if (!validate()) return;
    if (isSignup) handleSignup();
    else handleLogin();
  };

  return (
    <div className="auth-page">
      <div className="auth-inner">
        
        {/* LEFT AI PANEL */}
        <motion.div
          className="login-illustration ai-panel"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="ai-content">
            <div className="ai-icon-container">
              <svg
                className="ai-icon"
                viewBox="0 0 24 24"
                fill="white"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12,2C6.486,2 2,6.486 2,12C2,17.514 6.486,22 12,22C17.514,22 22,17.514 22,12C22,6.486 17.514,2 12,2ZM15,14H9C8.447,14 8,13.553 8,13C8,12.447 8.447,12 9,12H15C15.553,12 16,12.447 16,13C16,13.553 15.553,14 15,14ZM15,10H9C8.447,10 8,9.553 8,9C8,8.447 8.447,8 9,8H15C15.553,8 16,8.447 16,9C16,9.553 15.553,10 15,10Z"/>
              </svg>
              <div className="ai-glow"></div>
            </div>

            <h2>AI-Powered Career Guidance</h2>
            <p>
              Explore 100+ career paths, get expert insight,  
              and let AI guide your journey.
            </p>
          </div>

          <div className="ai-waves">
            <div className="wave wave1"></div>
            <div className="wave wave2"></div>
            <div className="wave wave3"></div>
          </div>
        </motion.div>

        {/* RIGHT LOGIN/SIGNUP BOX */}
        <motion.div
          className="login-box"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="login-title">{isSignup ? "Sign Up" : "Login"}</h1>

          <p className="switch-text">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            <span
              className="switch-btn"
              onClick={() => {
                setIsSignup(!isSignup);
                setErrors({});
              }}
            >
              {isSignup ? "Login" : "Sign Up"}
            </span>
          </p>

          {/* SIGNUP NAME */}
          {isSignup && (
            <>
              <input
                type="text"
                className="login-select"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </>
          )}

          {/* EMAIL */}
          <input
            type="email"
            className="login-select"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}

          {/* PASSWORD */}
          <input
            type="password"
            className="login-select"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}

          {/* STRENGTH */}
          {isSignup && password && (
            <div className="strength-wrapper">
              Strength: {strength}
            </div>
          )}

          {/* CONFIRM PASSWORD */}
          {isSignup && (
            <>
              <input
                type="password"
                className="login-select"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {errors.confirmPassword && (
                <p className="error-text">{errors.confirmPassword}</p>
              )}
            </>
          )}

          {/* ROLE (Login only) */}
          {!isSignup && (
            <>
              <select
                className="login-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="">Select role</option>
                <option value="Admin">Admin</option>
                <option value="User">User</option>
              </select>
              {errors.role && <p className="error-text">{errors.role}</p>}
            </>
          )}

          {/* ADMIN KEY */}
          {!isSignup && role === "Admin" && (
            <>
              <input
                type="password"
                className="login-select"
                placeholder="Enter admin key"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
              />
              {errors.adminKey && (
                <p className="error-text">{errors.adminKey}</p>
              )}
            </>
          )}

          {/* SUBMIT */}
          <button className="login-btn" onClick={handleSubmit} disabled={loading}>
            {loading
              ? "Please wait..."
              : isSignup
              ? "Create Account"
              : "Login"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
