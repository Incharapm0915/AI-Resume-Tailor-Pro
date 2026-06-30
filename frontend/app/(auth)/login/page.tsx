"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Zap, Mail, Lock, ArrowRight, Eye, EyeOff, X } from "lucide-react";
import { saveAuth } from "../../lib/auth";

const API = "http://127.0.0.1:8000/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password });
      saveAuth(res.data.token, res.data.user);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.detail || "Login failed. Please try again.");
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
          transition={{ duration: 6, repeat: Infinity }}
          style={{
            position: "absolute", top: "15%", left: "15%",
            width: 400, height: 400, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)",
            filter: "blur(50px)"
          }}
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{
            position: "absolute", bottom: "15%", right: "15%",
            width: 500, height: 500, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)",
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
            Welcome back
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 15 }}>
            Sign in to your account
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
                borderRadius: 12, padding: "0 16px", height: 50,
                transition: "border-color 0.2s"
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
                borderRadius: 12, padding: "0 16px", height: 50,
                transition: "border-color 0.2s"
              }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
              >
                <Lock size={16} color="rgba(255,255,255,0.3)" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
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
              {loading ? "Signing in..." : <><span>Sign In</span> <ArrowRight size={18} /></>}
            </motion.button>
          </form>

          <div style={{
            textAlign: "center", marginTop: 24,
            fontSize: 14, color: "rgba(255,255,255,0.35)"
          }}>
            Don&apos;t have an account?{" "}
            <motion.span
              whileHover={{ color: "#a5b4fc" }}
              onClick={() => router.push("/signup")}
              style={{
                color: "#6366f1", fontWeight: 700,
                cursor: "pointer", transition: "color 0.2s"
              }}
            >
              Sign up free
            </motion.span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
