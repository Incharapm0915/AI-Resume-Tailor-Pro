"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Download, CheckCircle, XCircle,
  Zap, Sparkles, Code,
  Briefcase, TrendingUp, Star
} from "lucide-react";
import ScoreMeter from "../../components/ScoreMeter";

export default function ResultsPage() {
  const router = useRouter();
  const [results, setResults] = useState<any>(null);
  const [showLatex, setShowLatex] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("resumeResults");
    if (!stored) { router.push("/dashboard"); return; }
    setResults(JSON.parse(stored));
  }, []);

  const copyLatex = () => {
    navigator.clipboard.writeText(results?.latex_code || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadLatex = () => {
    const blob = new Blob([results?.latex_code || ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tailored_resume.tex";
    a.click();
  };

  if (!results) return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0f",
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        style={{
          width: 50, height: 50, borderRadius: "50%",
          border: "3px solid transparent",
          borderTopColor: "#6366f1"
        }}
      />
    </div>
  );

  const score = results.match_score || 0;

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "white", paddingBottom: 80 }}>

      {/* Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(10,10,15,0.95)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "16px 60px", display: "flex",
        alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 20 }}>ResumAI</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => router.push("/dashboard")}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "white", borderRadius: 10,
              padding: "10px 20px", fontWeight: 600,
              fontSize: 14, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8
            }}
          >
            <ArrowLeft size={16} /> Try Another Resume
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={downloadLatex}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)", color: "white", borderRadius: 10,
              padding: "10px 20px", fontWeight: 700,
              fontSize: 14, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8
            }}
          >
            <Download size={16} /> Download .tex
          </motion.button>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "50px 40px 0" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: "center", marginBottom: 50 }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(99,102,241,0.15)",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: 999, padding: "6px 18px",
            fontSize: 13, color: "#a5b4fc",
            fontWeight: 600, marginBottom: 20
          }}>
            <Sparkles size={13} /> Analysis Complete
          </div>
          <h1 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-2px", marginBottom: 12 }}>
            Your Results Are{" "}
            <span style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7, #d946ef)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}>Ready</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 17 }}>
            Check your email for the tailored resume — here's your full analysis
          </p>
        </motion.div>

        {/* Score + Summary Row */}
        <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 24, marginBottom: 24 }}>

          {/* Score Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <ScoreMeter score={score} />
          </motion.div>

          {/* Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24, padding: 36,
              display: "flex", flexDirection: "column", gap: 24
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: 1, marginBottom: 14, textTransform: "uppercase" }}>
                AI Analysis Summary
              </div>
              <p style={{
                fontSize: 16, color: "rgba(255,255,255,0.7)",
                lineHeight: 1.8, margin: 0,
                background: "rgba(99,102,241,0.08)",
                border: "1px solid rgba(99,102,241,0.15)",
                borderRadius: 14, padding: 20
              }}>
                {results.summary}
              </p>
            </div>

            {/* Strengths */}
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: 1, marginBottom: 12, textTransform: "uppercase" }}>
                Your Strengths
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(results.strengths || []).map((s: string, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    style={{
                      background: "rgba(34,197,94,0.1)",
                      border: "1px solid rgba(34,197,94,0.25)",
                      borderRadius: 999, padding: "6px 14px",
                      fontSize: 13, color: "#86efac",
                      display: "flex", alignItems: "center", gap: 6
                    }}
                  >
                    <CheckCircle size={12} /> {s}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills Row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>

          {/* Missing Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24, padding: 32
            }}
          >
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              marginBottom: 20
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "rgba(239,68,68,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <XCircle size={18} color="#ef4444" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>Missing Skills</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                  {(results.missing_skills || []).length} skills to add
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {(results.missing_skills || []).map((s: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  style={{
                    background: "rgba(239,68,68,0.1)",
                    border: "1px solid rgba(239,68,68,0.25)",
                    borderRadius: 999, padding: "6px 14px",
                    fontSize: 13, color: "#fca5a5"
                  }}
                >
                  {s}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Enhanced Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24, padding: 32
            }}
          >
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              marginBottom: 20
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "rgba(99,102,241,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <TrendingUp size={18} color="#818cf8" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>AI-Enhanced Skills</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                  Added to your resume
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {(results.enhanced_skills || []).map((s: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  style={{
                    background: "rgba(99,102,241,0.1)",
                    border: "1px solid rgba(99,102,241,0.25)",
                    borderRadius: 999, padding: "6px 14px",
                    fontSize: 13, color: "#a5b4fc"
                  }}
                >
                  {s}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Suggested Projects */}
        {(results.suggested_projects || []).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24, padding: 36, marginBottom: 24
            }}
          >
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              marginBottom: 28
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "rgba(168,85,247,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Briefcase size={18} color="#c084fc" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>Suggested Projects</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>
                  AI-recommended projects to add to your resume
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {(results.suggested_projects || []).map((p: any, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ y: -4 }}
                  style={{
                    background: "rgba(168,85,247,0.06)",
                    border: "1px solid rgba(168,85,247,0.2)",
                    borderRadius: 16, padding: 24
                  }}
                >
                  <div style={{
                    display: "flex", alignItems: "center", gap: 8,
                    marginBottom: 12
                  }}>
                    <Star size={14} color="#c084fc" />
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#e9d5ff" }}>
                      {p.name}
                    </div>
                  </div>
                  <p style={{
                    fontSize: 13, color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.7, marginBottom: 16
                  }}>
                    {p.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {(p.tech_stack || []).map((t: string, j: number) => (
                      <span key={j} style={{
                        background: "rgba(168,85,247,0.15)",
                        borderRadius: 6, padding: "3px 10px",
                        fontSize: 11, color: "#c084fc", fontWeight: 600
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ATS Keywords */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 24, padding: 32, marginBottom: 24
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: 1, marginBottom: 16, textTransform: "uppercase" }}>
            ATS Keywords Added
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(results.ats_keywords || []).map((k: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.03 }}
                style={{
                  background: "rgba(217,70,239,0.1)",
                  border: "1px solid rgba(217,70,239,0.2)",
                  borderRadius: 999, padding: "5px 14px",
                  fontSize: 13, color: "#f0abfc"
                }}
              >
                {k}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* LaTeX Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 24, overflow: "hidden"
          }}
        >
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 32px",
            borderBottom: "1px solid rgba(255,255,255,0.06)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Code size={18} color="#a5b4fc" />
              <span style={{ fontWeight: 700, fontSize: 16 }}>LaTeX Resume Code</span>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={copyLatex}
                style={{
                  background: copied ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.06)",
                  border: `1px solid ${copied ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.1)"}`,
                  color: copied ? "#86efac" : "white",
                  borderRadius: 8, padding: "8px 16px",
                  fontSize: 13, fontWeight: 600, cursor: "pointer"
                }}
              >
                {copied ? "✓ Copied!" : "Copy Code"}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={downloadLatex}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)", color: "white",
                  borderRadius: 8, padding: "8px 16px",
                  fontSize: 13, fontWeight: 700,
                  cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 6
                }}
              >
                <Download size={14} /> Download .tex
              </motion.button>
            </div>
          </div>

          <motion.button
            onClick={() => setShowLatex(!showLatex)}
            style={{
              width: "100%", background: "transparent",
              border: "none", color: "rgba(255,255,255,0.4)",
              padding: "16px", cursor: "pointer",
              fontSize: 14, fontWeight: 600
            }}
          >
            {showLatex ? "▲ Hide Code" : "▼ Show LaTeX Code"}
          </motion.button>

          <AnimatePresence>
            {showLatex && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <pre style={{
                  margin: 0, padding: 32,
                  fontSize: 12, lineHeight: 1.8,
                  color: "#a5b4fc", overflowX: "auto",
                  maxHeight: 400, overflow: "auto",
                  background: "rgba(0,0,0,0.3)"
                }}>
                  {results.latex_code}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>


      </div>
    </div>
  );
}