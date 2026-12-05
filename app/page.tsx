"use client";

import Link from "next/link";
import { Sparkles, GraduationCap } from "lucide-react";
import Hero from "@/components/ui/animated-shader-hero";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="w-full min-h-screen bg-[#0a0f1c] relative">
      
      {/* Sleek Floating Navbar for Brand Identity */}
      <nav className="absolute top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex items-center justify-between animate-fade-in-down">
        <div className="flex items-center gap-3">
          {/* Brand Logo Icon */}
          <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.3)]">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          {/* Brand Name */}
          <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent tracking-tight">
            PrimeStudy
          </span>
        </div>
        
        <button 
          onClick={() => router.push("/login")}
          className="px-5 py-2.5 text-sm font-semibold text-white/90 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full transition-all backdrop-blur-md"
        >
          Sign In
        </button>
      </nav>

      {/* Main Hero Section */}
      <Hero
        trustBadge={{
          text: "Welcome to the future of studying",
          icons: [<Sparkles key="sparkles" className="w-4 h-4 text-blue-300" />]
        }}
        headline={{
          line1: "PrimeStudy: Where study can be a", // Added Project Name
          line2: "prime experience."                 // Tagline highlight (Gradient)
        }}
        subtitle="A gamified digital ecosystem. Turn heavy modules into interactive quizzes, manage your cloud storage, and never lose focus. Built for modern students everywhere."
        buttons={{
          primary: {
            text: "Start Learning for Free",
            onClick: () => router.push("/login")
          },
          secondary: {
            text: "Explore Features",
            onClick: () => {
              // Add scroll to features logic here if needed
              console.log("Explore features");
            }
          }
        }}
      />
    </div>
  );
}