"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  FileText, Download, Eye, Trash2,
  Plus, Clock, TrendingUp, Sparkles,
  ArrowRight, Code, Search, Filter
} from "lucide-react";

const API = "http://127.0.0.1:8000/api";

export default function ResumesPage() {
  const router = useRouter();
  const [resumes, setResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [selectedResume, setSelectedResume] = useState<any>(null);
  const [showLatex, setShowLatex] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pdfLoading, setPdfLoading] = useState<string | null>(null);

  const fetchResumes = async (emailToSearch: string) => {
    if (!emailToSearch) return;
    setLoading(true);
    try {
      const res = await axios.get(`${API}/resume/history/${emailToSearch}`);
      setResumes(res.data.resumes || []);
    } catch (err) {
      setResumes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(false);
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 70) return { color: "#22c55e", bg: "rgba(34,197,94,0.1)" };
    if (score >= 40) return { color: "#f59e0b", bg: "rgba(245,158,11,0.1)" };
    return { color: "#ef4444", bg: "rgba(239,68,68,0.1)" };
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric"
    });
  };

  const downloadLatex = (latex: string, jobTitle: string) => {
    const blob = new Blob([latex], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resume_${jobTitle.replace(/\s+/g, "_")}.tex`;
    a.click();
  };

  const copyLatex = (latex: string) => {
    navigator.clipboard.writeText(latex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadPDF = async (resumeId: string, jobTitle: string) => {
    setPdfLoading(resumeId);
    try {
      const res = await axios.get(`${API}/resume/download-pdf/${resumeId}`, {
        responseType: "blob",
      });
      const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `resume_${jobTitle.replace(/\s+/g, "_")}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert("PDF compilation failed. Make sure pdflatex (MiKTeX / TeX Live) is installed on the server.");
    } finally {
      setPdfLoading(null);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0f",
      color: "white", padding: "40px"
    }}>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 40 }}
      >
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(99,102,241,0.15)",
          border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: 999, padding: "6px 18px",
          fontSize: 13, color: "#a5b4fc",
          fontWeight: 600, marginBottom: 20
        }}>
          <FileText size={13} /> Resume History
        </div>
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between"
        }}>
          <div>
            <h1 style={{
              fontSize: 44, fontWeight: 900,
              letterSpacing: "-2px", marginBottom: 12
            }}>
              My{" "}
              <span style={{
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>Resumes</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 17 }}>
              All your tailored resume versions in one place
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => router.push("/dashboard")}
            style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              color: "white", border: "none", borderRadius: 14,
              padding: "14px 28px", fontWeight: 700,
              fontSize: 15, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8,
              boxShadow: "0 0 30px rgba(99,102,241,0.3)"
            }}
          >
            <Plus size={18} /> Create New
          </motion.button>
        </div>
      </motion.div>

      {/* Email Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20, padding: 28,
          marginBottom: 32
        }}
      >
        <div style={{
          fontSize: 14, fontWeight: 600,
          color: "rgba(255,255,255,0.4)",
          marginBottom: 14
        }}>
          Enter your email to load your resume history:
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{
            flex: 1, display: "flex", alignItems: "center",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12, padding: "0 16px",
            gap: 12, height: 52
          }}>
            <Search size={16} color="rgba(255,255,255,0.3)" />
            <input
              type="email"
              placeholder="your@email.com"
              value={searchEmail}
              onChange={(e) => setSearchEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") fetchResumes(searchEmail);
              }}
              style={{
                flex: 1, background: "transparent",
                border: "none", outline: "none",
                color: "white", fontSize: 15,
                fontFamily: "inherit"
              }}
              onFocus={(e) => {
                const p = e.target.parentElement!;
                p.style.borderColor = "#6366f1";
              }}
              onBlur={(e) => {
                const p = e.target.parentElement!;
                p.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => fetchResumes(searchEmail)}
            style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              color: "white", border: "none", borderRadius: 12,
              padding: "0 28px", fontWeight: 700,
              fontSize: 15, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8
            }}
          >
            <Filter size={16} /> Load History
          </motion.button>
        </div>
      </motion.div>

      {/* Resume Grid */}
      {loading ? (
        <div style={{
          display: "flex", justifyContent: "center",
          alignItems: "center", padding: 80
        }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            style={{
              width: 40, height: 40, borderRadius: "50%",
              border: "3px solid transparent",
              borderTopColor: "#6366f1"
            }}
          />
        </div>
      ) : resumes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            textAlign: "center", padding: "80px 40px"
          }}
        >
          <div style={{ fontSize: 60, marginBottom: 20 }}>📭</div>
          <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>
            No Resumes Found
          </h3>
          <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 28, fontSize: 16 }}>
            {searchEmail
              ? `No resumes found for ${searchEmail}`
              : "Enter your email above to load your resume history"
            }
          </p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => router.push("/dashboard")}
            style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              color: "white", border: "none", borderRadius: 14,
              padding: "14px 32px", fontWeight: 700,
              fontSize: 16, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: 8
            }}
          >
            <Plus size={18} /> Create Your First Resume
          </motion.button>
        </motion.div>
      ) : (
        <>
          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 16, marginBottom: 28
            }}
          >
            {[
              {
                label: "Total Resumes",
                value: resumes.length,
                color: "#6366f1",
                bg: "rgba(99,102,241,0.1)"
              },
              {
                label: "Best Score",
                value: `${Math.max(...resumes.map(r => r.match_score || 0))}%`,
                color: "#22c55e",
                bg: "rgba(34,197,94,0.1)"
              },
              {
                label: "Avg Score",
                value: `${Math.round(resumes.reduce((a, r) => a + (r.match_score || 0), 0) / resumes.length)}%`,
                color: "#f59e0b",
                bg: "rgba(245,158,11,0.1)"
              },
            ].map((stat, i) => (
              <div key={i} style={{
                background: stat.bg,
                border: `1px solid ${stat.color}33`,
                borderRadius: 16, padding: "20px 24px"
              }}>
                <div style={{
                  fontSize: 32, fontWeight: 900,
                  color: stat.color, marginBottom: 4
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: 13, color: "rgba(255,255,255,0.4)"
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Resume Cards */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 20
          }}>
            {resumes.map((resume, i) => {
              const scoreStyle = getScoreColor(resume.match_score || 0);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 20, padding: 24,
                    cursor: "pointer"
                  }}
                >
                  {/* Card Header */}
                  <div style={{
                    display: "flex", alignItems: "flex-start",
                    justifyContent: "space-between", marginBottom: 20
                  }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 14,
                      background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))",
                      border: "1px solid rgba(99,102,241,0.3)",
                      display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 22
                    }}>
                      📄
                    </div>
                    <div style={{
                      background: scoreStyle.bg,
                      border: `1px solid ${scoreStyle.color}44`,
                      borderRadius: 999, padding: "6px 14px",
                      fontSize: 14, fontWeight: 800,
                      color: scoreStyle.color
                    }}>
                      {resume.match_score || 0}%
                    </div>
                  </div>

                  {/* Job Title */}
                  <div style={{
                    fontWeight: 800, fontSize: 17,
                    color: "rgba(255,255,255,0.95)",
                    marginBottom: 8, lineHeight: 1.3
                  }}>
                    {resume.job_title}
                  </div>

                  {/* Date */}
                  <div style={{
                    display: "flex", alignItems: "center",
                    gap: 6, fontSize: 13,
                    color: "rgba(255,255,255,0.3)",
                    marginBottom: 20
                  }}>
                    <Clock size={12} />
                    {formatDate(resume.created_at)}
                  </div>

                  {/* Score bar */}
                  <div style={{
                    height: 6, background: "rgba(255,255,255,0.06)",
                    borderRadius: 999, overflow: "hidden", marginBottom: 20
                  }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${resume.match_score || 0}%` }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.08 }}
                      style={{
                        height: "100%",
                        background: `linear-gradient(90deg, ${scoreStyle.color}88, ${scoreStyle.color})`,
                        borderRadius: 999
                      }}
                    />
                  </div>

                  {/* Actions */}
                  <div style={{ display: "flex", gap: 8 }}>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setSelectedResume(resume);
                        setShowLatex(false);
                      }}
                      style={{
                        flex: 1,
                        background: "rgba(99,102,241,0.1)",
                        border: "1px solid rgba(99,102,241,0.25)",
                        borderRadius: 10, padding: "10px 0",
                        color: "#a5b4fc", cursor: "pointer",
                        fontSize: 13, fontWeight: 600,
                        display: "flex", alignItems: "center",
                        justifyContent: "center", gap: 6,
                        fontFamily: "inherit"
                      }}
                    >
                      <Eye size={14} /> View
                    </motion.button>
                    {resume.has_latex && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => downloadLatex(resume.latex_code, resume.job_title)}
                          style={{
                            flex: 1,
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 10, padding: "10px 0",
                            color: "rgba(255,255,255,0.7)", cursor: "pointer",
                            fontSize: 13, fontWeight: 700,
                            display: "flex", alignItems: "center",
                            justifyContent: "center", gap: 6,
                            fontFamily: "inherit"
                          }}
                        >
                          <Download size={14} /> .tex
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.97 }}
                          disabled={pdfLoading === resume.resume_id}
                          onClick={() => downloadPDF(resume.resume_id, resume.job_title)}
                          style={{
                            flex: 1,
                            background: pdfLoading === resume.resume_id
                              ? "rgba(239,68,68,0.08)"
                              : "linear-gradient(135deg, rgba(239,68,68,0.25), rgba(234,88,12,0.25))",
                            border: "1px solid rgba(239,68,68,0.35)",
                            borderRadius: 10, padding: "10px 0",
                            color: "#fca5a5", cursor: pdfLoading === resume.resume_id ? "not-allowed" : "pointer",
                            fontSize: 13, fontWeight: 700,
                            display: "flex", alignItems: "center",
                            justifyContent: "center", gap: 6,
                            fontFamily: "inherit", opacity: pdfLoading === resume.resume_id ? 0.6 : 1
                          }}
                        >
                          {pdfLoading === resume.resume_id ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              style={{
                                width: 12, height: 12, borderRadius: "50%",
                                border: "2px solid transparent",
                                borderTopColor: "#fca5a5"
                              }}
                            />
                          ) : (
                            <Download size={14} />
                          )}
                          PDF
                        </motion.button>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      )}

      {/* Resume Detail Modal */}
      <AnimatePresence>
        {selectedResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedResume(null)}
            style={{
              position: "fixed", inset: 0, zIndex: 300,
              background: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(10px)",
              display: "flex", alignItems: "center",
              justifyContent: "center", padding: 40
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "#0f0f18",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 24, padding: 36,
                maxWidth: 700, width: "100%",
                maxHeight: "80vh", overflowY: "auto"
              }}
            >
              {/* Modal Header */}
              <div style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between", marginBottom: 28
              }}>
                <div>
                  <h2 style={{
                    fontSize: 24, fontWeight: 900,
                    marginBottom: 6
                  }}>
                    {selectedResume.job_title}
                  </h2>
                  <div style={{
                    fontSize: 13, color: "rgba(255,255,255,0.4)"
                  }}>
                    {formatDate(selectedResume.created_at)}
                  </div>
                </div>
                <div style={{
                  background: getScoreColor(selectedResume.match_score).bg,
                  border: `1px solid ${getScoreColor(selectedResume.match_score).color}44`,
                  borderRadius: 14, padding: "12px 20px",
                  textAlign: "center"
                }}>
                  <div style={{
                    fontSize: 28, fontWeight: 900,
                    color: getScoreColor(selectedResume.match_score).color
                  }}>
                    {selectedResume.match_score}%
                  </div>
                  <div style={{
                    fontSize: 11, color: "rgba(255,255,255,0.4)"
                  }}>
                    Match Score
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div style={{
                display: "flex", gap: 8, marginBottom: 24
              }}>
                <button
                  onClick={() => setShowLatex(false)}
                  style={{
                    padding: "10px 20px", borderRadius: 10,
                    border: !showLatex
                      ? "1px solid rgba(99,102,241,0.4)"
                      : "1px solid rgba(255,255,255,0.1)",
                    background: !showLatex
                      ? "rgba(99,102,241,0.15)"
                      : "transparent",
                    color: !showLatex ? "#a5b4fc" : "rgba(255,255,255,0.4)",
                    cursor: "pointer", fontWeight: 600,
                    fontSize: 13, fontFamily: "inherit"
                  }}
                >
                  <TrendingUp size={14} style={{ display: "inline", marginRight: 6 }} />
                  Overview
                </button>
                {selectedResume.has_latex && (
                  <button
                    onClick={() => setShowLatex(true)}
                    style={{
                      padding: "10px 20px", borderRadius: 10,
                      border: showLatex
                        ? "1px solid rgba(99,102,241,0.4)"
                        : "1px solid rgba(255,255,255,0.1)",
                      background: showLatex
                        ? "rgba(99,102,241,0.15)"
                        : "transparent",
                      color: showLatex ? "#a5b4fc" : "rgba(255,255,255,0.4)",
                      cursor: "pointer", fontWeight: 600,
                      fontSize: 13, fontFamily: "inherit"
                    }}
                  >
                    <Code size={14} style={{ display: "inline", marginRight: 6 }} />
                    LaTeX Code
                  </button>
                )}
              </div>

              {!showLatex ? (
                <div>
                  <div style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 16, padding: 24
                  }}>
                    <div style={{
                      fontSize: 13, fontWeight: 600,
                      color: "rgba(255,255,255,0.3)",
                      letterSpacing: 1, marginBottom: 16,
                      textTransform: "uppercase"
                    }}>
                      Resume Details
                    </div>
                    {[
                      { label: "Job Title", value: selectedResume.job_title },
                      { label: "Match Score", value: `${selectedResume.match_score}%` },
                      { label: "Created", value: formatDate(selectedResume.created_at) },
                      { label: "LaTeX Available", value: selectedResume.has_latex ? "Yes ✅" : "No ❌" },
                    ].map((item, i) => (
                      <div key={i} style={{
                        display: "flex", justifyContent: "space-between",
                        padding: "12px 0",
                        borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.04)" : "none"
                      }}>
                        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
                          {item.label}
                        </span>
                        <span style={{ color: "white", fontWeight: 600, fontSize: 14 }}>
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{
                    display: "flex", gap: 10, marginTop: 20
                  }}>
                    {selectedResume.has_latex && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => downloadLatex(
                            selectedResume.latex_code,
                            selectedResume.job_title
                          )}
                          style={{
                            flex: 1,
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            color: "rgba(255,255,255,0.8)", borderRadius: 12,
                            padding: "14px 0", fontWeight: 700,
                            fontSize: 15, cursor: "pointer",
                            display: "flex", alignItems: "center",
                            justifyContent: "center", gap: 8,
                            fontFamily: "inherit"
                          }}
                        >
                          <Download size={16} /> Download .tex
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          disabled={pdfLoading === selectedResume.resume_id}
                          onClick={() => downloadPDF(selectedResume.resume_id, selectedResume.job_title)}
                          style={{
                            flex: 1,
                            background: pdfLoading === selectedResume.resume_id
                              ? "rgba(239,68,68,0.08)"
                              : "linear-gradient(135deg, #ef4444, #ea580c)",
                            color: "white", border: "none", borderRadius: 12,
                            padding: "14px 0", fontWeight: 700,
                            fontSize: 15,
                            cursor: pdfLoading === selectedResume.resume_id ? "not-allowed" : "pointer",
                            display: "flex", alignItems: "center",
                            justifyContent: "center", gap: 8,
                            fontFamily: "inherit",
                            opacity: pdfLoading === selectedResume.resume_id ? 0.6 : 1
                          }}
                        >
                          {pdfLoading === selectedResume.resume_id ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              style={{
                                width: 14, height: 14, borderRadius: "50%",
                                border: "2px solid transparent",
                                borderTopColor: "white"
                              }}
                            />
                          ) : (
                            <Download size={16} />
                          )}
                          Download PDF
                        </motion.button>
                      </>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedResume(null)}
                      style={{
                        flex: 1,
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "white", borderRadius: 12,
                        padding: "14px 0", fontWeight: 600,
                        fontSize: 15, cursor: "pointer",
                        fontFamily: "inherit"
                      }}
                    >
                      Close
                    </motion.button>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{
                    display: "flex", justifyContent: "flex-end",
                    gap: 8, marginBottom: 12
                  }}>
                    <button
                      onClick={() => copyLatex(selectedResume.latex_code)}
                      style={{
                        background: copied ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.06)",
                        border: `1px solid ${copied ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.1)"}`,
                        borderRadius: 8, padding: "8px 16px",
                        color: copied ? "#86efac" : "white",
                        fontSize: 13, fontWeight: 600,
                        cursor: "pointer", fontFamily: "inherit"
                      }}
                    >
                      {copied ? "✓ Copied!" : "Copy Code"}
                    </button>
                    <button
                      onClick={() => downloadLatex(
                        selectedResume.latex_code,
                        selectedResume.job_title
                      )}
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        borderRadius: 8,
                        padding: "8px 16px", color: "white",
                        fontSize: 13, fontWeight: 700,
                        cursor: "pointer", fontFamily: "inherit"
                      }}
                    >
                      Download .tex
                    </button>
                    <button
                      disabled={pdfLoading === selectedResume.resume_id}
                      onClick={() => downloadPDF(selectedResume.resume_id, selectedResume.job_title)}
                      style={{
                        background: pdfLoading === selectedResume.resume_id
                          ? "rgba(239,68,68,0.08)"
                          : "linear-gradient(135deg, #ef4444, #ea580c)",
                        border: "none", borderRadius: 8,
                        padding: "8px 16px", color: "white",
                        fontSize: 13, fontWeight: 700,
                        cursor: pdfLoading === selectedResume.resume_id ? "not-allowed" : "pointer",
                        fontFamily: "inherit",
                        opacity: pdfLoading === selectedResume.resume_id ? 0.6 : 1,
                        display: "flex", alignItems: "center", gap: 6
                      }}
                    >
                      {pdfLoading === selectedResume.resume_id ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          style={{
                            width: 12, height: 12, borderRadius: "50%",
                            border: "2px solid transparent",
                            borderTopColor: "white"
                          }}
                        />
                      ) : null}
                      Download PDF
                    </button>
                  </div>
                  <pre style={{
                    background: "rgba(0,0,0,0.4)",
                    borderRadius: 12, padding: 20,
                    fontSize: 12, lineHeight: 1.8,
                    color: "#a5b4fc", overflowX: "auto",
                    maxHeight: 400, overflow: "auto",
                    margin: 0
                  }}>
                    {selectedResume.latex_code}
                  </pre>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}