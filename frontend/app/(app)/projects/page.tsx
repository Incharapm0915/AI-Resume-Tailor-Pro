"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Sparkles, Briefcase, Code,
  ArrowRight, Loader2, Copy, CheckCircle
} from "lucide-react";

const API = "http://127.0.0.1:8000/api";

export default function ProjectsPage() {
  const [jobTitle, setJobTitle] = useState("");
  const [techStack, setTechStack] = useState("");
  const [level, setLevel] = useState("fresher");
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<number | null>(null);

  const generateProjects = async () => {
    if (!jobTitle || !techStack) {
      setError("Please fill in both fields");
      return;
    }
    setError("");
    setLoading(true);
    setProjects([]);

    try {
      const res = await axios.post(`${API}/resume/generate-projects`, {
        job_title: jobTitle,
        tech_stack: techStack,
        experience_level: level
      });
      setProjects(res.data.projects || []);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to generate projects");
    } finally {
      setLoading(false);
    }
  };

  const copyProject = (project: any, index: number) => {
    const text = `${project.name}\n${project.description}\nTech Stack: ${project.tech_stack.join(", ")}`;
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12, padding: "14px 18px",
    color: "white", fontSize: 15, outline: "none",
    fontFamily: "inherit", boxSizing: "border-box" as const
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
          background: "rgba(168,85,247,0.15)",
          border: "1px solid rgba(168,85,247,0.3)",
          borderRadius: 999, padding: "6px 18px",
          fontSize: 13, color: "#c084fc",
          fontWeight: 600, marginBottom: 20
        }}>
          <Sparkles size={13} /> AI Project Generator
        </div>
        <h1 style={{
          fontSize: 44, fontWeight: 900,
          letterSpacing: "-2px", marginBottom: 12
        }}>
          Generate Portfolio{" "}
          <span style={{
            background: "linear-gradient(135deg, #a855f7, #d946ef)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>Projects</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 17 }}>
          AI generates realistic projects tailored to your target role
        </p>
      </motion.div>

      {/* Input Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 24, padding: 36,
          marginBottom: 32
        }}
      >
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20, marginBottom: 20
        }}>

          {/* Job Title */}
          <div>
            <label style={{
              fontSize: 12, fontWeight: 700,
              color: "rgba(255,255,255,0.4)",
              letterSpacing: 1, textTransform: "uppercase" as const,
              display: "block", marginBottom: 10
            }}>
              Target Job Title
            </label>
            <div style={{
              display: "flex", alignItems: "center",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12, padding: "0 16px",
              gap: 12, height: 54
            }}>
              <Briefcase size={16} color="rgba(255,255,255,0.3)" />
              <input
                style={{
                  flex: 1, background: "transparent",
                  border: "none", outline: "none",
                  color: "white", fontSize: 15,
                  fontFamily: "inherit"
                }}
                placeholder="e.g. Python Backend Developer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                onFocus={(e) => (e.target.parentElement!.style.borderColor = "#a855f7")}
                onBlur={(e) => (e.target.parentElement!.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <label style={{
              fontSize: 12, fontWeight: 700,
              color: "rgba(255,255,255,0.4)",
              letterSpacing: 1, textTransform: "uppercase" as const,
              display: "block", marginBottom: 10
            }}>
              Your Tech Stack
            </label>
            <div style={{
              display: "flex", alignItems: "center",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12, padding: "0 16px",
              gap: 12, height: 54
            }}>
              <Code size={16} color="rgba(255,255,255,0.3)" />
              <input
                style={{
                  flex: 1, background: "transparent",
                  border: "none", outline: "none",
                  color: "white", fontSize: 15,
                  fontFamily: "inherit"
                }}
                placeholder="e.g. Python, React, PostgreSQL"
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
                onFocus={(e) => (e.target.parentElement!.style.borderColor = "#a855f7")}
                onBlur={(e) => (e.target.parentElement!.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
          </div>
        </div>

        {/* Experience Level */}
        <div style={{ marginBottom: 28 }}>
          <label style={{
            fontSize: 12, fontWeight: 700,
            color: "rgba(255,255,255,0.4)",
            letterSpacing: 1, textTransform: "uppercase" as const,
            display: "block", marginBottom: 10
          }}>
            Experience Level
          </label>
          <div style={{ display: "flex", gap: 10 }}>
            {["fresher", "junior", "mid-level"].map((lvl) => (
              <motion.button
                key={lvl}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setLevel(lvl)}
                style={{
                  padding: "10px 24px",
                  borderRadius: 10, cursor: "pointer",
                  fontWeight: 600, fontSize: 14,
                  border: level === lvl
                    ? "1px solid rgba(168,85,247,0.5)"
                    : "1px solid rgba(255,255,255,0.1)",
                  background: level === lvl
                    ? "rgba(168,85,247,0.2)"
                    : "rgba(255,255,255,0.04)",
                  color: level === lvl ? "#c084fc" : "rgba(255,255,255,0.5)",
                  textTransform: "capitalize" as const
                }}
              >
                {lvl}
              </motion.button>
            ))}
          </div>
        </div>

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
                marginBottom: 20, color: "#fca5a5", fontSize: 14
              }}
            >
              ❌ {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Generate Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={generateProjects}
          disabled={loading}
          style={{
            width: "100%",
            background: "linear-gradient(135deg, #a855f7, #d946ef)",
            color: "white", border: "none", borderRadius: 14,
            padding: "18px 0", fontWeight: 800, fontSize: 17,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.8 : 1,
            display: "flex", alignItems: "center",
            justifyContent: "center", gap: 10,
            boxShadow: "0 0 40px rgba(168,85,247,0.3)",
            fontFamily: "inherit"
          }}
        >
          {loading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 size={22} />
              </motion.div>
              Generating Projects...
            </>
          ) : (
            <><Sparkles size={22} /> Generate AI Projects <ArrowRight size={20} /></>
          )}
        </motion.button>
      </motion.div>

      {/* Projects List */}
      <AnimatePresence>
        {projects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div style={{
              display: "flex", alignItems: "center",
              justifyContent: "space-between", marginBottom: 20
            }}>
              <h2 style={{ fontSize: 24, fontWeight: 800 }}>
                Generated Projects ({projects.length})
              </h2>
              <div style={{
                background: "rgba(168,85,247,0.15)",
                border: "1px solid rgba(168,85,247,0.3)",
                borderRadius: 999, padding: "6px 16px",
                fontSize: 13, color: "#c084fc", fontWeight: 600
              }}>
                ✨ AI Generated
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {projects.map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 20, padding: "24px 28px"
                  }}
                >
                  {/* Title row */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                        background: "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(217,70,239,0.2))",
                        border: "1px solid rgba(168,85,247,0.3)",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20
                      }}>
                        {["🤖", "📊", "🚀", "💡"][i % 4]}
                      </div>
                      <div style={{ fontWeight: 800, fontSize: 17, color: "rgba(255,255,255,0.95)" }}>
                        {project.name}
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      onClick={() => copyProject(project, i)}
                      style={{
                        background: copied === i ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.06)",
                        border: `1px solid ${copied === i ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.1)"}`,
                        color: copied === i ? "#86efac" : "rgba(255,255,255,0.5)",
                        borderRadius: 8, padding: "6px 14px", fontSize: 12,
                        fontWeight: 600, cursor: "pointer",
                        display: "flex", alignItems: "center", gap: 5, flexShrink: 0
                      }}
                    >
                      {copied === i ? <><CheckCircle size={13} /> Copied!</> : <><Copy size={13} /> Copy</>}
                    </motion.button>
                  </div>

                  {/* Description */}
                  <p style={{
                    color: "rgba(255,255,255,0.55)", fontSize: 14,
                    lineHeight: 1.75, marginBottom: 18
                  }}>
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 7 }}>
                    {project.tech_stack.map((tech: string, j: number) => (
                      <span key={j} style={{
                        background: "rgba(168,85,247,0.15)",
                        border: "1px solid rgba(168,85,247,0.25)",
                        borderRadius: 7, padding: "4px 12px",
                        fontSize: 12, color: "#c084fc", fontWeight: 600
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}