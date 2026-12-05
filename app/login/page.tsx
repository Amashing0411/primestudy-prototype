"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => { router.push("/dashboard"); }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col justify-center items-center p-4 relative overflow-hidden">
      
      {/* Background Graphics */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-300/40 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-300/40 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="z-10 w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-tr from-blue-500 to-purple-500 p-3 rounded-2xl text-white mb-4 shadow-lg">
            <BookOpen size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">PrimeStudy</h1>
        </div>

        {/* White Glass Auth Card */}
        <div className="bg-white/80 backdrop-blur-2xl border border-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {isLogin ? "Welcome back, Scholar" : "Initialize Account"}
          </h2>
          <p className="text-slate-500 mb-8 text-sm font-medium">
            {isLogin ? "Access your personalized learning ecosystem." : "Join the next generation of top achievers."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                <input 
                  type="text" required placeholder="Full Name"
                  className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition font-medium"
                />
              </motion.div>
            )}

            <input 
              type="email" required placeholder="student@example.com"
              className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition font-medium"
            />

            <input 
              type="password" required placeholder="Password"
              className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition font-medium"
            />

            <button 
              type="submit" disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 rounded-xl shadow-[0_8px_20px_rgba(99,102,241,0.3)] hover:scale-[1.02] transition-transform flex justify-center items-center"
            >
              {isLoading ? <Loader2 className="animate-spin" size={24} /> : (isLogin ? "Access Dashboard" : "Create Account")}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-500 font-medium">
            {isLogin ? "New to PrimeStudy? " : "Already initialized? "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-blue-600 font-bold hover:text-blue-800 transition">
              {isLogin ? "Sign up here" : "Login here"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}