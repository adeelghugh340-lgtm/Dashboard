

"use client";

import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Dashboard from "./Dashboard/Dashboard";

export default function Home() {
 
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false);

  
  const [currentPage, setCurrentPage] = useState("Dashboard");

 
  const [darkMode, setDarkMode] = useState(false);

  
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Save theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-all duration-300">
      <div className="flex h-screen overflow-hidden">

        <Sidebar
          collapsed={sideBarCollapsed}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

        <div className="flex-1 flex flex-col overflow-hidden">

         
     <Header
  darkMode={darkMode}
  onToggleTheme={() => setDarkMode(!darkMode)}
  onToggleSidebar={() => setSideBarCollapsed(!sideBarCollapsed)}
/>

          <main className="flex-1 overflow-y-auto p-6">

            {currentPage === "Dashboard" && (
              <Dashboard
                sideBarCollapsed={sideBarCollapsed}
                onToggleSidebar={() =>
                  setSideBarCollapsed(!sideBarCollapsed)
                }
              />
            )}

          </main>

        </div>

      </div>
    </div>
  );
}