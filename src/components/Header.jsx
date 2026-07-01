

"use client";

import React from "react";
import { FiMenu } from "react-icons/fi";
import { IoMdSearch } from "react-icons/io";
import { CiFilter } from "react-icons/ci";
import {
  Bell,
  ChevronDown,
  Moon,
  Plus,
  Settings,
  Sun,
} from "lucide-react";

import Image from "next/image";
import jutt from "../app/jutt.jpg";

const Header = ({
  onToggleTheme,
  darkMode,
  onToggleSidebar,
}) => {
  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-6 py-4">

      <div className="flex items-center justify-between gap-4">

        {/* Left */}
        <div className="flex items-center gap-4">

          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <FiMenu className="w-5 h-5" />
          </button>

          <div className="hidden md:block">
            <h1 className="text-2xl font-black text-slate-800 dark:text-white">
              Dashboard
            </h1>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Welcome back, Adeel! Here's what's happening today.
            </p>
          </div>

        </div>

        {/* Search */}
        <div className="hidden md:block flex-1 max-w-lg">

          <div className="relative">

            <IoMdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />

            <input
              type="text"
              placeholder="Search anything..."
              className="w-full py-2.5 pl-10 pr-12 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition">
              <CiFilter className="w-5 h-5" />
            </button>

          </div>

        </div>

        {/* Right */}
        <div className="flex items-center gap-3">

          <button className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition">
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">
              New
            </span>
          </button>

          {/* Dark Mode */}
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700 dark:text-slate-300" />
            )}
          </button>

          {/* Notification */}
          <button className="relative p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition">

            <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />

            <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-red-500 text-white text-xs">
              3
            </span>

          </button>

          {/* Settings */}
          <button className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            <Settings className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>

          {/* Profile */}
          <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-700">

            <Image
              src={jutt}
              alt="Profile"
              width={36}
              height={36}
              className="rounded-full ring-2 ring-blue-500 object-cover"
            />

            <div className="hidden md:block">
              <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                Adeel Ghugh
              </h4>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Administrator
              </p>
            </div>

            <ChevronDown className="w-4 h-4 text-slate-400" />

          </div>

        </div>

      </div>

    </header>
  );
};

export default Header;
     