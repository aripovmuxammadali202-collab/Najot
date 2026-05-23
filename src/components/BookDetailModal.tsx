import React, { useState } from 'react';
import { X, Star, BookOpen, Headphones, ShieldCheck, ShoppingCart, MessageSquare, Send } from 'lucide-react';
import { Book, Comment, UserProfile } from '../types';

interface BookDetailModalProps {
  book: Book;
  comments: Comment[];
  profile: UserProfile;
  onClose: () => void;
  onBuyBook: (bookId: string, price: number) => void;
  onAddComment: (bookId: string, rating: number, text: string) => void;
  onStartReading: (book: Book) => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  comments,
  profile,
  onClose,
  onBuyBook,
  onAddComment,
  onStartReading,
}) => {
  const isOwned = profile.ownedBooks.includes(book.id);
  const filteredComments = comments.filter((c) => c.bookId === book.id);

  // New comment fields
  const [commentText, setCommentText] = useState('');
  const [commentRating, setCommentRating] = useState(5);
  const [purchaseError, setPurchaseError] = useState('');

  const handlePurchase = () => {
    if (profile.balance < book.price) {
      setPurchaseError(`Sizda yetarli virtual mablagʻ yoʻq! Soting olish uchun ${book.price.toLocaleString('uz-UZ')} UZS zarur. Iltimos, profilingiz boʻlimidan balansingizni toʻldiring.`);
      setTimeout(() => setPurchaseError(''), 7000);
      return;
    }
    onBuyBook(book.id, book.price);
  };

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(book.id, commentRating, commentText);
    setCommentText('');
    setCommentRating(5);
  };

  return (
    <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-45 overflow-y-auto backdrop-blur-sm" id={`book-detail-modal-${book.id}`}>
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-2xl w-full text-white overflow-hidden shadow-[0_0_50px_rgba(249,115,22,0.15)] flex flex-col my-8">
        
        {/* Top Header section */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-900 bg-zinc-900/30">
          <span className="text-xs text-orange-400 font-mono font-bold uppercase tracking-widest flex items-center gap-1">
            {book.type === 'ebook' ? (
              <><BookOpen size={13} /> ELEKTRON KITOB</>
            ) : (
              <><Headphones size={13} /> AUDIO KITOB</>
            )}
          </span>
          <button
            onClick={onClose}
            className="p-1.5 bg-zinc-950 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Core Book Preview Section */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-zinc-900/60 leading-normal">
          
          {/* Cover card representation */}
          <div className="md:col-span-4 flex justify-center">
            <div className={`w-36 h-52 bg-gradient-to-br ${book.coverColor} rounded-2xl p-4 flex flex-col justify-between shadow-lg relative border border-white/10 shrink-0`}>
              <div className="text-[10px] font-mono font-bold bg-black/35 px-2 py-0.5 rounded-full text-white w-max">
                {book.grade === 'it' ? 'Najot IT' : `${book.grade}-sinf`}
              </div>
              <div className="text-sm font-black tracking-tight leading-tight uppercase font-sans text-white text-shadow">
                {book.title}
              </div>
              <div className="text-[9px] font-medium tracking-wide text-white/80 shrink-0">
                {book.author}
              </div>
            </div>
          </div>

          {/* Book summaries */}
          <div className="md:col-span-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold font-sans text-white">{book.title}</h2>
              <p className="text-[11px] text-zinc-500 font-medium font-sans">Muallif: <span className="text-orange-400">{book.author}</span></p>

              {/* Star feedback rating score */}
              <div className="flex items-center gap-1.5 mt-2">
                <Star size={13} className="text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-bold text-yellow-500 font-mono">{book.rating.toFixed(1)} / 5</span>
                <span className="h-3 w-[1px] bg-zinc-800" />
                <span className="text-[10px] text-zinc-500 font-mono">{filteredComments.length} ta sharh</span>
              </div>

              <p className="text-xs text-zinc-400 mt-4 leading-relaxed font-sans font-light">
                {book.description}
              </p>
            </div>

            {/* Error notifications */}
            {purchaseError && (
              <div className="mt-4 p-3 bg-red-950/40 border border-red-900/30 text-red-400 text-[11px] font-semibold rounded-xl">
                ⚠️ {purchaseError}
              </div>
            )}

            {/* PRIMARY CONDUIT CALLS */}
            <div className="mt-6 flex items-center gap-3">
              {isOwned ? (
                <button
                  onClick={() => onStartReading(book)}
                  className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-black font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all w-full cursor-pointer shadow-[0_0_20px_rgba(249,115,22,0.3)] animate-pulse"
                >
                  {book.type === 'ebook' ? (
                    <><BookOpen size={14} /> Kitobni O'qishni Boshlash</>
                  ) : (
                    <><Headphones size={14} /> Audio Kitobni Tinglash</>
                  )}
                </button>
              ) : (
                <button
                  onClick={handlePurchase}
                  className="px-6 py-3 bg-zinc-900 hover:bg-orange-600 border border-zinc-800 hover:border-orange-500 text-white hover:text-black font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all w-full cursor-pointer shadow-lg"
                >
                  <ShoppingCart size={14} /> Kitobni sotib olish — {book.price.toLocaleString('uz-UZ')} UZS
                </button>
              )}
            </div>
            
            <p className="text-[10px] text-zinc-500 font-mono mt-2 flex items-center gap-1 justify-center">
              <ShieldCheck size={11} className="text-emerald-500" /> Doimiy offline ochiq kafolat
            </p>
          </div>

        </div>

        {/* COMMENTS AND REVIEWS PORTAL */}
        <div className="p-6 bg-zinc-900/20 flex-1 overflow-y-auto max-h-[250px]">
          <h3 className="text-xs font-bold font-mono text-zinc-400 tracking-wider uppercase mb-4 flex items-center gap-1">
            <MessageSquare size={12} className="text-orange-500" /> Kitobxonlar fikrlari ({filteredComments.length} ta)
          </h3>

          {/* Form to submit review */}
          <form onSubmit={submitComment} className="border border-zinc-800/80 rounded-xl p-3 bg-zinc-950 mb-5 text-xs">
            <label className="text-[10.5px] text-zinc-400 block mb-1">Munosib fikr qoldirish:</label>
            
            {/* Star inputs selector */}
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="text-[10px] text-zinc-500 block font-mono">Baholang:</span>
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setCommentRating(s)}
                  className="cursor-pointer transition-transform hover:scale-115 text-yellow-500"
                >
                  <Star size={13} fill={s <= commentRating ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                required
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Kitob haqida shaxsiy fikringizni barcha bilan ulashing..."
                className="flex-grow bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 active:scale-95 text-black font-extrabold px-3 rounded-lg flex items-center justify-center cursor-pointer transition-all"
              >
                <Send size={12} />
              </button>
            </div>
          </form>

          {/* Render reviews lists */}
          {filteredComments.length === 0 ? (
            <p className="text-zinc-500 italic text-xs text-center py-4 font-sans">Ushbu darslik uchun hali hech kim sharh qoldirmagan. Birinchi boʻling!</p>
          ) : (
            <div className="space-y-3.5">
              {filteredComments.map((comment) => (
                <div key={comment.id} className="p-3 bg-zinc-950/60 border border-zinc-900 rounded-xl flex items-start gap-3">
                  <img
                    src={comment.avatar}
                    alt={comment.authorName}
                    className="w-7 h-7 rounded-full border border-zinc-800 flex-shrink-0 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 font-sans">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-white">{comment.authorName}</span>
                      
                      {/* stars rating banner display */}
                      <span className="text-[10px] font-mono text-yellow-500 bg-yellow-500/5 px-2 py-0.5 rounded-full flex items-center gap-0.5 border border-yellow-500/10 scale-90">
                        {comment.rating} <Star size={10} className="fill-yellow-500" />
                      </span>
                    </div>
                    <p className="text-zinc-350 text-xs leading-relaxed">{comment.text}</p>
                    <span className="text-[9px] text-zinc-650 font-mono mt-1 block">{comment.timestamp} | Najot Taʼlim Kitobxonlik</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
