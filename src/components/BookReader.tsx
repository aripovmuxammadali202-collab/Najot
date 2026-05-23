import React, { useState } from 'react';
import { BookOpen, ArrowLeft, ArrowRight, Sparkles, XCircle, Award } from 'lucide-react';

interface BookReaderProps {
  title: string;
  pages: string[];
  onClose: () => void;
  onEarnCoins: (amount: number) => void;
}

export const BookReader: React.FC<BookReaderProps> = ({ title, pages, onClose, onEarnCoins }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [readPages, setReadPages] = useState<number[]>([0]);
  const [earnedToday, setEarnedToday] = useState(0);

  const handleNextPage = () => {
    if (currentPage < pages.length - 1) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);

      // Award coins if page is read for the first time
      if (!readPages.includes(nextPage)) {
        setReadPages((prev) => [...prev, nextPage]);
        onEarnCoins(5000); // 5000 UZS award
        setEarnedToday((prev) => prev + 5000);
      }
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 flex flex-col justify-between p-6 z-50 animate-fade-in font-sans" id="epub-reader-modal">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4 max-w-4xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center font-bold text-black">
            📖
          </div>
          <div>
            <h1 className="text-sm font-bold text-white line-clamp-1">{title}</h1>
            <p className="text-[10px] text-zinc-500 font-mono">1-11 Sinf & IT Zamonaviy O'quv darsligi</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-all cursor-pointer"
        >
          <XCircle size={18} />
        </button>
      </div>

      {/* Main Ebook Sheet */}
      <div className="flex-1 max-w-2xl w-full mx-auto my-6 bg-zinc-950 border border-zinc-850/80 rounded-2xl p-6 sm:p-10 flex flex-col justify-between shadow-[0_0_50px_rgba(249,115,22,0.05)] relative">
        
        {/* Floating Coin Earning alerts */}
        {earnedToday > 0 && (
          <div className="absolute top-4 right-4 bg-emerald-950/80 border border-emerald-900/50 text-emerald-400 text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md animate-bounce">
            <Award size={12} className="text-emerald-400" /> Mutolaa Mukofoti: +{earnedToday.toLocaleString('uz-UZ')} UZS!
          </div>
        )}

        {/* Ebook Text display */}
        <div className="flex-grow flex items-center justify-center py-6">
          <div className="prose prose-invert text-zinc-350 text-sm sm:text-base leading-relaxed tracking-wide select-none">
            <p className="indent-8 text-white font-medium mb-4 font-sans border-l-2 border-orange-500 pl-4 py-1 italic">
              Najot Ta'lim ta'limiy offline mutolaa tizimi:
            </p>
            {pages[currentPage] || "Ushbu darslik sahifasida hech qanday ma'lumot topilmadi!"}
          </div>
        </div>

        {/* Action Pages Info */}
        <div className="text-center text-xs text-zinc-500 font-mono border-t border-zinc-900 pt-4 flex justify-between items-center">
          <span>Mutolaa hisobi: +5,000 UZS har bir sahifaga</span>
          <span>Sahifa {currentPage + 1} / {pages.length}</span>
        </div>
      </div>

      {/* Navigation Footer Controllers */}
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between border-t border-zinc-900 pt-4 pb-2">
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 0}
          className={`px-4 py-2 border rounded-xl text-xs font-bold font-sans flex items-center gap-1 cursor-pointer transition-all ${
            currentPage === 0
              ? 'border-zinc-900 text-zinc-700 bg-zinc-950/50 cursor-not-allowed'
              : 'border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-white'
          }`}
        >
          <ArrowLeft size={14} /> Oldingi sahifa
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400 bg-zinc-900/40 border border-zinc-900 px-3 py-1.5 rounded-full">
          <Sparkles size={12} className="text-orange-500 animate-spin" />
          <span>Yangi sahifa ochganda balancesingizga sarmoya tushadi!</span>
        </div>

        <button
          onClick={handleNextPage}
          disabled={currentPage === pages.length - 1}
          className={`px-4 py-2 border rounded-xl text-xs font-bold font-sans flex items-center gap-1 cursor-pointer transition-all ${
            currentPage === pages.length - 1
              ? 'border-zinc-900 text-zinc-700 bg-zinc-950/50 cursor-not-allowed'
              : 'border-zinc-800 bg-gradient-to-r from-orange-600 to-amber-500 text-black shadow-md'
          }`}
          id="btn-next-page-reader"
        >
          Keyingi sahifa <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
