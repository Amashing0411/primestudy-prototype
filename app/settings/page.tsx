"use client";
import Link from "next/link";
import { ArrowLeft, Bell, Lock, Moon, CreditCard, ChevronRight } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0a0f1c] text-slate-900 dark:text-white p-8 font-sans transition-colors duration-500">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition mb-8 font-bold">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        
        <h1 className="text-3xl font-extrabold mb-6 text-slate-900 dark:text-white">Account Settings</h1>
        
        <div className="bg-white dark:bg-white/5 backdrop-blur-xl rounded-3xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-sm dark:shadow-none transition-colors">
          <div className="p-6 border-b border-slate-100 dark:border-white/10 flex justify-between items-center cursor-pointer hover:bg-slate-50 dark:hover:bg-white/10 transition">
            <div className="flex items-center gap-4"><Bell className="text-blue-500 dark:text-blue-400" /> <span className="font-bold text-slate-700 dark:text-white">Notifications</span></div>
            <ChevronRight className="text-gray-400 dark:text-gray-500" />
          </div>
          <div className="p-6 border-b border-slate-100 dark:border-white/10 flex justify-between items-center cursor-pointer hover:bg-slate-50 dark:hover:bg-white/10 transition">
            <div className="flex items-center gap-4"><Lock className="text-green-500 dark:text-green-400" /> <span className="font-bold text-slate-700 dark:text-white">Privacy & Security</span></div>
            <ChevronRight className="text-gray-400 dark:text-gray-500" />
          </div>
          <Link href="/upgrade">
            <div className="p-6 border-b border-slate-100 dark:border-white/10 flex justify-between items-center cursor-pointer hover:bg-slate-50 dark:hover:bg-white/10 transition">
              <div className="flex items-center gap-4"><CreditCard className="text-purple-500 dark:text-purple-400" /> <span className="font-bold text-slate-700 dark:text-white">Billing & Subscriptions</span></div>
              <ChevronRight className="text-gray-400 dark:text-gray-500" />
            </div>
          </Link>
          <div className="p-6 flex justify-between items-center cursor-not-allowed opacity-50">
            <div className="flex items-center gap-4"><Moon className="text-slate-400" /> <span className="font-bold text-slate-700 dark:text-white">Theme (Use Dashboard Toggle)</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}