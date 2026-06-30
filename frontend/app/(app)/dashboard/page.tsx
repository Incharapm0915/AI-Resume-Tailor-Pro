"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  Upload, FileText, Briefcase, Mail,
  ArrowRight, Zap, X, CheckCircle,
  Loader2, Sparkles
} from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");

  const loadingSteps = [
    "Parsing your resume...",
    "Analyzing job description...",
    "Comparing with AI...",
    "Enhancing resume...",
    "Generating LaTeX...",
    "Sending to your email...",
  ];

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && (dropped.name.endsWith(".pdf") || dropped.name.endsWith(".docx"))) {
      setFile(dropped);
    } else {
      setError("Please upload a PDF or DOCX file.");
    }
  }, []);

  const handleSubmit = async () => {
    if (!file || !jobTitle || !jobDescription || !email) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    setLoadingStep(0);

    // Animate through loading steps
    const interval = setInterval(() => {
      setLoadingStep(prev => {
        if (prev < loadingSteps.length - 1) return prev + 1;
        return prev;
      });
    }, 4000);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("job_title", jobTitle);
      formData.append("job_description", jobDescription);
      formData.append("email", email);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/resume/analyze",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      clearInterval(interval);
      // Store results and navigate
      localStorage.setItem("resumeResults", JSON.stringify(response.data));
      router.push("/results");
    } catch (err: any) {
      clearInterval(interval);
      setError(err.response?.data?.detail || "Something went wrong. Try again.");
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12, padding: "14px 18px",
    color: "white", fontSize: 15, outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box" as const
  };

  const labelStyle = {
    fontSize: 13, fontWeight: 600,
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 1, marginBottom: 10,
    display: "block", textTransform: "uppercase" as const
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "white" }}>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed", inset: 0, zIndex: 200,
              background: "rgba(10,10,15,0.95)",
              backdropFilter: "blur(20px)",
              display: "flex", alignItems: "center",
              justifyContent: "center", flexDirection: "column"
            }}
          >
            {/* Glowing spinner */}
            <div style={{ position: "relative", marginBottom: 40 }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                style={{
                  width: 100, height: 100, borderRadius: "50%",
                  border: "3px solid transparent",
                  borderTopColor: "#6366f1",
                  borderRightColor: "#a855f7",
                }}
              />
              <div style={{
                position: "absolute", inset: 8,
                borderRadius: "50%",
                background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Zap size={32} color="#a855f7" />
              </div>
            </div>

            <motion.h2
              style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}
            >
              AI is Working its Magic ✨
            </motion.h2>

            <AnimatePresence mode="wait">
              <motion.p
                key={loadingStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{ color: "#a5b4fc", fontSize: 17, marginBottom: 40 }}
              >
                {loadingSteps[loadingStep]}
              </motion.p>
            </AnimatePresence>

            {/* Progress dots */}
            <div style={{ display: "flex", gap: 10 }}>
              {loadingSteps.map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    background: i <= loadingStep
                      ? "linear-gradient(135deg, #6366f1, #a855f7)"
                      : "rgba(255,255,255,0.1)",
                    scale: i === loadingStep ? 1.3 : 1
                  }}
                  style={{ width: 10, height: 10, borderRadius: "50%" }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div style={{ paddingTop: 60, paddingBottom: 80, minHeight: "100vh" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 40px" }}>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: "center", marginBottom: 50 }}
          >
            <h1 style={{
              fontSize: 48, fontWeight: 900,
              letterSpacing: "-2px", marginBottom: 16
            }}>
              Tailor Your{" "}
              <span style={{
                background: "linear-gradient(135deg, #6366f1, #a855f7, #d946ef)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>Resume</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 17 }}>
              Fill in the details below and let AI do the rest
            </p>
          </motion.div>

          {/* Steps indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              display: "flex", justifyContent: "center",
              gap: 8, marginBottom: 50
            }}
          >
            {["Upload Resume", "Job Details", "Email", "Analyze"].map((s, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 8
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: "linear-gradient(135deg, #6366f1, #a855f7)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 12, fontWeight: 700
                }}>
                  {i + 1}
                </div>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>{s}</span>
                {i < 3 && <div style={{ width: 30, height: 1, background: "rgba(255,255,255,0.1)" }} />}
              </div>
            ))}
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24, padding: 48
            }}
          >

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
                    borderRadius: 12, padding: "14px 18px",
                    marginBottom: 28, display: "flex",
                    alignItems: "center", gap: 10,
                    color: "#fca5a5", fontSize: 14
                  }}
                >
                  <X size={16} /> {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* File Upload */}
            <div style={{ marginBottom: 32 }}>
              <label style={labelStyle}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FileText size={14} /> Resume File
                </span>
              </label>
              <motion.div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => document.getElementById("fileInput")?.click()}
                animate={{
                  borderColor: dragOver ? "#6366f1" : file ? "#a855f7" : "rgba(255,255,255,0.1)",
                  background: dragOver ? "rgba(99,102,241,0.08)" : "rgba(255,255,255,0.02)"
                }}
                style={{
                  border: "2px dashed rgba(255,255,255,0.1)",
                  borderRadius: 16, padding: "40px 20px",
                  textAlign: "center", cursor: "pointer",
                  transition: "all 0.2s"
                }}
              >
                <input
                  id="fileInput" type="file"
                  accept=".pdf,.docx"
                  style={{ display: "none" }}
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
                {file ? (
                  <div>
                    <motion.div
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      style={{ marginBottom: 12 }}
                    >
                      <CheckCircle size={40} color="#a855f7" style={{ margin: "0 auto" }} />
                    </motion.div>
                    <div style={{ fontWeight: 700, color: "#a5b4fc", fontSize: 16 }}>{file.name}</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", marginTop: 4 }}>
                      {(file.size / 1024).toFixed(1)} KB • Click to change
                    </div>
                  </div>
                ) : (
                  <div>
                    <Upload size={36} color="rgba(255,255,255,0.2)" style={{ margin: "0 auto 16px" }} />
                    <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>
                      Drop your resume here
                    </div>
                    <div style={{ fontSize: 14, color: "rgba(255,255,255,0.3)" }}>
                      PDF or DOCX • Click to browse
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Job Title */}
            <div style={{ marginBottom: 28 }}>
              <label style={labelStyle}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Briefcase size={14} /> Job Title
                </span>
              </label>
              <input
                style={inputStyle}
                placeholder="e.g. Python Backend Developer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                onFocus={(e) => e.target.style.borderColor = "#6366f1"}
                onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
            </div>

            {/* Job Description */}
            <div style={{ marginBottom: 28 }}>
              <label style={labelStyle}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <FileText size={14} /> Job Description
                </span>
              </label>
              <textarea
                style={{ ...inputStyle, minHeight: 180, resize: "vertical", fontFamily: "inherit" }}
                placeholder="Paste the full job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                onFocus={(e) => e.target.style.borderColor = "#6366f1"}
                onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: 40 }}>
              <label style={labelStyle}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Mail size={14} /> Your Email
                </span>
              </label>
              <input
                style={inputStyle}
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={(e) => e.target.style.borderColor = "#6366f1"}
                onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                suppressHydrationWarning
              />
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", marginTop: 8 }}>
                Your tailored resume will be sent here
              </p>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: "100%",
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                color: "white", border: "none", borderRadius: 14,
                padding: "18px 0", fontWeight: 800, fontSize: 18,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                display: "flex", alignItems: "center",
                justifyContent: "center", gap: 10,
                boxShadow: "0 0 40px rgba(99,102,241,0.35)"
              }}
            >
              {loading ? (
                <><Loader2 size={22} className="animate-spin" /> Processing...</>
              ) : (
                <><Sparkles size={22} /> Analyze & Tailor My Resume <ArrowRight size={20} /></>
              )}
            </motion.button>

          </motion.div>

          {/* Bottom note */}
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              textAlign: "center", marginTop: 24,
              color: "rgba(255,255,255,0.2)", fontSize: 13
            }}
          >
            🔒 Your data is processed securely and never stored permanently
          </motion.p>

        </div>
      </div>
    </div>
  );
}