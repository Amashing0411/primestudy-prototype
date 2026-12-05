"use client";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Crown, Zap, Database } from "lucide-react";
import Link from "next/link";

export default function UpgradePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0a0f1c] text-slate-900 dark:text-white p-8 font-sans transition-colors duration-500">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition mb-8 font-medium">
        <ArrowLeft size={20} /> Return to Dashboard
      </Link>

      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-slate-900 dark:text-white">Level Up Your Learning</h1>
        <p className="text-slate-600 dark:text-gray-400 text-lg">Choose the Prime subscription that fits your academic workload. Affordable. Powerful. Uninterrupted.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* PrimeLives */}
        <motion.div whileHover={{ y: -10 }} className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl backdrop-blur-sm shadow-sm dark:shadow-none transition-colors">
          <div className="bg-red-50 dark:bg-red-500/20 p-4 rounded-2xl w-fit mb-6 text-red-500 dark:text-red-400"><Zap size={28}/></div>
          <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">PrimeLives</h2>
          <div className="text-4xl font-extrabold mb-6 text-slate-900 dark:text-white">₱39<span className="text-sm text-slate-500 dark:text-gray-400 font-medium"> / month</span></div>
          <ul className="space-y-4 mb-8 text-slate-600 dark:text-gray-300">
            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-500 dark:text-green-400" size={20}/> Unlimited Hearts</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-500 dark:text-green-400" size={20}/> No Heart-Restore Ads</li>
            <li className="flex items-center gap-3 opacity-50"><Database size={20}/> Standard 2GB Storage</li>
          </ul>
          <button className="w-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-800 dark:text-white font-bold py-3 rounded-xl transition">Select Plan</button>
        </motion.div>

        {/* PrimeMax (Highlighted) */}
        <motion.div whileHover={{ y: -10 }} className="relative bg-gradient-to-b from-blue-50 to-purple-50 dark:from-blue-900/50 dark:to-purple-900/50 border border-purple-200 dark:border-purple-500/50 p-8 rounded-3xl backdrop-blur-sm shadow-[0_10px_40px_rgba(168,85,247,0.15)] dark:shadow-[0_0_40px_rgba(168,85,247,0.2)] scale-105 transition-colors">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-4 py-1 rounded-b-xl uppercase tracking-widest shadow-sm">Most Popular</div>
          <div className="bg-gradient-to-tr from-blue-500 to-purple-500 p-4 rounded-2xl w-fit mb-6 text-white"><Crown size={28}/></div>
          <h2 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">PrimeMax</h2>
          <div className="text-4xl font-extrabold mb-6 text-slate-900 dark:text-white">₱69<span className="text-sm text-purple-600 dark:text-purple-300 font-medium"> / month</span></div>
          <ul className="space-y-4 mb-8 text-slate-700 dark:text-white">
            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-500 dark:text-green-400" size={20}/> Unlimited Hearts</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-500 dark:text-green-400" size={20}/> Ad-Free Experience</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-500 dark:text-green-400" size={20}/> 100GB Cloud Storage</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-500 dark:text-green-400" size={20}/> Priority Support</li>
          </ul>
          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-purple-600 text-white font-bold py-3 rounded-xl shadow-lg transition">Upgrade to Max</button>
        </motion.div>

        {/* PrimeStorage */}
        <motion.div whileHover={{ y: -10 }} className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl backdrop-blur-sm shadow-sm dark:shadow-none transition-colors">
          <div className="bg-blue-50 dark:bg-blue-500/20 p-4 rounded-2xl w-fit mb-6 text-blue-500 dark:text-blue-400"><Database size={28}/></div>
          <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">PrimeStorage</h2>
          <div className="text-4xl font-extrabold mb-6 text-slate-900 dark:text-white">₱39<span className="text-sm text-slate-500 dark:text-gray-400 font-medium"> / month</span></div>
          <ul className="space-y-4 mb-8 text-slate-600 dark:text-gray-300">
            <li className="flex items-center gap-3 opacity-50"><Zap size={20}/> 10 Hearts / Day</li>
            <li className="flex items-center gap-3 opacity-50"><Zap size={20}/> Ad-Supported Hearts</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="text-green-500 dark:text-green-400" size={20}/> 100GB Cloud Storage</li>
          </ul>
          <button className="w-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-800 dark:text-white font-bold py-3 rounded-xl transition">Select Plan</button>
        </motion.div>

      </div>
    </div>
  );
}