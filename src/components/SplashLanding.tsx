import React from 'react';
import { BookOpen, Headphones, ShieldAlert, Award, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface SplashLandingProps {
  onStart: () => void;
}

export const SplashLanding: React.FC<SplashLandingProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between p-6 relative overflow-hidden" id="splash-landing-screen">
      {/* Background Decorative Neon Gradients */}
      <div className="absolute top-[-20%] left-[-25%] w-[80%] h-[80%] bg-orange-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-25%] w-[80%] h-[80%] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Top Banner Indicator */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between py-4 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(249,115,22,0.4)]">
            N
          </div>
          <span className="font-sans font-bold tracking-tight text-lg text-white">
            Najot Taʼlim <span className="text-orange-500">Kutubxona</span>
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-xs text-zinc-400 font-mono">
          <span>SAYT ASOSCHISI: ORIPOV MUHAMMADALI</span>
          <span className="h-4 w-[1px] bg-zinc-800"></span>
          <span>NAJOT TA'LIM: TEMURBEK ATHAMOV</span>
        </div>
      </div>

      {/* Center Hero Card */}
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center my-auto py-12 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3, py-1.5 rounded-full bg-zinc-900 border border-orange-500/30 text-orange-400 text-xs font-medium tracking-wide mb-6 shadow-[0_0_15px_rgba(249,115,22,0.1)] px-4"
        >
          <Award size={14} className="animate-pulse" />
          Offline-Kutubxona & Virtual Hamyon Tizimi v2.6.5
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight font-sans leading-tight"
        >
          MAKTAB VA <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600">IT KITOBLARI</span> BIR SAVDODA!
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-zinc-400 text-sm sm:text-base max-w-2xl leading-relaxed font-sans"
        >
          1-11 sinf umumta'lim darsliklari hamda Najot Ta'limning nufuzli IT yoʻnalishi kitoblarini oʻqing, audio kitoblar tinglang va eng qiziqarlisi — har bir sahifa uchun virtual tangalarga ega boʻling!
        </motion.p>

        {/* Feature grid */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 w-full max-w-4xl text-left"
        >
          <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800 hover:border-orange-500/30 transition-all">
            <BookOpen className="text-orange-500 mb-2" size={24} />
            <h3 className="font-semibold text-sm">1-11 Sinf Sahifalari</h3>
            <p className="text-xs text-zinc-500 mt-1">Har bir sinf darsliklari maxsus bo'lim bilan ajratilgan.</p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800 hover:border-orange-500/30 transition-all">
            <Headphones className="text-orange-500 mb-2" size={24} />
            <h3 className="font-semibold text-sm">Audio Darsliklar</h3>
            <p className="text-xs text-zinc-500 mt-1">Koʻzlaringiz tolamasdan, pleyer orqali tinglash imkoni.</p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800 hover:border-orange-500/30 transition-all">
            <Star className="text-orange-500 mb-2" size={24} />
            <h3 className="font-semibold text-sm">O'qi va Daromad qil</h3>
            <p className="text-xs text-zinc-500 mt-1">Kitob mutolaa qiling va virtual tangalar balansini oling.</p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800 hover:border-orange-500/30 transition-all">
            <ShieldAlert className="text-orange-500 mb-2" size={24} />
            <h3 className="font-semibold text-sm">100% Offline</h3>
            <p className="text-xs text-zinc-500 mt-1">Platforma internetsiz ham ishlaydi, ma'lumotlar saqlanadi.</p>
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12"
        >
          <button
            onClick={onStart}
            id="btn-boshlash-splash"
            className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-black border border-transparent rounded-2xl bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-600 hover:to-amber-500 transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:shadow-[0_0_45px_rgba(249,115,22,0.6)] font-sans text-lg active:scale-95 cursor-pointer"
          >
            Boshlash
          </button>
          <p className="text-xs text-zinc-500 mt-3 font-mono">
            Boshlash tugmasini bosib toʻgʻridan-toʻgʻri profil sozlamalariga kiring!
          </p>
        </motion.div>
      </div>

      {/* Footer credits requested by user */}
      <div className="max-w-7xl mx-auto w-full border-t border-zinc-900 pt-6 pb-2 text-zinc-500 text-xs sm:text-sm text-center flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span>© 2026 Najot Taʼlim Audio & E-Kutubxona Tizimi. Barcha huquqlar saqlangan.</span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-semibold tracking-wide">
          <span className="text-orange-500">
            SAYT ASOSCHISI: <span className="text-white hover:text-orange-400">ORIPOV MUHAMMADALI</span>
          </span>
          <span className="text-amber-500">
            NAJOT TA'LIM ASOSCHISI: <span className="text-white hover:text-amber-400">TEMURBEK ADHAMOV</span>
          </span>
        </div>
      </div>
    </div>
  );
};
