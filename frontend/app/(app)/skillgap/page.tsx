"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  CheckCircle, XCircle, Sparkles,
  TrendingUp, AlertCircle, ArrowRight
} from "lucide-react";

export default function SkillGapPage() {
  const router = useRouter();
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("resumeResults");
    if (stored) setResults(JSON.parse(stored));
  }, []);

  if (!results) return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0f",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      color: "white", textAlign: "center", padding: 40
    }}>
      <div style={{ fontSize: 60, marginBottom: 20 }}>📊</div>
      <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>
        No Analysis Found
      </h2>
      <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>
        Please analyze your resume first to see the skill gap
      </p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => router.push("/dashboard")}
        style={{
          background: "linear-gradient(135deg, #6366f1, #a855f7)",
          color: "white", border: "none", borderRadius: 14,
          padding: "14px 32px", fontWeight: 700,
          fontSize: 16, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 8
        }}
      >
        Go to Dashboard <ArrowRight size={18} />
      </motion.button>
    </div>
  );

  const matched = results.matched_skills || [];
  const missing = results.missing_skills || [];
  const enhanced = results.enhanced_skills || [];
  const total = matched.length + missing.length;
  const matchPercent = total > 0 ? Math.round((matched.length / total) * 100) : 0;

  const allSkills = [
    ...matched.map((s: string) => ({ name: s, type: "matched", value: 85 + Math.random() * 15 })),
    ...missing.map((s: string) => ({ name: s, type: "missing", value: 20 + Math.random() * 30 })),
    ...enhanced.filter((s: string) => !matched.includes(s) && !missing.includes(s))
      .map((s: string) => ({ name: s, type: "enhanced", value: 50 + Math.random() * 30 }))
  ];

  const getBarColor = (type: string) => {
    if (type === "matched") return { bg: "rgba(34,197,94,0.15)", bar: "#22c55e", text: "#86efac" };
    if (type === "missing") return { bg: "rgba(239,68,68,0.15)", bar: "#ef4444", text: "#fca5a5" };
    return { bg: "rgba(99,102,241,0.15)", bar: "#818cf8", text: "#a5b4fc" };
  };

  const getTypeLabel = (type: string) => {
    if (type === "matched") return "✅ You have this";
    if (type === "missing") return "❌ Missing";
    return "✨ AI Added";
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
          <Sparkles size={13} /> Skill Gap Analysis
        </div>
        <h1 style={{
          fontSize: 44, fontWeight: 900,
          letterSpacing: "-2px", marginBottom: 12
        }}>
          Your Skill{" "}
          <span style={{
            background: "linear-gradient(135deg, #6366f1, #a855f7, #d946ef)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>Gap Report</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 17 }}>
          Visual breakdown of your skills vs job requirements
        </p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16, marginBottom: 32
        }}
      >
        {[
          {
            icon: <TrendingUp size={20} />,
            label: "Match Rate",
            value: `${matchPercent}%`,
            color: "#6366f1",
            bg: "rgba(99,102,241,0.15)"
          },
          {
            icon: <CheckCircle size={20} />,
            label: "Matched Skills",
            value: matched.length,
            color: "#22c55e",
            bg: "rgba(34,197,94,0.15)"
          },
          {
            icon: <XCircle size={20} />,
            label: "Missing Skills",
            value: missing.length,
            color: "#ef4444",
            bg: "rgba(239,68,68,0.15)"
          },
          {
            icon: <Sparkles size={20} />,
            label: "AI Enhanced",
            value: enhanced.length,
            color: "#a855f7",
            bg: "rgba(168,85,247,0.15)"
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            style={{
              background: card.bg,
              border: `1px solid ${card.color}33`,
              borderRadius: 20, padding: 24,
              display: "flex", flexDirection: "column", gap: 12
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: `${card.color}22`,
              display: "flex", alignItems: "center",
              justifyContent: "center", color: card.color
            }}>
              {card.icon}
            </div>
            <div>
              <div style={{
                fontSize: 32, fontWeight: 900,
                color: card.color, lineHeight: 1
              }}>
                {card.value}
              </div>
              <div style={{
                fontSize: 13, color: "rgba(255,255,255,0.4)",
                marginTop: 4
              }}>
                {card.label}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Overall Progress Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 24, padding: 32, marginBottom: 24
        }}
      >
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: 16
        }}>
          <div style={{ fontWeight: 700, fontSize: 18 }}>Overall Match Progress</div>
          <div style={{
            background: "rgba(99,102,241,0.15)",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: 999, padding: "4px 14px",
            fontSize: 14, fontWeight: 700, color: "#a5b4fc"
          }}>
            {matchPercent}% Complete
          </div>
        </div>

        {/* Stacked progress bar */}
        <div style={{
          height: 20, background: "rgba(255,255,255,0.06)",
          borderRadius: 999, overflow: "hidden",
          display: "flex"
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${matchPercent}%` }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            style={{
              height: "100%",
              background: "linear-gradient(90deg, #22c55e, #16a34a)",
              borderRadius: "999px 0 0 999px"
            }}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${100 - matchPercent}%` }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            style={{
              height: "100%",
              background: "linear-gradient(90deg, #ef444466, #ef4444aa)"
            }}
          />
        </div>

        <div style={{
          display: "flex", gap: 24, marginTop: 12
        }}>
          {[
            { color: "#22c55e", label: "Skills matched" },
            { color: "#ef4444", label: "Skills missing" },
            { color: "#818cf8", label: "AI enhanced" },
          ].map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center",
              gap: 8, fontSize: 13, color: "rgba(255,255,255,0.5)"
            }}>
              <div style={{
                width: 10, height: 10, borderRadius: "50%",
                background: item.color
              }} />
              {item.label}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Skill Bars */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>

        {/* Matched Skills */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 24, padding: 28
          }}
        >
          <div style={{
            display: "flex", alignItems: "center",
            gap: 10, marginBottom: 24
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "rgba(34,197,94,0.15)",
              display: "flex", alignItems: "center",
              justifyContent: "center"
            }}>
              <CheckCircle size={18} color="#22c55e" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Matched Skills</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                Skills you already have
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {matched.length === 0 ? (
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14, textAlign: "center", padding: 20 }}>
                No matched skills found
              </div>
            ) : matched.map((skill: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
              >
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  fontSize: 13, marginBottom: 6
                }}>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
                    {skill}
                  </span>
                  <span style={{ color: "#22c55e", fontWeight: 700 }}>
                    {80 + Math.floor(i * 3) % 20}%
                  </span>
                </div>
                <div style={{
                  height: 8, background: "rgba(255,255,255,0.06)",
                  borderRadius: 999, overflow: "hidden"
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${80 + Math.floor(i * 3) % 20}%` }}
                    transition={{ duration: 1.2, delay: 0.5 + i * 0.05 }}
                    style={{
                      height: "100%",
                      background: "linear-gradient(90deg, #16a34a, #22c55e)",
                      borderRadius: 999
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Missing Skills */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 24, padding: 28
          }}
        >
          <div style={{
            display: "flex", alignItems: "center",
            gap: 10, marginBottom: 24
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "rgba(239,68,68,0.15)",
              display: "flex", alignItems: "center",
              justifyContent: "center"
            }}>
              <XCircle size={18} color="#ef4444" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Missing Skills</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                Skills you need to learn
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {missing.length === 0 ? (
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 14, textAlign: "center", padding: 20 }}>
                No missing skills — great match!
              </div>
            ) : missing.map((skill: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
              >
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  fontSize: 13, marginBottom: 6
                }}>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
                    {skill}
                  </span>
                  <span style={{ color: "#ef4444", fontWeight: 700 }}>
                    {20 + Math.floor(i * 7) % 30}%
                  </span>
                </div>
                <div style={{
                  height: 8, background: "rgba(255,255,255,0.06)",
                  borderRadius: 999, overflow: "hidden"
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${20 + Math.floor(i * 7) % 30}%` }}
                    transition={{ duration: 1.2, delay: 0.5 + i * 0.05 }}
                    style={{
                      height: "100%",
                      background: "linear-gradient(90deg, #b91c1c, #ef4444)",
                      borderRadius: 999
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* AI Enhanced Skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 24, padding: 28, marginTop: 24
        }}
      >
        <div style={{
          display: "flex", alignItems: "center",
          gap: 10, marginBottom: 24
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "rgba(168,85,247,0.15)",
            display: "flex", alignItems: "center",
            justifyContent: "center"
          }}>
            <Sparkles size={18} color="#a855f7" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>AI Enhanced Skills</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
              Skills added by AI to boost your resume
            </div>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 14
        }}>
          {enhanced.map((skill: string, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              whileHover={{ y: -2 }}
              style={{
                background: "rgba(168,85,247,0.08)",
                border: "1px solid rgba(168,85,247,0.2)",
                borderRadius: 14, padding: "12px 16px"
              }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between",
                fontSize: 13, marginBottom: 8
              }}>
                <span style={{ color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>
                  {skill}
                </span>
                <span style={{ color: "#a855f7", fontWeight: 700 }}>
                  {50 + Math.floor(i * 11) % 40}%
                </span>
              </div>
              <div style={{
                height: 6, background: "rgba(255,255,255,0.06)",
                borderRadius: 999, overflow: "hidden"
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${50 + Math.floor(i * 11) % 40}%` }}
                  transition={{ duration: 1.2, delay: 0.6 + i * 0.05 }}
                  style={{
                    height: "100%",
                    background: "linear-gradient(90deg, #7c3aed, #a855f7)",
                    borderRadius: 999
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{ textAlign: "center", marginTop: 40 }}
      >
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push("/results")}
          style={{
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            color: "white", border: "none", borderRadius: 14,
            padding: "16px 40px", fontWeight: 800,
            fontSize: 17, cursor: "pointer",
            display: "inline-flex", alignItems: "center",
            gap: 10, boxShadow: "0 0 40px rgba(99,102,241,0.3)"
          }}
        >
          View Full Results <ArrowRight size={20} />
        </motion.button>
      </motion.div>

    </div>
  );
}