"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, ArrowRight, Loader2, X, CheckCircle2,
  ChevronDown, ChevronUp, Map, Trophy, BookOpen,
  Briefcase, Target, Clock, Star, Award
} from "lucide-react";

type Skill = {
  skill: string;
  priority: "High" | "Medium" | "Low";
  resources: string[];
  estimated_time: string;
};

type Project = {
  name: string;
  description: string;
  tech_stack: string[];
};

type Phase = {
  phase_number: number;
  title: string;
  duration: string;
  goal: string;
  skills_to_learn: Skill[];
  projects: Project[];
  milestones: string[];
};

type Certification = {
  name: string;
  priority: "High" | "Medium" | "Low";
  estimated_time: string;
  why: string;
};

type Roadmap = {
  roadmap_title: string;
  total_duration: string;
  overview: string;
  phases: Phase[];
  certifications: Certification[];
  job_ready_checklist: string[];
};

const PRIORITY_COLOR: Record<string, { bg: string; text: string; border: string }> = {
  High: { bg: "rgba(239,68,68,0.12)", text: "#fca5a5", border: "rgba(239,68,68,0.3)" },
  Medium: { bg: "rgba(234,179,8,0.12)", text: "#fde047", border: "rgba(234,179,8,0.3)" },
  Low: { bg: "rgba(34,197,94,0.12)", text: "#86efac", border: "rgba(34,197,94,0.3)" },
};

const PHASE_COLORS = [
  { accent: "#6366f1", bg: "rgba(99,102,241,0.12)", border: "rgba(99,102,241,0.3)" },
  { accent: "#a855f7", bg: "rgba(168,85,247,0.12)", border: "rgba(168,85,247,0.3)" },
  { accent: "#22c55e", bg: "rgba(34,197,94,0.12)", border: "rgba(34,197,94,0.3)" },
  { accent: "#f59e0b", bg: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.3)" },
];

const TIMELINES = [3, 6, 9, 12, 18, 24];

export default function CareerRoadmapPage() {
  const [currentRole, setCurrentRole] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [experienceYears, setExperienceYears] = useState(0);
  const [currentSkills, setCurrentSkills] = useState("");
  const [timelineMonths, setTimelineMonths] = useState(12);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [expandedPhase, setExpandedPhase] = useState<number | null>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!currentRole.trim()) { setError("Please enter your current role."); return; }
    if (!targetRole.trim()) { setError("Please enter your target role."); return; }
    if (!currentSkills.trim()) { setError("Please list your current skills."); return; }

    setError("");
    setLoading(true);
    setRoadmap(null);
    setExpandedPhase(0);

    try {
      const res = await fetch("http://localhost:8000/api/career-roadmap/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          current_role: currentRole.trim(),
          target_role: targetRole.trim(),
          experience_years: experienceYears,
          current_skills: currentSkills.trim(),
          timeline_months: timelineMonths,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Failed to generate roadmap");
      }

      const data: Roadmap = await res.json();
      setRoadmap(data);
    } catch (e: any) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
          <Map size={13} /> Career Roadmap
        </div>
        <h1 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-2px", marginBottom: 12 }}>
          Career Roadmap{" "}
          <span style={{
            background: "linear-gradient(135deg, #6366f1, #a855f7, #d946ef)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>Generator</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 17 }}>
          Tell us where you are and where you want to go — AI builds your personalized step-by-step career plan
        </p>
      </motion.div>

      {/* Input Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 24, padding: 32, marginBottom: 24
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
          {/* Current Role */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>
              Current Role / Position
            </label>
            <input
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              placeholder="e.g. Frontend Developer, Student, Data Analyst"
              style={{
                width: "100%", padding: "14px 16px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12,
                color: "white", fontSize: 14, fontFamily: "inherit", outline: "none",
                boxSizing: "border-box", transition: "border-color 0.2s"
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>

          {/* Target Role */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>
              Target Role / Goal
            </label>
            <input
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="e.g. Full Stack Engineer, ML Engineer, DevOps"
              style={{
                width: "100%", padding: "14px 16px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12,
                color: "white", fontSize: 14, fontFamily: "inherit", outline: "none",
                boxSizing: "border-box", transition: "border-color 0.2s"
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(168,85,247,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 20, marginBottom: 20 }}>
          {/* Experience Years */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>
              Years of Exp.
            </label>
            <input
              type="number"
              min={0}
              max={30}
              value={experienceYears}
              onChange={(e) => setExperienceYears(parseInt(e.target.value) || 0)}
              style={{
                width: "100%", padding: "14px 16px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12,
                color: "white", fontSize: 14, fontFamily: "inherit", outline: "none",
                boxSizing: "border-box", transition: "border-color 0.2s"
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>

          {/* Current Skills */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 8 }}>
              Current Skills
            </label>
            <input
              value={currentSkills}
              onChange={(e) => setCurrentSkills(e.target.value)}
              placeholder="e.g. HTML, CSS, JavaScript, React, basic Python"
              style={{
                width: "100%", padding: "14px 16px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12,
                color: "white", fontSize: 14, fontFamily: "inherit", outline: "none",
                boxSizing: "border-box", transition: "border-color 0.2s"
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>
        </div>

        {/* Timeline */}
        <div>
          <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.5)", display: "block", marginBottom: 12 }}>
            Target Timeline
          </label>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {TIMELINES.map((m) => (
              <motion.button
                key={m}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTimelineMonths(m)}
                style={{
                  padding: "10px 20px", borderRadius: 10, fontWeight: 700, fontSize: 14,
                  cursor: "pointer", fontFamily: "inherit",
                  background: timelineMonths === m
                    ? "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.3))"
                    : "rgba(255,255,255,0.04)",
                  border: timelineMonths === m
                    ? "1px solid rgba(99,102,241,0.5)"
                    : "1px solid rgba(255,255,255,0.08)",
                  color: timelineMonths === m ? "#a5b4fc" : "rgba(255,255,255,0.4)",
                  transition: "all 0.2s"
                }}
              >
                {m} months
              </motion.button>
            ))}
          </div>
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
        style={{ display: "flex", justifyContent: "center", marginBottom: 48 }}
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
              Building Your Roadmap...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Career Roadmap
              <ArrowRight size={20} />
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {roadmap && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Title + Overview */}
            <div style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.08))",
              border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: 24, padding: 32, marginBottom: 28
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: "linear-gradient(135deg, #6366f1, #a855f7)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <Map size={20} color="white" />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: "white" }}>{roadmap.roadmap_title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                    <Clock size={12} style={{ display: "inline", marginRight: 4 }} />
                    {roadmap.total_duration} plan · {roadmap.phases.length} phases
                  </div>
                </div>
              </div>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, margin: 0 }}>
                {roadmap.overview}
              </p>
            </div>

            {/* Phase Timeline Strip */}
            <div style={{ display: "flex", gap: 0, marginBottom: 28, overflowX: "auto" }}>
              {roadmap.phases.map((phase, i) => {
                const col = PHASE_COLORS[i % PHASE_COLORS.length];
                return (
                  <div key={i} style={{ flex: 1, minWidth: 120, position: "relative" }}>
                    <div style={{
                      height: 6, background: col.accent,
                      borderRadius: i === 0 ? "999px 0 0 999px" : i === roadmap.phases.length - 1 ? "0 999px 999px 0" : 0,
                      opacity: 0.7
                    }} />
                    <div style={{ padding: "10px 12px 0", fontSize: 12, color: col.accent, fontWeight: 700 }}>
                      Phase {phase.phase_number}
                    </div>
                    <div style={{ padding: "2px 12px", fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                      {phase.duration}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Phases */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
              {roadmap.phases.map((phase, i) => {
                const col = PHASE_COLORS[i % PHASE_COLORS.length];
                const isOpen = expandedPhase === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: isOpen ? `1px solid ${col.border}` : "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 20, overflow: "hidden", transition: "border-color 0.2s"
                    }}
                  >
                    {/* Phase Header */}
                    <motion.div
                      whileHover={{ background: "rgba(255,255,255,0.03)" }}
                      onClick={() => setExpandedPhase(isOpen ? null : i)}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "22px 24px", cursor: "pointer"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <div style={{
                          width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                          background: col.bg, border: `1px solid ${col.border}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 16, fontWeight: 900, color: col.accent
                        }}>
                          {phase.phase_number}
                        </div>
                        <div>
                          <div style={{ fontSize: 17, fontWeight: 800, color: "white", marginBottom: 4 }}>
                            {phase.title}
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                              <Clock size={11} style={{ display: "inline", marginRight: 4 }} />
                              {phase.duration}
                            </span>
                            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                              {phase.skills_to_learn.length} skills · {phase.projects.length} projects
                            </span>
                          </div>
                        </div>
                      </div>
                      <div style={{ color: isOpen ? col.accent : "rgba(255,255,255,0.3)", transition: "color 0.2s" }}>
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </div>
                    </motion.div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ overflow: "hidden" }}
                        >
                          <div style={{ padding: "0 24px 28px", borderTop: `1px solid ${col.border}` }}>

                            {/* Goal */}
                            <div style={{
                              margin: "20px 0 24px",
                              background: col.bg, border: `1px solid ${col.border}`,
                              borderRadius: 12, padding: "14px 18px",
                              display: "flex", alignItems: "flex-start", gap: 12
                            }}>
                              <Target size={16} color={col.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.6 }}>
                                <strong style={{ color: col.accent }}>Goal: </strong>{phase.goal}
                              </div>
                            </div>

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                              {/* Skills to Learn */}
                              <div>
                                <div style={{
                                  display: "flex", alignItems: "center", gap: 8,
                                  fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.5)",
                                  textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 14
                                }}>
                                  <BookOpen size={13} /> Skills to Learn
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                  {phase.skills_to_learn.map((sk, j) => {
                                    const pc = PRIORITY_COLOR[sk.priority] || PRIORITY_COLOR.Medium;
                                    return (
                                      <div key={j} style={{
                                        background: "rgba(255,255,255,0.03)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                        borderRadius: 12, padding: "14px 16px"
                                      }}>
                                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                                          <span style={{ fontSize: 14, fontWeight: 700, color: "white" }}>{sk.skill}</span>
                                          <span style={{
                                            fontSize: 11, fontWeight: 700, padding: "3px 10px",
                                            borderRadius: 999, background: pc.bg, color: pc.text,
                                            border: `1px solid ${pc.border}`
                                          }}>
                                            {sk.priority}
                                          </span>
                                        </div>
                                        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 8 }}>
                                          <Clock size={10} style={{ display: "inline", marginRight: 4 }} />
                                          {sk.estimated_time}
                                        </div>
                                        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                          {sk.resources.map((r, k) => (
                                            <div key={k} style={{
                                              fontSize: 12, color: "rgba(255,255,255,0.45)",
                                              display: "flex", alignItems: "center", gap: 6
                                            }}>
                                              <div style={{ width: 4, height: 4, borderRadius: "50%", background: col.accent, flexShrink: 0 }} />
                                              {r}
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Projects + Milestones */}
                              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                                {/* Projects */}
                                <div>
                                  <div style={{
                                    display: "flex", alignItems: "center", gap: 8,
                                    fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.5)",
                                    textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 14
                                  }}>
                                    <Briefcase size={13} /> Projects to Build
                                  </div>
                                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                    {phase.projects.map((proj, j) => (
                                      <div key={j} style={{
                                        background: "rgba(255,255,255,0.03)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                        borderRadius: 12, padding: "14px 16px"
                                      }}>
                                        <div style={{ fontSize: 14, fontWeight: 700, color: "white", marginBottom: 6 }}>{proj.name}</div>
                                        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.5, marginBottom: 10 }}>{proj.description}</div>
                                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                                          {proj.tech_stack.map((tech, k) => (
                                            <span key={k} style={{
                                              fontSize: 11, padding: "3px 10px", borderRadius: 999,
                                              background: col.bg, color: col.accent,
                                              border: `1px solid ${col.border}`, fontWeight: 600
                                            }}>
                                              {tech}
                                            </span>
                                          ))}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Milestones */}
                                <div>
                                  <div style={{
                                    display: "flex", alignItems: "center", gap: 8,
                                    fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.5)",
                                    textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 14
                                  }}>
                                    <Trophy size={13} /> Milestones
                                  </div>
                                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                    {phase.milestones.map((m, j) => (
                                      <div key={j} style={{
                                        display: "flex", alignItems: "center", gap: 10,
                                        fontSize: 13, color: "rgba(255,255,255,0.65)"
                                      }}>
                                        <CheckCircle2 size={15} color={col.accent} style={{ flexShrink: 0 }} />
                                        {m}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* Certifications + Checklist */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {/* Certifications */}
              <div style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 20, padding: 24
              }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 10, marginBottom: 20,
                  fontSize: 16, fontWeight: 800, color: "white"
                }}>
                  <Award size={18} color="#f59e0b" /> Recommended Certifications
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {roadmap.certifications.map((cert, i) => {
                    const pc = PRIORITY_COLOR[cert.priority] || PRIORITY_COLOR.Medium;
                    return (
                      <div key={i} style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        borderRadius: 14, padding: "16px 18px"
                      }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                          <span style={{ fontSize: 14, fontWeight: 700, color: "white" }}>{cert.name}</span>
                          <span style={{
                            fontSize: 11, fontWeight: 700, padding: "3px 10px",
                            borderRadius: 999, background: pc.bg, color: pc.text, border: `1px solid ${pc.border}`
                          }}>
                            {cert.priority}
                          </span>
                        </div>
                        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 8 }}>
                          <Clock size={10} style={{ display: "inline", marginRight: 4 }} />{cert.estimated_time}
                        </div>
                        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{cert.why}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Job-Ready Checklist */}
              <div style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 20, padding: 24
              }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 10, marginBottom: 20,
                  fontSize: 16, fontWeight: 800, color: "white"
                }}>
                  <Star size={18} color="#a855f7" /> Job-Ready Checklist
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {roadmap.job_ready_checklist.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      style={{
                        display: "flex", alignItems: "flex-start", gap: 12,
                        background: "rgba(168,85,247,0.06)",
                        border: "1px solid rgba(168,85,247,0.15)",
                        borderRadius: 12, padding: "14px 16px"
                      }}
                    >
                      <div style={{
                        width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                        background: "rgba(168,85,247,0.2)", border: "1px solid rgba(168,85,247,0.4)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 900, color: "#d8b4fe"
                      }}>
                        {i + 1}
                      </div>
                      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        input::placeholder { color: rgba(255,255,255,0.2); }
        input[type=number]::-webkit-inner-spin-button { opacity: 0.3; }
      `}</style>
    </div>
  );
}
