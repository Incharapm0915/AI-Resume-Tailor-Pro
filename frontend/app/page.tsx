"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import {
  Zap, Target, FileText, Mail,
  ArrowRight, CheckCircle, Sparkles,
  BarChart3, Download, Star
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const features = [
    { icon: <Target size={22} />, title: "ATS Match Score", description: "Instant score showing exactly how well your resume matches the job description.", color: "#6366f1" },
    { icon: <Sparkles size={22} />, title: "AI Enhancement", description: "AI adds missing skills, rewrites bullet points with powerful ATS keywords.", color: "#8b5cf6" },
    { icon: <FileText size={22} />, title: "LaTeX Resume", description: "Beautiful professional LaTeX resume, ready for Overleaf or direct PDF compile.", color: "#a855f7" },
    { icon: <Mail size={22} />, title: "Email Delivery", description: "Your tailored resume lands in your inbox within 60 seconds.", color: "#d946ef" },
    { icon: <BarChart3 size={22} />, title: "Skill Gap Analysis", description: "See exactly which skills are missing and get AI suggestions to fill them.", color: "#6366f1" },
    { icon: <Download size={22} />, title: "Instant Download", description: "Download your .tex file instantly and compile it anywhere you want.", color: "#8b5cf6" },
  ];

  const stats = [
    { value: "95%", label: "ATS Pass Rate" },
    { value: "3x", label: "More Interviews" },
    { value: "< 60s", label: "Processing Time" },
    { value: "Free", label: "Forever" },
  ];

  const steps = [
    { num: "01", icon: "📄", title: "Upload Resume", desc: "Drop your PDF or DOCX resume into our secure uploader" },
    { num: "02", icon: "💼", title: "Add Job Description", desc: "Paste the job description and target role you want" },
    { num: "03", icon: "🤖", title: "AI Analyzes", desc: "Our Groq AI instantly compares and finds gaps" },
    { num: "04", icon: "✨", title: "Get Results", desc: "Receive optimized resume via email in seconds" },
  ];

  const testimonials = [
    { name: "Priya S.", role: "Got hired at Google", text: "My match score went from 34% to 89%. Got a call within 3 days!" },
    { name: "Rahul M.", role: "Software Engineer", text: "The AI suggested projects I hadn't thought of. Resume looked amazing." },
    { name: "Ananya K.", role: "Data Analyst", text: "Finally understand what ATS means. This tool is a game changer." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "white", overflowX: "hidden" }}>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          position: "fixed", top: 0, width: "100%", zIndex: 100,
          background: "rgba(10,10,15,0.85)", backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "16px 60px", display: "flex",
          alignItems: "center", justifyContent: "space-between"
        }}
      >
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

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={() => router.push("/login")}
            style={{
              background: "transparent",
              color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 10, padding: "9px 22px", fontWeight: 600,
              fontSize: 14, cursor: "pointer"
            }}
          >
            Sign In
          </button>
          <button
            onClick={() => router.push("/signup")}
            style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              color: "white", border: "none", borderRadius: 10,
              padding: "10px 24px", fontWeight: 700,
              fontSize: 14, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6
            }}
          >
            Get Started <ArrowRight size={14} />
          </button>
        </div>
      </motion.nav>

      {/* ── Hero ── */}
      <section ref={heroRef} style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 40px 80px", position: "relative", overflow: "hidden" }}>

        {/* Animated background blobs */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute", top: "10%", left: "10%",
              width: 500, height: 500, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)",
              filter: "blur(40px)"
            }}
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute", bottom: "10%", right: "10%",
              width: 600, height: 600, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)",
              filter: "blur(50px)"
            }}
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
              width: 800, height: 400, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(217,70,239,0.15) 0%, transparent 70%)",
              filter: "blur(60px)"
            }}
          />
        </div>

        <motion.div style={{ y, textAlign: "center", position: "relative", zIndex: 1, maxWidth: 900 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: 999, padding: "8px 20px", fontSize: 13,
              fontWeight: 600, color: "#a5b4fc", marginBottom: 32
            }}>
              <Sparkles size={14} /> Powered by Groq AI — World's Fastest LLM
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ fontSize: "clamp(44px, 6vw, 80px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-2px", marginBottom: 28 }}
          >
            The AI Resume Tailor
            <br />
            <span style={{
              background: "linear-gradient(135deg, #6366f1, #a855f7, #d946ef)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}>
              That Gets You Hired
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 19, color: "rgba(255,255,255,0.55)", maxWidth: 580, margin: "0 auto 44px", lineHeight: 1.75 }}
          >
            Upload your resume + job description. Our AI finds skill gaps,
            rewrites your bullets, and generates a perfect ATS-optimized resume in seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}
          >
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => router.push("/signup")}
              style={{
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                color: "white", border: "none", borderRadius: 14,
                padding: "18px 40px", fontWeight: 800, fontSize: 17,
                cursor: "pointer", display: "inline-flex", alignItems: "center",
                gap: 10, boxShadow: "0 0 40px rgba(99,102,241,0.4)"
              }}
            >
              Get Started Free <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              style={{
                background: "rgba(255,255,255,0.06)", color: "white",
                border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14,
                padding: "18px 40px", fontWeight: 700, fontSize: 17,
                cursor: "pointer"
              }}
            >
              See How It Works
            </motion.button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 48, flexWrap: "wrap" }}
          >
            {["Free forever", "100% Free", "Results in 60 seconds"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.45)", fontSize: 14 }}>
                <CheckCircle size={16} color="#6366f1" /> {t}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Stats Bar ── */}
      <section style={{ padding: "20px 60px", background: "rgba(255,255,255,0.03)", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ textAlign: "center", padding: "20px 0" }}
            >
              <div style={{
                fontSize: 36, fontWeight: 900, letterSpacing: "-1px",
                background: "linear-gradient(135deg, #6366f1, #d946ef)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
              }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: "100px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            style={{ textAlign: "center", marginBottom: 70 }}
          >
            <div style={{
              display: "inline-block", background: "rgba(99,102,241,0.12)",
              border: "1px solid rgba(99,102,241,0.25)", borderRadius: 999,
              padding: "6px 18px", fontSize: 13, color: "#a5b4fc",
              fontWeight: 600, marginBottom: 20
            }}>
              Features
            </div>
            <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-1.5px", marginBottom: 16 }}>
              Everything to{" "}
              <span style={{ background: "linear-gradient(135deg, #6366f1, #d946ef)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Land the Job
              </span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 17 }}>Built for freshers and experienced candidates alike</p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 20, padding: 32,
                  cursor: "default"
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: `${f.color}22`,
                  border: `1px solid ${f.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: f.color, marginBottom: 20
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, color: "rgba(255,255,255,0.9)" }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, margin: 0 }}>{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section style={{ padding: "80px 60px", background: "rgba(255,255,255,0.02)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: 70 }}>
            <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-1.5px", marginBottom: 16 }}>
              How It{" "}
              <span style={{ background: "linear-gradient(135deg, #6366f1, #d946ef)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Works
              </span>
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, position: "relative" }}>
            {/* Connector line */}
            <div style={{
              position: "absolute", top: 36, left: "12%", right: "12%",
              height: 1, background: "linear-gradient(90deg, #6366f1, #a855f7, #d946ef)",
              opacity: 0.3, zIndex: 0
            }} />

            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                style={{ textAlign: "center", position: "relative", zIndex: 1 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  style={{
                    width: 72, height: 72, borderRadius: "50%",
                    background: "linear-gradient(135deg, #6366f1, #a855f7)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 20px", fontSize: 28,
                    boxShadow: "0 0 30px rgba(99,102,241,0.4)"
                  }}
                >
                  {step.icon}
                </motion.div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#6366f1", letterSpacing: 2, marginBottom: 8 }}>STEP {step.num}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, color: "rgba(255,255,255,0.9)" }}>{step.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.7 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: "100px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-1.5px" }}>
              Loved by Job Seekers
            </h2>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 20, padding: 28
                }}
              >
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#f59e0b" color="#f59e0b" />)}
                </div>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>"{t.text}"</p>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "rgba(255,255,255,0.9)" }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "#a5b4fc" }}>{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "40px 60px 100px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            style={{
              borderRadius: 28, padding: "80px 60px", textAlign: "center",
              background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))",
              border: "1px solid rgba(99,102,241,0.3)",
              position: "relative", overflow: "hidden"
            }}
          >
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(circle at 50% 50%, rgba(99,102,241,0.15) 0%, transparent 70%)",
              pointerEvents: "none"
            }} />
            <h2 style={{ fontSize: 48, fontWeight: 900, letterSpacing: "-2px", marginBottom: 16 }}>
              Ready to Get Hired?
            </h2>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.55)", marginBottom: 40 }}>
              Start tailoring your resume in seconds — completely free.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              onClick={() => router.push("/signup")}
              style={{
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                color: "white", border: "none", borderRadius: 14,
                padding: "18px 44px", fontWeight: 800, fontSize: 18,
                cursor: "pointer", display: "inline-flex", alignItems: "center",
                gap: 10, boxShadow: "0 0 50px rgba(99,102,241,0.5)"
              }}
            >
              Get Started Free <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        textAlign: "center", padding: "28px 40px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        color: "rgba(255,255,255,0.25)", fontSize: 14
      }}>
        Built with ❤️ using Next.js + FastAPI + Groq AI — ResumAI 2025
      </footer>

    </div>
  );
}