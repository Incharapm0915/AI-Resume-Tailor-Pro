"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { Send, X, Sparkles, RotateCcw } from "lucide-react";

const API = "http://127.0.0.1:8000/api";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MSG: Message = {
  role: "assistant",
  content: "Hey there! 👋 I'm your AI career buddy. Ask me anything about resumes, interviews, or job hunting!",
};

export default function ChatbotPopup() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MSG]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [messages, open]);

  const send = async (text?: string) => {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    setInput("");
    const next: Message[] = [...messages, { role: "user", content: msg }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await axios.post(`${API}/resume/chat`, {
        message: msg,
        resume_context: "",
        chat_history: next.slice(-10).map((m) => ({ role: m.role, content: m.content })),
      });
      setMessages((prev) => [...prev, { role: "assistant", content: res.data.response }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Oops! Something went wrong. Try again?" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => setMessages([INITIAL_MSG]);

  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 999 }}>
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            style={{
              position: "absolute",
              bottom: 72,
              right: 0,
              width: 340,
              height: 480,
              background: "#0f0f18",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: 22,
              boxShadow: "0 24px 64px rgba(0,0,0,0.7), 0 0 40px rgba(99,102,241,0.15)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "14px 18px",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "rgba(99,102,241,0.08)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontSize: 26,
                  lineHeight: 1,
                  filter: "drop-shadow(0 0 8px rgba(99,102,241,0.6))",
                }}
              >
                🤖
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "white" }}>
                  Career Assistant
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
                  <motion.div
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#22c55e",
                    }}
                  />
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>
                    Online
                  </span>
                </div>
              </div>
              <button
                onClick={reset}
                title="Clear chat"
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.25)",
                  cursor: "pointer",
                  padding: 4,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <RotateCcw size={14} />
              </button>
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.35)",
                  cursor: "pointer",
                  padding: 4,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "14px 14px 8px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: "flex",
                    justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                    gap: 8,
                    alignItems: "flex-end",
                  }}
                >
                  {m.role === "assistant" && (
                    <div style={{ fontSize: 18, lineHeight: 1, flexShrink: 0, marginBottom: 2 }}>
                      🤖
                    </div>
                  )}
                  <div
                    style={{
                      maxWidth: "78%",
                      background:
                        m.role === "user"
                          ? "linear-gradient(135deg, #6366f1, #a855f7)"
                          : "rgba(255,255,255,0.06)",
                      border: m.role === "user" ? "none" : "1px solid rgba(255,255,255,0.08)",
                      borderRadius:
                        m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      padding: "10px 13px",
                      fontSize: 13,
                      lineHeight: 1.6,
                      color: m.role === "user" ? "white" : "rgba(255,255,255,0.85)",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                    }}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing dots */}
              <AnimatePresence>
                {loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ display: "flex", alignItems: "flex-end", gap: 8 }}
                  >
                    <div style={{ fontSize: 18, lineHeight: 1, flexShrink: 0 }}>🤖</div>
                    <div
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "16px 16px 16px 4px",
                        padding: "12px 16px",
                        display: "flex",
                        gap: 5,
                        alignItems: "center",
                      }}
                    >
                      {[0, 1, 2].map((j) => (
                        <motion.div
                          key={j}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.7, repeat: Infinity, delay: j * 0.15 }}
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, #6366f1, #a855f7)",
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div
              style={{
                padding: "10px 12px",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                gap: 8,
                alignItems: "center",
                flexShrink: 0,
                background: "rgba(0,0,0,0.2)",
              }}
            >
              <div
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderRadius: 12,
                  padding: "9px 13px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Sparkles size={13} color="rgba(255,255,255,0.25)" />
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Ask me anything..."
                  style={{
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "white",
                    fontSize: 13,
                    fontFamily: "inherit",
                  }}
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => send()}
                disabled={!input.trim() || loading}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: input.trim()
                    ? "linear-gradient(135deg, #6366f1, #a855f7)"
                    : "rgba(255,255,255,0.05)",
                  border: "none",
                  cursor: input.trim() ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "background 0.2s",
                }}
              >
                <Send size={15} color={input.trim() ? "white" : "rgba(255,255,255,0.2)"} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((v) => !v)}
        animate={open ? { rotate: 0 } : { rotate: [0, -8, 8, 0] }}
        transition={open ? {} : { duration: 0.5, repeat: Infinity, repeatDelay: 4 }}
        style={{
          width: 58,
          height: 58,
          borderRadius: "50%",
          background: open
            ? "rgba(239,68,68,0.15)"
            : "linear-gradient(135deg, #6366f1, #a855f7)",
          border: open ? "1px solid rgba(239,68,68,0.4)" : "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: open ? 0 : 26,
          boxShadow: open
            ? "none"
            : "0 0 24px rgba(99,102,241,0.5), 0 6px 20px rgba(0,0,0,0.4)",
          transition: "background 0.2s, box-shadow 0.2s, font-size 0.15s",
        }}
      >
        {open ? <X size={22} color="rgba(239,68,68,0.9)" /> : "🤖"}
      </motion.button>
    </div>
  );
}
