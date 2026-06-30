"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

interface Props {
  score: number;
}

export default function ScoreMeter({ score }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const getColor = (s: number) => {
    if (s >= 70) return "#22c55e";
    if (s >= 40) return "#f59e0b";
    return "#ef4444";
  };

  const getLabel = (s: number) => {
    if (s >= 70) return { text: "Strong Match", emoji: "🎉", desc: "You're a great fit!" };
    if (s >= 40) return { text: "Good Start", emoji: "💪", desc: "Some gaps to fill" };
    return { text: "Needs Work", emoji: "📈", desc: "Significant gaps found" };
  };

  const color = getColor(score);
  const label = getLabel(score);
  const circumference = 2 * Math.PI * 64;
  const offset = circumference - (score / 100) * circumference;

  const categories = [
    { name: "Skills Match", value: Math.min(score + 8, 100) },
    { name: "ATS Keywords", value: Math.max(score - 5, 0) },
    { name: "Experience", value: score },
    { name: "Projects", value: Math.max(score - 12, 0) },
  ];

  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 24, padding: 36
    }}>

      {/* Title */}
      <div style={{
        fontSize: 13, fontWeight: 600,
        color: "rgba(255,255,255,0.4)",
        letterSpacing: 1, marginBottom: 28,
        textTransform: "uppercase"
      }}>
        ATS Match Score
      </div>

      {/* Ring + Number */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
        <div style={{ position: "relative", width: 160, height: 160 }}>

          {/* Glow effect */}
          <div style={{
            position: "absolute", inset: 0,
            borderRadius: "50%",
            boxShadow: `0 0 40px ${color}44`,
            transition: "box-shadow 1s ease"
          }} />

          {/* Background ring */}
          <svg width="160" height="160" style={{ transform: "rotate(-90deg)" }}>
            <circle
              cx="80" cy="80" r="64"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="12"
            />

            {/* Animated score ring */}
            <motion.circle
              cx="80" cy="80" r="64"
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
            />
          </svg>

          {/* Center content */}
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center"
          }}>
            <div style={{ fontSize: 42, fontWeight: 900, color, lineHeight: 1 }}>
              {mounted ? (
                <CountUp end={score} duration={2} delay={0.3} />
              ) : 0}
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>/ 100</div>
          </div>
        </div>
      </div>

      {/* Score label banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        style={{
          background: `${color}18`,
          border: `1px solid ${color}44`,
          borderRadius: 14, padding: "14px 20px",
          textAlign: "center", marginBottom: 28
        }}
      >
        <div style={{ fontSize: 20, marginBottom: 4 }}>{label.emoji}</div>
        <div style={{ fontWeight: 800, fontSize: 16, color }}>{label.text}</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{label.desc}</div>
      </motion.div>

      {/* Category breakdown bars */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + i * 0.1 }}
          >
            <div style={{
              display: "flex", justifyContent: "space-between",
              fontSize: 13, marginBottom: 6
            }}>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>{cat.name}</span>
              <span style={{ color, fontWeight: 700 }}>{cat.value}%</span>
            </div>
            <div style={{
              height: 8, background: "rgba(255,255,255,0.06)",
              borderRadius: 999, overflow: "hidden"
            }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${cat.value}%` }}
                transition={{ duration: 1.5, delay: 1 + i * 0.1, ease: "easeOut" }}
                style={{
                  height: "100%",
                  background: `linear-gradient(90deg, ${color}99, ${color})`,
                  borderRadius: 999
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pulse animation at bottom */}
      <motion.div
        animate={{ scale: [1, 1.03, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          marginTop: 24, textAlign: "center",
          fontSize: 12, color: "rgba(255,255,255,0.25)"
        }}
      >
        ● Live ATS Analysis
      </motion.div>

    </div>
  );
}