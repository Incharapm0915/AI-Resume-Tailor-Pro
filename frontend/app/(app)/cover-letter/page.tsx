"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, Sparkles, Copy, Download,
  Check, Loader2, ArrowRight,
  Upload, CheckCircle, X
} from "lucide-react";

const TONES = [
  { value: "formal", label: "Formal", desc: "Professional & polished", color: "#6366f1" },
  { value: "casual", label: "Casual", desc: "Warm & conversational", color: "#22c55e" },
  { value: "confident", label: "Confident", desc: "Bold & assertive", color: "#f59e0b" },
  { value: "creative", label: "Creative", desc: "Unique & memorable", color: "#a855f7" },
];

export default function CoverLetterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [jobDescription, setJobDescription] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [applicantName, setApplicantName] = useState("");
  const [tone, setTone] = useState("formal");
  const [result, setResult] = useState<{ cover_letter: string; subject_line: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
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

  const handleGenerate = async () => {
    if (!file) {
      setError("Please upload your resume (PDF or DOCX).");
      return;
    }
    if (!jobDescription.trim() || !companyName.trim() || !applicantName.trim()) {
      setError("Please fill in all fields before generating.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("job_description", jobDescription);
      formData.append("company_name", companyName);
      formData.append("applicant_name", applicantName);
      formData.append("tone", tone);

      const res = await fetch("http://localhost:8000/api/cover-letter/generate", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Failed to generate cover letter");
      }

      const data = await res.json();
      setResult(data);
    } catch (e: any) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.cover_letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (!result) return;
    setDownloading(true);
    try {
      const res = await fetch("http://localhost:8000/api/cover-letter/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cover_letter: result.cover_letter,
          subject_line: result.subject_line,
          applicant_name: applicantName,
          company_name: companyName,
        }),
      });

      if (!res.ok) throw new Error("Download failed");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cover_letter_${companyName.replace(/\s+/g, "_")}.docx`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e: any) {
      setError(e.message || "Download failed.");
    } finally {
      setDownloading(false);
    }
  };

  const selectedTone = TONES.find((t) => t.value === tone)!;

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12,
    padding: "12px 14px", color: "white", fontSize: 14,
    fontFamily: "inherit", outline: "none", boxSizing: "border-box",
    transition: "border-color 0.2s"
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
          <FileText size={13} /> Cover Letter Generator
        </div>
        <h1 style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-2px", marginBottom: 12 }}>
          AI Cover{" "}
          <span style={{
            background: "linear-gradient(135deg, #6366f1, #a855f7, #d946ef)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>Letter Writer</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 17 }}>
          Upload your resume + job description → AI writes a tailored cover letter → download as .docx
        </p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: result ? "1fr 1fr" : "1fr", gap: 32, alignItems: "start" }}>

        {/* Input Panel */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>

          {/* Name + Company */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 8 }}>
                Your Name
              </label>
              <input
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="e.g. Vinay Alur"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 8 }}>
                Company Name
              </label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Google"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
          </div>

          {/* Tone Selector */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 10 }}>
              Tone
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {TONES.map((t) => (
                <motion.div
                  key={t.value}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setTone(t.value)}
                  style={{
                    padding: "12px 10px", borderRadius: 12, cursor: "pointer", textAlign: "center",
                    background: tone === t.value ? `${t.color}18` : "rgba(255,255,255,0.03)",
                    border: tone === t.value ? `1px solid ${t.color}55` : "1px solid rgba(255,255,255,0.08)",
                    transition: "all 0.2s"
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 700, color: tone === t.value ? t.color : "rgba(255,255,255,0.6)", marginBottom: 3 }}>
                    {t.label}
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{t.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Resume Upload */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 10 }}>
              Your Resume
            </label>
            <motion.div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              animate={{
                borderColor: dragOver ? "#6366f1" : file ? "#a855f7" : "rgba(255,255,255,0.12)",
                background: dragOver ? "rgba(99,102,241,0.08)" : "rgba(255,255,255,0.02)",
              }}
              transition={{ duration: 0.2 }}
              style={{
                border: "2px dashed rgba(255,255,255,0.12)", borderRadius: 18,
                cursor: "pointer", minHeight: 160,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                textAlign: "center", padding: "28px 24px",
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.doc"
                style={{ display: "none" }}
                onChange={(e) => { const f = e.target.files?.[0]; if (f) acceptFile(f); }}
              />

              <AnimatePresence mode="wait">
                {file ? (
                  <motion.div
                    key="selected"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    style={{ width: "100%" }}
                  >
                    <CheckCircle size={36} color="#a855f7" style={{ margin: "0 auto 12px" }} />
                    <div style={{ fontWeight: 700, color: "#a5b4fc", fontSize: 14, marginBottom: 4 }}>
                      {file.name}
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginBottom: 14 }}>
                      {(file.size / 1024).toFixed(1)} KB — click to change
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 6,
                        background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)",
                        borderRadius: 8, padding: "5px 12px",
                        color: "#fca5a5", fontSize: 12, fontWeight: 600, cursor: "pointer"
                      }}
                    >
                      <X size={12} /> Remove
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <motion.div animate={{ y: dragOver ? -6 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
                      <Upload size={36} color={dragOver ? "#6366f1" : "rgba(255,255,255,0.18)"}
                        style={{ margin: "0 auto 12px" }} />
                    </motion.div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: dragOver ? "#a5b4fc" : "rgba(255,255,255,0.8)" }}>
                      {dragOver ? "Drop it here!" : "Drop your resume here"}
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginBottom: 14 }}>
                      PDF or DOCX supported
                    </div>
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)",
                      borderRadius: 8, padding: "6px 16px", color: "#a5b4fc", fontSize: 12, fontWeight: 600
                    }}>
                      <FileText size={13} /> Browse files
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Job Description */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 8 }}>
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              rows={7}
              style={{
                width: "100%", background: "rgba(255,255,255,0.02)",
                border: "2px dashed rgba(255,255,255,0.12)", borderRadius: 14,
                padding: "14px", color: "white", fontSize: 13,
                fontFamily: "inherit", resize: "vertical", outline: "none",
                lineHeight: 1.7, boxSizing: "border-box", transition: "border-color 0.2s"
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.12)")}
            />
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{
                  background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: 12, padding: "12px 16px", color: "#fca5a5",
                  fontSize: 14, marginBottom: 16, display: "flex", alignItems: "center", gap: 8
                }}
              >
                <X size={15} /> {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Generate Button */}
          <motion.button
            whileHover={{ scale: loading ? 1 : 1.03 }}
            whileTap={{ scale: loading ? 1 : 0.97 }}
            onClick={handleGenerate}
            disabled={loading}
            style={{
              width: "100%",
              background: loading ? "rgba(99,102,241,0.4)" : "linear-gradient(135deg, #6366f1, #a855f7)",
              color: "white", border: "none", borderRadius: 14,
              padding: "16px", fontWeight: 800, fontSize: 16,
              cursor: loading ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: 10, boxShadow: loading ? "none" : "0 0 40px rgba(99,102,241,0.3)",
              fontFamily: "inherit"
            }}
          >
            {loading ? (
              <><Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} /> Writing your cover letter...</>
            ) : (
              <><Sparkles size={20} /> Generate Cover Letter <ArrowRight size={20} /></>
            )}
          </motion.button>
        </motion.div>

        {/* Result Panel */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 24, overflow: "hidden",
                position: "sticky", top: 24
              }}
            >
              {/* Result header */}
              <div style={{
                padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)",
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4 }}>Cover Letter</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: selectedTone.color }} />
                    {selectedTone.label} tone · {companyName}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={handleCopy}
                    style={{
                      display: "flex", alignItems: "center", gap: 6,
                      background: copied ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.06)",
                      border: copied ? "1px solid rgba(34,197,94,0.3)" : "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 10, padding: "8px 14px",
                      color: copied ? "#86efac" : "rgba(255,255,255,0.6)",
                      fontSize: 13, fontWeight: 600, cursor: "pointer",
                      fontFamily: "inherit", transition: "all 0.2s"
                    }}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? "Copied!" : "Copy"}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: downloading ? 1 : 1.05 }} whileTap={{ scale: downloading ? 1 : 0.95 }}
                    onClick={handleDownload}
                    disabled={downloading}
                    style={{
                      display: "flex", alignItems: "center", gap: 6,
                      background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)",
                      borderRadius: 10, padding: "8px 14px",
                      color: "#a5b4fc", fontSize: 13, fontWeight: 600,
                      cursor: downloading ? "not-allowed" : "pointer",
                      fontFamily: "inherit", transition: "all 0.2s"
                    }}
                  >
                    {downloading
                      ? <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />
                      : <Download size={15} />}
                    {downloading ? "Exporting..." : "Download .docx"}
                  </motion.button>
                </div>
              </div>

              {/* Subject line */}
              <div style={{
                padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(99,102,241,0.06)"
              }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#a5b4fc", textTransform: "uppercase", letterSpacing: 1.2 }}>
                  Subject Line
                </span>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", marginTop: 4, fontWeight: 600 }}>
                  {result.subject_line}
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: "24px", maxHeight: "60vh", overflowY: "auto" }}>
                {result.cover_letter.split("\n\n").map((para, i) => (
                  <p key={i} style={{
                    fontSize: 14, lineHeight: 1.8,
                    color: "rgba(255,255,255,0.75)",
                    margin: "0 0 16px 0"
                  }}>
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        textarea::placeholder, input::placeholder { color: rgba(255,255,255,0.2); }
      `}</style>
    </div>
  );
}
