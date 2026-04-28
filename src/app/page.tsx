
"use client";
import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Dashboard from "./Dashboard/Dashboard";
import { Sun, Moon } from "lucide-react";

export default function Home() {
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(false);

  // ✅ FIX: Apply dark mode to full app (IMPORTANT)
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white text-black dark:bg-slate-900 dark:text-white transition-all duration-300">

      <div className="flex h-screen overflow-hidden">

        {/* Sidebar */}
        <Sidebar
          collapsed={sideBarCollapsed}
          onToggle={() => setSideBarCollapsed(!sideBarCollapsed)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

        {/* Main Area */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {/* Header + Dark Mode Button */}
          <div className="flex items-center justify-between p-2">

            <Header
              onToggleSidebar={() => setSideBarCollapsed(!sideBarCollapsed)
              }
            />

            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 mr-4 rounded-lg bg-slate-200 dark:bg-slate-800 transition-all"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

          </div>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-6 space-y-6">

              {currentPage === "Dashboard" && (
                <Dashboard
                  sideBarCollapsed={sideBarCollapsed}
                  onToggleSidebar={() =>
                    setSideBarCollapsed(!sideBarCollapsed)
                  }
                />
              )}

            </div>
          </main>

        </div>
      </div>

    </div>
  );
}