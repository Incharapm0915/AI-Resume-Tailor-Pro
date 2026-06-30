"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../components/Sidebar";
import ChatbotPopup from "../components/ChatbotPopup";
import { isLoggedIn } from "../lib/auth";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
    }
  }, [router]);

  if (typeof window !== "undefined" && !isLoggedIn()) return null;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{
        marginLeft: 240,
        flex: 1,
        minHeight: "100vh",
        transition: "margin-left 0.3s ease",
        background: "#0a0a0f"
      }}>
        {children}
      </main>
      <ChatbotPopup />
    </div>
  );
}