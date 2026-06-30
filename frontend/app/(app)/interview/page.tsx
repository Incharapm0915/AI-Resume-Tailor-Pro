"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, ChevronDown, ChevronUp,
  Code2, Heart, Users, ArrowRight, Loader2,
  Upload, FileText, CheckCircle, X
} from "lucide-react";

type Question = {
  category: "Technical" | "Behavioral" | "HR";
  question: string;
  answer: string;
};

const CATEGORIES = ["Technical", "Behavioral", "HR"] as const;

const CATEGORY_CONFIG = {
  Technical: {
    icon: <Code2 size={18} />,
    color: "#6366f1",
    bg: "rgba(99,102,241,0.15)",
    border: "rgba(99,102,241,0.3)",
    tag: "rgba(99,102,241,0.12)",
    tagText: "#a5b4fc",
  },
  Behavioral: {
    icon: <Heart size={18} />,
    color: "#a855f7",
    bg: "rgba(168,85,247,0.15)",
    border: "rgba(168,85,247,0.3)",
    tag: "rgba(168,85,247,0.12)",
    tagText: "#d8b4fe",
  },
  HR: {
    icon: <Users size={18} />,
    color: "#22c55e",
    bg: "rgba(34,197,94,0.15)",
    border: "rgba(34,197,94,0.3)",
    tag: "rgba(34,197,94,0.12)",
    tagText: "#86efac",
  },
};

export default function InterviewPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [jobDescription, setJobDescription] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [activeTab, setActiveTab] = useState<"Technical" | "Behavioral" | "HR">("Technical");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generated, setGenerated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptFile = (f: File) => {
    const ext = f.name.split(".").pop()?.toLowerCase();
    if (ext === "pdf" || ext === "docx" || ext === "doc") {
      setFile(f);
      setError("");
    } else {
      setError("Only PDF or DOCX files are supported.");
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) acceptFile(dropped);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleGenerate = async () => {
    if (!file) {
      setError("Please upload your resume (PDF or DOCX).");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please paste the job description.");
      return;
    }
    setError("");
    setLoading(true);
    setGenerated(false);
    setQuestions([]);
    setExpandedIndex(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("job_description", jobDescription);

      const res = await fetch("http://localhost:8000/api/interview/generate", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Failed to generate questions");
      }

      const data = await res.json();
      setQuestions(data.questions || []);
      setGenerated(true);
      setActiveTab("Technical");
    } catch (e: any) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filtered = questions.filter((q) => q.category === activeTab);

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "white", padding: "40px" }}>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 40 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: 999, padding: "6px 18px", fontSize: 13,
          color: "#a5b4fc", fontWeight: 600, marginBottom: 20
        }}>
          <Sparkles size={13} /> Interview Prep
        </div>
        <h1 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-2px", marginBottom: 12 }}>
          Interview Question{" "}
          <span style={{
            background: "linear-gradient(135deg, #6366f1, #a855f7, #d946ef)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>Generator</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 17 }}>
          Upload your resume + paste the job description — AI generates 15 interview questions with model answers
        </p>
      </motion.div>

      {/* Input Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}
      >
        {/* Left — File Upload */}
        <div>
          <label style={{
            fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.6)",
            display: "block", marginBottom: 10
          }}>
            Your Resume
          </label>

          <motion.div
            onDragOver={handleDragOver}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            animate={{
              borderColor: dragOver
                ? "#6366f1"
                : file
                ? "#a855f7"
                : "rgba(255,255,255,0.12)",
              background: dragOver
                ? "rgba(99,102,241,0.08)"
                : "rgba(255,255,255,0.02)",
            }}
            transition={{ duration: 0.2 }}
            style={{
              border: "2px dashed rgba(255,255,255,0.12)",
              borderRadius: 18, cursor: "pointer",
              minHeight: 280,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              textAlign: "center", padding: "32px 24px",
              position: "relative"
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.doc"
              style={{ display: "none" }}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) acceptFile(f);
              }}
            />

            <AnimatePresence mode="wait">
              {file ? (
                <motion.div
                  key="file-selected"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  style={{ width: "100%" }}
                >
                  <CheckCircle size={44} color="#a855f7" style={{ margin: "0 auto 16px" }} />
                  <div style={{ fontWeight: 700, color: "#a5b4fc", fontSize: 15, marginBottom: 6 }}>
                    {file.name}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", marginBottom: 20 }}>
                    {(file.size / 1024).toFixed(1)} KB — click to change
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      background: "rgba(239,68,68,0.1)",
                      border: "1px solid rgba(239,68,68,0.25)",
                      borderRadius: 8, padding: "6px 14px",
                      color: "#fca5a5", fontSize: 13, fontWeight: 600, cursor: "pointer"
                    }}
                  >
                    <X size={13} /> Remove
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="file-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    animate={{ y: dragOver ? -6 : 0 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Upload size={44} color={dragOver ? "#6366f1" : "rgba(255,255,255,0.18)"}
                      style={{ margin: "0 auto 16px" }} />
                  </motion.div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8, color: dragOver ? "#a5b4fc" : "rgba(255,255,255,0.8)" }}>
                    {dragOver ? "Drop it here!" : "Drop your resume here"}
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", marginBottom: 20 }}>
                    PDF or DOCX supported
                  </div>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    background: "rgba(99,102,241,0.12)",
                    border: "1px solid rgba(99,102,241,0.25)",
                    borderRadius: 8, padding: "8px 18px",
                    color: "#a5b4fc", fontSize: 13, fontWeight: 600
                  }}>
                    <FileText size={14} /> Browse files
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right — Job Description */}
        <div>
          <label style={{
            fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.6)",
            display: "block", marginBottom: 10
          }}>
            Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            style={{
              width: "100%", minHeight: 280,
              background: "rgba(255,255,255,0.02)",
              border: "2px dashed rgba(255,255,255,0.12)", borderRadius: 18,
              padding: "20px", color: "white", fontSize: 13,
              fontFamily: "inherit", resize: "vertical", outline: "none",
              lineHeight: 1.7, boxSizing: "border-box",
              transition: "border-color 0.2s"
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.12)")}
          />
        </div>
      </motion.div>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: 12, padding: "12px 18px", color: "#fca5a5",
              fontSize: 14, marginBottom: 20, display: "flex", alignItems: "center", gap: 8
            }}
          >
            <X size={15} /> {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Generate Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}
      >
        <motion.button
          whileHover={{ scale: loading ? 1 : 1.04 }}
          whileTap={{ scale: loading ? 1 : 0.97 }}
          onClick={handleGenerate}
          disabled={loading}
          style={{
            background: loading ? "rgba(99,102,241,0.4)" : "linear-gradient(135deg, #6366f1, #a855f7)",
            color: "white", border: "none", borderRadius: 14,
            padding: "16px 48px", fontWeight: 800, fontSize: 17,
            cursor: loading ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", gap: 10,
            boxShadow: loading ? "none" : "0 0 40px rgba(99,102,241,0.35)",
            fontFamily: "inherit"
          }}
        >
          {loading ? (
            <>
              <Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} />
              Generating Questions...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate 15 Interview Questions
              <ArrowRight size={20} />
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {generated && questions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
              {CATEGORIES.map((cat) => {
                const cfg = CATEGORY_CONFIG[cat];
                const count = questions.filter((q) => q.category === cat).length;
                return (
                  <motion.div
                    key={cat}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    style={{
                      background: cfg.bg, border: `1px solid ${cfg.border}`,
                      borderRadius: 20, padding: 24,
                      display: "flex", alignItems: "center", gap: 16
                    }}
                  >
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: `${cfg.color}22`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: cfg.color
                    }}>
                      {cfg.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 30, fontWeight: 900, color: cfg.color }}>{count}</div>
                      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>{cat} Questions</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Tab Bar */}
            <div style={{
              display: "flex", gap: 8, marginBottom: 24,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16, padding: 6, width: "fit-content"
            }}>
              {CATEGORIES.map((cat) => {
                const cfg = CATEGORY_CONFIG[cat];
                const isActive = activeTab === cat;
                return (
                  <motion.button
                    key={cat}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { setActiveTab(cat); setExpandedIndex(null); }}
                    style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "10px 22px", borderRadius: 12,
                      background: isActive ? cfg.bg : "transparent",
                      border: isActive ? `1px solid ${cfg.border}` : "1px solid transparent",
                      color: isActive ? cfg.color : "rgba(255,255,255,0.4)",
                      fontWeight: 700, fontSize: 14, cursor: "pointer",
                      fontFamily: "inherit", transition: "all 0.2s"
                    }}
                  >
                    {cfg.icon} {cat}
                  </motion.button>
                );
              })}
            </div>

            {/* Questions List */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filtered.map((q, i) => {
                const cfg = CATEGORY_CONFIG[q.category];
                const isOpen = expandedIndex === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: isOpen ? `1px solid ${cfg.border}` : "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 18, overflow: "hidden",
                      transition: "border-color 0.2s"
                    }}
                  >
                    <motion.div
                      whileHover={{ background: "rgba(255,255,255,0.04)" }}
                      onClick={() => setExpandedIndex(isOpen ? null : i)}
                      style={{
                        display: "flex", alignItems: "flex-start",
                        justifyContent: "space-between", gap: 16,
                        padding: "20px 24px", cursor: "pointer"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 999, flexShrink: 0,
                          background: cfg.tag,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: cfg.tagText, fontSize: 13, fontWeight: 800
                        }}>
                          {i + 1}
                        </div>
                        <div>
                          <div style={{
                            display: "inline-flex", alignItems: "center", gap: 6,
                            background: cfg.tag, borderRadius: 999,
                            padding: "3px 10px", fontSize: 11, fontWeight: 700,
                            color: cfg.tagText, marginBottom: 8
                          }}>
                            {cfg.icon} {q.category}
                          </div>
                          <div style={{
                            fontSize: 15, fontWeight: 600,
                            color: "rgba(255,255,255,0.9)", lineHeight: 1.5
                          }}>
                            {q.question}
                          </div>
                        </div>
                      </div>
                      <div style={{
                        color: isOpen ? cfg.color : "rgba(255,255,255,0.3)",
                        flexShrink: 0, marginTop: 4, transition: "color 0.2s"
                      }}>
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </div>
                    </motion.div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{ overflow: "hidden" }}
                        >
                          <div style={{
                            padding: "20px 24px 24px",
                            borderTop: `1px solid ${cfg.border}`
                          }}>
                            <div style={{
                              fontSize: 12, fontWeight: 700,
                              color: cfg.color, textTransform: "uppercase",
                              letterSpacing: 1.5, marginBottom: 10
                            }}>
                              Model Answer
                            </div>
                            <div style={{
                              fontSize: 14, lineHeight: 1.75,
                              color: "rgba(255,255,255,0.7)",
                              background: cfg.tag, borderRadius: 12,
                              padding: "16px 18px",
                              borderLeft: `3px solid ${cfg.color}`
                            }}>
                              {q.answer}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        textarea::placeholder { color: rgba(255,255,255,0.2); }
      `}</style>
    </div>
  );
}
