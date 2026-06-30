"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Zap, Mail, Lock, User, ArrowRight, Eye, EyeOff, X, CheckCircle } from "lucide-react";
import { saveAuth } from "../../lib/auth";

const API = "http://127.0.0.1:8000/api";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const passwordStrength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColor = ["transparent", "#ef4444", "#f59e0b", "#22c55e"][passwordStrength];
  const strengthLabel = ["", "Weak", "Good", "Strong"][passwordStrength];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) { setError("Email and password are required."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/register`, { email, password, full_name: fullName });
      saveAuth(res.data.token, res.data.user);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.detail || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex",
      alignItems: "center", justifyContent: "center",
      padding: "40px 20px", position: "relative", overflow: "hidden"
    }}>
      {/* Background blobs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 7, repeat: Infinity }}
          style={{
            position: "absolute", top: "10%", right: "15%",
            width: 450, height: 450, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)",
            filter: "blur(50px)"
          }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 9, repeat: Infinity }}
          style={{
            position: "absolute", bottom: "10%", left: "10%",
            width: 500, height: 500, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
            filter: "blur(60px)"
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{ width: "100%", maxWidth: 440, position: "relative", zIndex: 1 }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push("/")}
            style={{
              display: "inline-flex", alignItems: "center",
              gap: 10, cursor: "pointer", marginBottom: 28
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(99,102,241,0.4)"
            }}>
              <Zap size={20} color="white" />
            </div>
            <span style={{ fontWeight: 900, fontSize: 22 }}>ResumAI</span>
          </motion.div>
          <h1 style={{ fontSize: 30, fontWeight: 900, letterSpacing: "-1px", marginBottom: 8 }}>
            Create your account
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 15 }}>
            Free forever — no credit card needed
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 24, padding: 36
        }}>
          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: 12, padding: "12px 16px",
                  marginBottom: 24, display: "flex",
                  alignItems: "center", gap: 8,
                  color: "#fca5a5", fontSize: 14
                }}
              >
                <X size={15} /> {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Full Name */}
            <div>
              <label style={{
                display: "block", fontSize: 13, fontWeight: 600,
                color: "rgba(255,255,255,0.5)", marginBottom: 8,
                textTransform: "uppercase", letterSpacing: 1
              }}>
                Full Name <span style={{ color: "rgba(255,255,255,0.25)", fontWeight: 400 }}>(optional)</span>
              </label>
              <div style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12, padding: "0 16px", height: 50
              }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
              >
                <User size={16} color="rgba(255,255,255,0.3)" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  style={{
                    flex: 1, background: "transparent", border: "none",
                    outline: "none", color: "white", fontSize: 15,
                    fontFamily: "inherit"
                  }}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={{
                display: "block", fontSize: 13, fontWeight: 600,
                color: "rgba(255,255,255,0.5)", marginBottom: 8,
                textTransform: "uppercase", letterSpacing: 1
              }}>
                Email
              </label>
              <div style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12, padding: "0 16px", height: 50
              }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
              >
                <Mail size={16} color="rgba(255,255,255,0.3)" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  suppressHydrationWarning
                  style={{
                    flex: 1, background: "transparent", border: "none",
                    outline: "none", color: "white", fontSize: 15,
                    fontFamily: "inherit"
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{
                display: "block", fontSize: 13, fontWeight: 600,
                color: "rgba(255,255,255,0.5)", marginBottom: 8,
                textTransform: "uppercase", letterSpacing: 1
              }}>
                Password
              </label>
              <div style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12, padding: "0 16px", height: 50
              }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
              >
                <Lock size={16} color="rgba(255,255,255,0.3)" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  style={{
                    flex: 1, background: "transparent", border: "none",
                    outline: "none", color: "white", fontSize: 15,
                    fontFamily: "inherit"
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  style={{
                    background: "none", border: "none",
                    color: "rgba(255,255,255,0.3)",
                    cursor: "pointer", padding: 0, display: "flex"
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {/* Strength bar */}
              {password.length > 0 && (
                <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    flex: 1, height: 4,
                    background: "rgba(255,255,255,0.07)",
                    borderRadius: 999, overflow: "hidden"
                  }}>
                    <motion.div
                      animate={{ width: `${(passwordStrength / 3) * 100}%` }}
                      style={{ height: "100%", background: strengthColor, borderRadius: 999 }}
                    />
                  </div>
                  <span style={{ fontSize: 12, color: strengthColor, fontWeight: 600, minWidth: 40 }}>
                    {strengthLabel}
                  </span>
                </div>
              )}
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              style={{
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                color: "white", border: "none", borderRadius: 12,
                padding: "15px 0", fontWeight: 800, fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                display: "flex", alignItems: "center",
                justifyContent: "center", gap: 8,
                boxShadow: "0 0 30px rgba(99,102,241,0.3)",
                fontFamily: "inherit", marginTop: 4
              }}
            >
              {loading ? "Creating account..." : <><span>Create Account</span> <ArrowRight size={18} /></>}
            </motion.button>
          </form>

          {/* Perks */}
          <div style={{
            display: "flex", flexDirection: "column", gap: 8,
            marginTop: 24, paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.06)"
          }}>
            {["Free forever", "No credit card required", "Instant access"].map((perk, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 8,
                fontSize: 13, color: "rgba(255,255,255,0.4)"
              }}>
                <CheckCircle size={14} color="#6366f1" /> {perk}
              </div>
            ))}
          </div>

          <div style={{
            textAlign: "center", marginTop: 20,
            fontSize: 14, color: "rgba(255,255,255,0.35)"
          }}>
            Already have an account?{" "}
            <motion.span
              whileHover={{ color: "#a5b4fc" }}
              onClick={() => router.push("/login")}
              style={{
                color: "#6366f1", fontWeight: 700,
                cursor: "pointer", transition: "color 0.2s"
              }}
            >
              Sign in
            </motion.span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
