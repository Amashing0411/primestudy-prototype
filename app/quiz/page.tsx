"use client";

import { useState } from "react";
import { useHeartStore } from "../../store/useHeartStore";
import { sfx } from "../../utils/sounds"; // <-- IMPORTING OUR SOUND ENGINE
import { Heart, X, Zap, Flame, Trophy, CheckCircle } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const QUESTIONS = [
  {
    question: "What is the primary objective of the 'Study-to-Earn' gamified progression in PrimeStudy?",
    answers: ["To force users into paying for microtransactions", "To maintain financial inclusivity while motivating students to study", "To limit cloud storage"],
    correctIndex: 1
  },
  {
    question: "Which of the following is a direct competitor to PrimeStudy according to the business plan?",
    answers: ["Quizlet", "Google Drive", "Netflix"],
    correctIndex: 0
  },
  {
    question: "What is the monthly price of the PrimeMax subscription?",
    answers: ["₱39", "₱149", "₱69"],
    correctIndex: 2
  }
];

export default function QuizPage() {
  const { hearts, decrementHeart, restoreHeartAd } = useHeartStore();
  const [streak, setStreak] = useState(0);
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [score, setScore] = useState(0);
  
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleAnswer = (selectedIndex: number) => {
    if (hearts === 0 || status !== "idle") return; 

    const isCorrect = selectedIndex === QUESTIONS[currentQIndex].correctIndex;

    if (isCorrect) {
      sfx.playCorrect(); // <-- PLAY HAPPY SOUND
      setStatus("correct");
      setStreak(s => s + 1);
      setScore(s => s + 50 + (streak * 10)); 
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#4ade80', '#3b82f6'] });
      
      setTimeout(() => {
        setStatus("idle");
        if (currentQIndex + 1 < QUESTIONS.length) {
          setCurrentQIndex(currentQIndex + 1);
        } else {
          setQuizFinished(true);
          sfx.playFinish(); // <-- PLAY TRIUMPHANT MUSIC WHEN FINISHED
        }
      }, 1500);

    } else {
      sfx.playWrong(); // <-- PLAY BUZZER SOUND
      setStatus("wrong");
      setStreak(0);
      decrementHeart();
      
      setTimeout(() => setStatus("idle"), 1000);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${status === 'correct' ? 'bg-green-500' : status === 'wrong' ? 'bg-red-500' : 'bg-[#0f172a]'}`}>
      
      <header className="p-6 flex justify-between items-center text-white relative z-10">
        <Link href="/dashboard" className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md transition">
          <X size={24} />
        </Link>

        <motion.div 
          animate={status === 'correct' ? { scale: [1, 1.2, 1] } : {}}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold text-lg border-2 ${streak > 2 ? 'bg-orange-500/20 border-orange-500 text-orange-400' : 'bg-white/10 border-white/20'}`}
        >
          <Flame fill="currentColor" className={streak > 2 ? 'animate-pulse' : ''} /> {streak} Streak
        </motion.div>

        <motion.div 
          animate={status === 'wrong' ? { x: [-10, 10, -10, 10, 0], scale: [1, 0.9, 1] } : {}}
          className="flex items-center gap-2 text-red-500 font-extrabold bg-white px-5 py-2 rounded-full shadow-[0_0_20px_rgba(239,68,68,0.4)]"
        >
          <Heart fill="currentColor" size={24} />
          <span className="text-xl">{hearts}</span>
        </motion.div>
      </header>

      <div className="flex-1 flex flex-col justify-center items-center p-4 z-10">
        <AnimatePresence mode="wait">
          
          {hearts === 0 ? (
             <motion.div key="out-of-hearts" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-900 p-10 rounded-3xl border border-slate-700 text-center max-w-md w-full shadow-2xl">
              <div className="bg-red-500/20 p-6 rounded-full w-fit mx-auto mb-6 text-red-500">
                <Heart fill="currentColor" size={48} className="animate-pulse" />
              </div>
              <h2 className="text-3xl font-extrabold text-white mb-4">Out of Hearts!</h2>
              <p className="text-slate-400 mb-8 text-lg">Watch an ad to get back to the grind, or upgrade to PrimeLives.</p>
              <button onClick={restoreHeartAd} className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-extrabold py-4 rounded-xl shadow-[0_0_30px_rgba(234,179,8,0.3)] hover:scale-105 transition flex justify-center items-center gap-3 text-lg mb-4">
                <Zap fill="currentColor"/> Loading sponsored ad...
              </button>
              <Link href="/upgrade" className="text-blue-400 font-bold hover:underline">Or get Unlimited Hearts</Link>
            </motion.div>

          ) : quizFinished ? (
            
            <motion.div key="finished" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-10 rounded-[2.5rem] text-center max-w-md w-full shadow-2xl">
              <div className="bg-green-100 p-6 rounded-full w-fit mx-auto mb-6 text-green-500">
                <CheckCircle size={48} />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Quiz Complete!</h2>
              <p className="text-slate-500 mb-6">You earned <span className="text-blue-600 font-bold">{score} EXP</span></p>
              <Link href="/dashboard">
                <button className="w-full bg-slate-900 text-white font-extrabold py-4 rounded-xl hover:scale-105 transition">Return to Dashboard</button>
              </Link>
            </motion.div>

          ) : (
            
            <motion.div key="question" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="w-full max-w-2xl">
              <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl mb-6 border-b-8 border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-400 font-bold tracking-widest uppercase text-sm">Question {currentQIndex + 1} of {QUESTIONS.length}</span>
                  <span className="text-blue-500 font-bold flex items-center gap-1"><Trophy size={18}/> {score} EXP</span>
                </div>
                <h2 className="text-3xl font-extrabold text-slate-800 leading-tight">
                  {QUESTIONS[currentQIndex].question}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {QUESTIONS[currentQIndex].answers.map((answer, index) => (
                  <button 
                    key={index}
                    onClick={() => handleAnswer(index)} 
                    className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/20 p-6 rounded-2xl font-bold text-lg text-left transition hover:scale-[1.02] hover:border-white/50 backdrop-blur-sm"
                  >
                    {answer}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}