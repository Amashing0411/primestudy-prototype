"use client";

import { useState, useEffect } from "react";
import { useTheme } from "../providers";
import { useHeartStore } from "../../store/useHeartStore";
import { Heart, UploadCloud, Play, Zap, FileText, LayoutDashboard, User, Settings, LogOut, Crown, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { theme, toggleTheme } = useTheme();

  const { hearts, restoreHeartAd } = useHeartStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 p-4 md:p-8 font-sans relative overflow-hidden">
      
      {/* Soft Background Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-300/30 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Light Navigation */}
      <nav className="max-w-6xl mx-auto bg-white/80 backdrop-blur-xl border border-white p-4 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex justify-between items-center mb-8 sticky top-4 z-50">
        <div className="flex items-center gap-3 px-2">
          <div className="bg-gradient-to-tr from-blue-500 to-purple-500 p-2 rounded-xl text-white shadow-sm">
            <LayoutDashboard size={20} />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-800">PrimeStudy</h1>
        </div>
        
        <div className="flex items-center gap-4 relative">
          {hearts === 0 && (
            <motion.button 
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              onClick={restoreHeartAd} 
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg hover:scale-105 transition flex items-center gap-2"
            >
              <Zap size={16} fill="currentColor"/> Watch Ad (+1)
            </motion.button>
          )}
          
          {/* Hearts Display */}
          <div className={`flex items-center gap-2 font-bold px-4 py-2 rounded-full border transition-all ${hearts > 0 ? 'bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 border-red-200 dark:border-red-500/20' : 'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-gray-500 border-slate-200 dark:border-white/10'}`}>
            <Heart fill="currentColor" size={20} />
            <span>{hearts} / 10</span>
          </div>

          {/* Theme Toggle Button (NEW) */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-yellow-400 hover:bg-slate-200 dark:hover:bg-white/20 transition-colors"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Light Dropdown Menu */}
          <div className="relative">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-2 border-white shadow-md cursor-pointer hover:scale-105 transition"
            />
            
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-3 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden py-2 z-50"
              >
                <div className="px-4 py-3 border-b border-slate-100 mb-2">
                  <p className="text-sm font-bold text-slate-800">Juan Dela Cruz</p>
                  <p className="text-xs text-blue-600 font-bold">Level 5 Scholar</p>
                </div>
                
                <Link href="/profile" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 transition"><User size={16}/> Profile</Link>
                <Link href="/upgrade" className="flex items-center gap-3 px-4 py-2 text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 hover:bg-slate-50 transition"><Crown size={16} className="text-purple-600"/> Upgrade Plan</Link>
                <Link href="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 transition"><Settings size={16}/> Settings</Link>
                
                <div className="border-t border-slate-100 mt-2 pt-2">
                  <Link href="/login" className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"><LogOut size={16}/> Log Out</Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        
        {/* Storage Widget */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
          className="md:col-span-2 bg-white/80 backdrop-blur-md rounded-[2rem] p-8 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-all"
        >
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-3 mb-1 text-slate-800">
                  <UploadCloud className="text-blue-500" /> Cloud Ecosystem
                </h2>
                <p className="text-slate-500 text-sm font-medium">Manage your modules and PDFs.</p>
              </div>
              <span className="bg-blue-50 text-blue-600 border border-blue-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Free Tier</span>
            </div>

            <div className="mb-8">
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-slate-600">Storage Usage</span>
                <span className="text-blue-600">50 MB / 2 GB</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "2.5%" }} transition={{ duration: 1, delay: 0.5 }}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full shadow-sm"
                />
              </div>
            </div>

            <button className="w-full bg-slate-50 border-2 border-dashed border-slate-200 p-8 rounded-2xl text-slate-500 font-medium hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 transition flex flex-col items-center gap-2">
              <UploadCloud size={32} />
              Drop files here or click to upload
            </button>
          </div>
        </motion.div>

        {/* Quick Stats Widget - Kept slightly dark/colorful for contrast */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden"
        >
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Zap className="text-yellow-400"/> Your Progress</h2>
          <div className="space-y-6">
            <div>
              <p className="text-purple-200 text-sm mb-1 font-medium">Current EXP</p>
              <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">1,250</p>
            </div>
            <div className="w-full bg-black/30 rounded-full h-2">
              <div className="bg-yellow-400 w-3/4 h-full rounded-full shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
            </div>
            <p className="text-sm text-purple-200 font-medium">Level 5 Scholar • 250 to next level</p>
          </div>
        </motion.div>

        {/* Gamified Quizzes Box */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
          className="md:col-span-3 bg-white/80 backdrop-blur-md rounded-[2rem] p-8 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-slate-800">
            <Play className="text-green-500" fill="currentColor"/> Active Gamified Quizzes
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="group border border-slate-100 p-5 rounded-2xl flex justify-between items-center hover:border-green-300 hover:shadow-md transition bg-white cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 group-hover:text-green-600 transition">Technopreneurship Midterms</h3>
                  <p className="text-sm text-slate-500 font-bold">3 Questions • +50 EXP</p>
                </div>
              </div>
              <Link href="/quiz">
                <button className="bg-slate-900 text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-green-500 hover:scale-105 transition-all shadow-md">
                  Play Now
                </button>
              </Link>
            </div>

            <div className="border border-slate-100 p-5 rounded-2xl flex justify-between items-center bg-slate-50 opacity-70">
              <div className="flex items-center gap-4">
                <div className="bg-slate-200 p-3 rounded-xl text-slate-500">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-600">Computer Architecture Finals</h3>
                  <p className="text-sm text-slate-400 font-bold">Unlocks at Level 10</p>
                </div>
              </div>
              <button disabled className="bg-slate-200 text-slate-500 px-5 py-2.5 rounded-full font-bold text-sm cursor-not-allowed">
                Locked
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}