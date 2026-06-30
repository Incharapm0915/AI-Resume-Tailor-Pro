"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Send, Sparkles, User, Bot,
  Zap, Trash2, Copy, CheckCircle
} from "lucide-react";

const API = "http://127.0.0.1:8000/api";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestions = [
  "Improve my experience section",
  "Make my skills section stronger",
  "How to write better bullet points?",
  "What ATS keywords should I add?",
  "How to explain a career gap?",
  "Make my summary more impactful",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm your AI Resume Coach 🎯 I can help you improve any section of your resume, suggest better bullet points, add ATS keywords, or answer any career questions. What would you like to work on?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const resumeContext = typeof window !== "undefined"
    ? (() => {
        const stored = localStorage.getItem("resumeResults");
        if (stored) {
          const data = JSON.parse(stored);
          return `Match Score: ${data.match_score}, Skills: ${data.enhanced_skills?.join(", ")}, Missing: ${data.missing_skills?.join(", ")}`;
        }
        return "";
      })()
    : "";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    const userMessage: Message = {
      role: "user",
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await axios.post(`${API}/resume/chat`, {
        message: messageText,
        resume_context: resumeContext,
        chat_history: history
      });

      const aiMessage: Message = {
        role: "assistant",
        content: res.data.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again!",
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const copyMessage = (content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  const clearChat = () => {
    setMessages([{
      role: "assistant",
      content: "Chat cleared! How can I help you with your resume?",
      timestamp: new Date()
    }]);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div style={{
      height: "100vh", background: "#0a0a0f",
      color: "white", display: "flex",
      flexDirection: "column"
    }}>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          padding: "24px 40px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(10,10,15,0.8)",
          backdropFilter: "blur(20px)",
          flexShrink: 0
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 14,
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 20px rgba(99,102,241,0.4)"
          }}>
            <Bot size={22} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>Resume AI Coach</div>
            <div style={{
              display: "flex", alignItems: "center", gap: 6,
              fontSize: 13, color: "rgba(255,255,255,0.4)"
            }}>
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#22c55e"
                }}
              />
              Online · Powered by Groq AI
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={clearChat}
            style={{
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.2)",
              borderRadius: 10, padding: "8px 16px",
              color: "#fca5a5", cursor: "pointer",
              fontSize: 13, fontWeight: 600,
              display: "flex", alignItems: "center", gap: 6
            }}
          >
            <Trash2 size={14} /> Clear Chat
          </motion.button>
        </div>
      </motion.div>

      {/* Messages Area */}
      <div style={{
        flex: 1, overflowY: "auto",
        padding: "30px 40px",
        display: "flex", flexDirection: "column", gap: 20
      }}>

        {/* Suggestion chips — show only at start */}
        {messages.length === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginBottom: 10 }}
          >
            <div style={{
              fontSize: 12, fontWeight: 700,
              color: "rgba(255,255,255,0.25)",
              letterSpacing: 1, marginBottom: 12,
              textTransform: "uppercase"
            }}>
              Suggested Questions
            </div>
            <div style={{
              display: "flex", flexWrap: "wrap", gap: 8
            }}>
              {suggestions.map((s, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => sendMessage(s)}
                  style={{
                    background: "rgba(99,102,241,0.1)",
                    border: "1px solid rgba(99,102,241,0.25)",
                    borderRadius: 999, padding: "8px 16px",
                    color: "#a5b4fc", cursor: "pointer",
                    fontSize: 13, fontWeight: 600,
                    fontFamily: "inherit"
                  }}
                >
                  {s}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Messages */}
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                gap: 12, alignItems: "flex-start"
              }}
            >
              {/* AI Avatar */}
              {msg.role === "assistant" && (
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: "linear-gradient(135deg, #6366f1, #a855f7)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginTop: 4
                }}>
                  <Zap size={16} color="white" />
                </div>
              )}

              <div style={{ maxWidth: "75%" }}>
                {/* Message bubble */}
                <div style={{
                  background: msg.role === "user"
                    ? "linear-gradient(135deg, #6366f1, #a855f7)"
                    : "rgba(255,255,255,0.04)",
                  border: msg.role === "user"
                    ? "none"
                    : "1px solid rgba(255,255,255,0.08)",
                  borderRadius: msg.role === "user"
                    ? "20px 20px 4px 20px"
                    : "20px 20px 20px 4px",
                  padding: "16px 20px",
                  boxShadow: msg.role === "user"
                    ? "0 4px 20px rgba(99,102,241,0.3)"
                    : "none"
                }}>
                  <p style={{
                    margin: 0, fontSize: 15,
                    lineHeight: 1.75,
                    color: msg.role === "user"
                      ? "white"
                      : "rgba(255,255,255,0.85)",
                    whiteSpace: "pre-wrap"
                  }}>
                    {msg.content}
                  </p>
                </div>

                {/* Timestamp + Copy */}
                <div style={{
                  display: "flex", alignItems: "center",
                  gap: 10, marginTop: 6,
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start"
                }}>
                  <span style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.2)"
                  }}>
                    {formatTime(msg.timestamp)}
                  </span>
                  {msg.role === "assistant" && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      onClick={() => copyMessage(msg.content, i)}
                      style={{
                        background: "none", border: "none",
                        color: copied === i ? "#22c55e" : "rgba(255,255,255,0.2)",
                        cursor: "pointer", padding: 0,
                        display: "flex", alignItems: "center", gap: 4,
                        fontSize: 11, fontWeight: 600
                      }}
                    >
                      {copied === i
                        ? <><CheckCircle size={11} /> Copied</>
                        : <><Copy size={11} /> Copy</>
                      }
                    </motion.button>
                  )}
                </div>
              </div>

              {/* User Avatar */}
              {msg.role === "user" && (
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginTop: 4
                }}>
                  <User size={16} color="rgba(255,255,255,0.6)" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Loading indicator */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                display: "flex", alignItems: "center",
                gap: 12
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Zap size={16} color="white" />
              </div>
              <div style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px 20px 20px 4px",
                padding: "16px 20px",
                display: "flex", gap: 6, alignItems: "center"
              }}>
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.15
                    }}
                    style={{
                      width: 8, height: 8, borderRadius: "50%",
                      background: "linear-gradient(135deg, #6366f1, #a855f7)"
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          padding: "20px 40px 28px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(10,10,15,0.8)",
          backdropFilter: "blur(20px)",
          flexShrink: 0
        }}
      >
        <div style={{
          display: "flex", gap: 12,
          alignItems: "flex-end"
        }}>
          <div style={{
            flex: 1,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 16, padding: "14px 20px",
            display: "flex", alignItems: "center", gap: 12
          }}>
            <Sparkles size={16} color="rgba(255,255,255,0.3)" />
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask anything about your resume..."
              style={{
                flex: 1, background: "transparent",
                border: "none", outline: "none",
                color: "white", fontSize: 15,
                fontFamily: "inherit"
              }}
              onFocus={(e) => {
                const parent = e.target.parentElement!;
                parent.style.borderColor = "#6366f1";
                parent.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.15)";
              }}
              onBlur={(e) => {
                const parent = e.target.parentElement!;
                parent.style.borderColor = "rgba(255,255,255,0.1)";
                parent.style.boxShadow = "none";
              }}
            />
            <div style={{
              fontSize: 11, color: "rgba(255,255,255,0.2)",
              whiteSpace: "nowrap"
            }}>
              Enter ↵
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            style={{
              width: 54, height: 54, borderRadius: 14,
              background: input.trim()
                ? "linear-gradient(135deg, #6366f1, #a855f7)"
                : "rgba(255,255,255,0.05)",
              border: "none", cursor: input.trim() ? "pointer" : "not-allowed",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: input.trim() ? "0 0 20px rgba(99,102,241,0.4)" : "none",
              transition: "all 0.2s", flexShrink: 0
            }}
          >
            <Send
              size={20}
              color={input.trim() ? "white" : "rgba(255,255,255,0.2)"}
            />
          </motion.button>
        </div>

        <div style={{
          textAlign: "center", marginTop: 12,
          fontSize: 12, color: "rgba(255,255,255,0.15)"
        }}>
          Powered by Groq AI · Llama 3.3 70B
        </div>
      </motion.div>

    </div>
  );
}