"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, LayoutDashboard, FileText,
  MessageSquare, FolderOpen, ChevronLeft,
  ChevronRight, Sparkles, BarChart3,
  LogOut, User, Mail, ChevronUp, BrainCircuit, PenLine, Map
} from "lucide-react";
import { getUser, clearAuth } from "../lib/auth";

const navItems = [
  { icon: <LayoutDashboard size={20} />, label: "Dashboard", path: "/dashboard" },
  { icon: <FileText size={20} />, label: "Results", path: "/results" },
  { icon: <BarChart3 size={20} />, label: "Skill Gap", path: "/skillgap" },
  { icon: <Sparkles size={20} />, label: "Projects", path: "/projects" },
  { icon: <FolderOpen size={20} />, label: "My Resumes", path: "/resumes" },
  { icon: <MessageSquare size={20} />, label: "Resume Chat", path: "/chat" },
  { icon: <BrainCircuit size={20} />, label: "Interview Prep", path: "/interview" },
  { icon: <PenLine size={20} />, label: "Cover Letter", path: "/cover-letter" },
  { icon: <Map size={20} />, label: "Career Roadmap", path: "/career-roadmap" },
];

function getInitials(name: string, email: string) {
  if (name && name.trim()) {
    const parts = name.trim().split(" ");
    return parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
}

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState<{ email: string; full_name: string } | null>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleSignOut = () => {
    clearAuth();
    router.push("/login");
  };

  const displayName = user?.full_name?.trim() || user?.email?.split("@")[0] || "User";
  const initials = user ? getInitials(user.full_name || "", user.email) : "U";

  return (
    <>
      <motion.div
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{
          position: "fixed", top: 0, left: 0, bottom: 0,
          zIndex: 200, display: "flex", flexDirection: "column",
          background: "rgba(10,10,15,0.98)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)",
          overflow: "hidden"
        }}
      >
        {/* Logo */}
        <div style={{
          padding: collapsed ? "20px 0" : "24px 20px",
          display: "flex", alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          minHeight: 70
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <motion.div
              whileHover={{ scale: 1.1 }}
              style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer"
              }}
              onClick={() => router.push("/")}
            >
              <Zap size={18} color="white" />
            </motion.div>
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  style={{ fontWeight: 800, fontSize: 18, whiteSpace: "nowrap", color: "white" }}
                >
                  ResumAI
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {!collapsed && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCollapsed(true)}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 8, width: 28, height: 28,
                  display: "flex", alignItems: "center",
                  justifyContent: "center", cursor: "pointer",
                  color: "rgba(255,255,255,0.4)", flexShrink: 0
                }}
              >
                <ChevronLeft size={14} />
              </motion.button>
            )}
          </AnimatePresence>

          {collapsed && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setCollapsed(false)}
              style={{
                position: "absolute", right: -12, top: 22,
                background: "rgba(99,102,241,0.9)",
                border: "none", borderRadius: "50%",
                width: 24, height: 24,
                display: "flex", alignItems: "center",
                justifyContent: "center", cursor: "pointer",
                color: "white", zIndex: 10
              }}
            >
              <ChevronRight size={12} />
            </motion.button>
          )}
        </div>

        {/* Nav Label */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                padding: "20px 20px 8px",
                fontSize: 10, fontWeight: 700,
                color: "rgba(255,255,255,0.25)",
                letterSpacing: 2, textTransform: "uppercase"
              }}
            >
              Navigation
            </motion.div>
          )}
        </AnimatePresence>

        {/* Nav Items */}
        <div style={{
          flex: 1, padding: collapsed ? "12px 10px" : "8px 12px",
          display: "flex", flexDirection: "column", gap: 4,
          overflowY: "auto"
        }}>
          {navItems.map((item, i) => {
            const isActive = pathname === item.path;
            return (
              <motion.div
                key={i}
                whileHover={{ x: collapsed ? 0 : 4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push(item.path)}
                title={collapsed ? item.label : ""}
                style={{
                  display: "flex", alignItems: "center",
                  gap: 12, padding: collapsed ? "12px 0" : "11px 14px",
                  borderRadius: 12, cursor: "pointer",
                  justifyContent: collapsed ? "center" : "flex-start",
                  background: isActive
                    ? "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))"
                    : "transparent",
                  border: isActive
                    ? "1px solid rgba(99,102,241,0.3)"
                    : "1px solid transparent",
                  color: isActive ? "#a5b4fc" : "rgba(255,255,255,0.45)",
                  transition: "all 0.2s",
                  position: "relative"
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    style={{
                      position: "absolute", left: 0,
                      top: "20%", bottom: "20%",
                      width: 3, borderRadius: 999,
                      background: "linear-gradient(180deg, #6366f1, #a855f7)"
                    }}
                  />
                )}
                <span style={{ flexShrink: 0 }}>{item.icon}</span>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.15 }}
                      style={{
                        fontSize: 14, fontWeight: isActive ? 700 : 500,
                        whiteSpace: "nowrap"
                      }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* User Profile Button */}
        <div style={{
          padding: collapsed ? "12px 10px" : "12px",
          borderTop: "1px solid rgba(255,255,255,0.06)"
        }}>
          <motion.div
            whileHover={{ background: "rgba(255,255,255,0.06)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setProfileOpen((v) => !v)}
            title={collapsed ? displayName : ""}
            style={{
              display: "flex", alignItems: "center",
              gap: 10, padding: collapsed ? "10px 0" : "10px 12px",
              borderRadius: 12, cursor: "pointer",
              justifyContent: collapsed ? "center" : "flex-start",
              border: profileOpen
                ? "1px solid rgba(99,102,241,0.3)"
                : "1px solid transparent",
              background: profileOpen ? "rgba(99,102,241,0.08)" : "transparent",
              transition: "all 0.2s"
            }}
          >
            {/* Avatar */}
            <div style={{
              width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 800, color: "white",
              boxShadow: "0 0 12px rgba(99,102,241,0.4)"
            }}>
              {initials}
            </div>

            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.15 }}
                  style={{ flex: 1, minWidth: 0 }}
                >
                  <div style={{
                    fontSize: 13, fontWeight: 700, color: "white",
                    whiteSpace: "nowrap", overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {displayName}
                  </div>
                  <div style={{
                    fontSize: 11, color: "rgba(255,255,255,0.35)",
                    whiteSpace: "nowrap", overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {user?.email || ""}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, rotate: profileOpen ? 0 : 180 }}
                  exit={{ opacity: 0 }}
                  style={{ color: "rgba(255,255,255,0.3)", flexShrink: 0 }}
                >
                  <ChevronUp size={14} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>

      {/* Profile Popup */}
      <AnimatePresence>
        {profileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProfileOpen(false)}
              style={{
                position: "fixed", inset: 0,
                zIndex: 300
              }}
            />

            {/* Popup */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              style={{
                position: "fixed",
                bottom: 90,
                left: collapsed ? 82 : 252,
                zIndex: 400,
                width: 260,
                background: "#0f0f18",
                border: "1px solid rgba(99,102,241,0.25)",
                borderRadius: 18,
                boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 30px rgba(99,102,241,0.1)",
                overflow: "hidden"
              }}
            >
              {/* Profile header */}
              <div style={{
                padding: "20px 20px 16px",
                background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.08))",
                borderBottom: "1px solid rgba(255,255,255,0.06)"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: "50%",
                    background: "linear-gradient(135deg, #6366f1, #a855f7)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, fontWeight: 900, color: "white",
                    boxShadow: "0 0 20px rgba(99,102,241,0.4)", flexShrink: 0
                  }}>
                    {initials}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontSize: 15, fontWeight: 800, color: "white",
                      whiteSpace: "nowrap", overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}>
                      {displayName}
                    </div>
                    <div style={{
                      fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2,
                      whiteSpace: "nowrap", overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}>
                      {user?.email}
                    </div>
                  </div>
                </div>
              </div>

              {/* Info rows */}
              <div style={{ padding: "12px 16px" }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "8px 10px", borderRadius: 10,
                  background: "rgba(255,255,255,0.03)",
                  marginBottom: 6
                }}>
                  <User size={14} color="rgba(255,255,255,0.3)" />
                  <span style={{
                    fontSize: 13, color: "rgba(255,255,255,0.6)",
                    whiteSpace: "nowrap", overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {user?.full_name || "No name set"}
                  </span>
                </div>
                <div style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "8px 10px", borderRadius: 10,
                  background: "rgba(255,255,255,0.03)"
                }}>
                  <Mail size={14} color="rgba(255,255,255,0.3)" />
                  <span style={{
                    fontSize: 13, color: "rgba(255,255,255,0.6)",
                    whiteSpace: "nowrap", overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {user?.email}
                  </span>
                </div>
              </div>

              {/* Sign out */}
              <div style={{
                padding: "0 16px 16px"
              }}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSignOut}
                  style={{
                    width: "100%",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", gap: 8,
                    background: "rgba(239,68,68,0.1)",
                    border: "1px solid rgba(239,68,68,0.25)",
                    borderRadius: 10, padding: "10px 0",
                    color: "#fca5a5", fontSize: 14,
                    fontWeight: 700, cursor: "pointer",
                    fontFamily: "inherit"
                  }}
                >
                  <LogOut size={15} /> Sign Out
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
