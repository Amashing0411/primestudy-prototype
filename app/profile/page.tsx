"use client";
import Link from "next/link";
import { ArrowLeft, User, Mail, Shield, BookOpen } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0a0f1c] text-slate-900 dark:text-white p-8 font-sans transition-colors duration-500">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition mb-8 font-bold">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        
        <h1 className="text-3xl font-extrabold mb-6 text-slate-900 dark:text-white">Student Profile</h1>
        
        <div className="bg-white dark:bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none transition-colors">
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100 dark:border-white/10">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-4 border-white dark:border-black shadow-lg"></div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Juan Dela Cruz</h2>
              <p className="text-slate-500 dark:text-gray-400">Pamantasan ng Lungsod ng San Pablo</p>
              <span className="inline-block mt-2 bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 border border-blue-100 dark:border-blue-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Level 5 Scholar</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-slate-600 dark:text-gray-300"><Mail className="text-slate-400 dark:text-gray-500" /> student@plsp.edu.ph</div>
            <div className="flex items-center gap-4 text-slate-600 dark:text-gray-300"><BookOpen className="text-slate-400 dark:text-gray-500" /> Computer Engineering</div>
            <div className="flex items-center gap-4 text-slate-600 dark:text-gray-300"><Shield className="text-slate-400 dark:text-gray-500" /> Free Tier (2GB Storage)</div>
          </div>

          <button className="mt-8 bg-slate-900 dark:bg-white/10 text-white border border-transparent dark:border-white/20 px-6 py-3 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-white/20 transition">Edit Profile</button>
        </div>
      </div>
    </div>
  );
}