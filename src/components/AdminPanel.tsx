import React, { useState } from 'react';
import { Settings, Plus, BookOpen, Trash, Megaphone, TrendingUp, Sparkles, DollarSign } from 'lucide-react';
import { Book, AdCampaign } from '../types';

interface AdminPanelProps {
  books: Book[];
  ads: AdCampaign[];
  onAddBook: (book: Book) => void;
  onDeleteBook: (id: string) => void;
  onUpdateBookPrice: (id: string, newPrice: number) => void;
  onAddAd: (newAd: AdCampaign) => void;
  creatorEarnings: number;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  books,
  ads,
  onAddBook,
  onDeleteBook,
  onUpdateBookPrice,
  onAddAd,
  creatorEarnings
}) => {
  // New book state
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPrice, setNewPrice] = useState(65000); // 50k+
  const [newType, setNewType] = useState<'ebook' | 'audiobook'>('ebook');
  const [newGrade, setNewGrade] = useState<number | 'it'>(5);
  const [newCoverColor, setNewCoverColor] = useState('from-indigo-600 to-purple-500');
  const [success, setSuccess] = useState('');

  // New ad state
  const [adTitle, setAdTitle] = useState('');
  const [adSubtitle, setAdSubtitle] = useState('');

  const submitBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newAuthor) {
      alert("Iltimos, nomi va muallifini kiriting!");
      return;
    }
    if (newPrice < 50000) {
      alert("Kitob narxi qonun boʻyicha kamida 50 000 UZS boʻlishi lozim!");
      return;
    }

    const createdBook: Book = {
      id: `custom-book-${Date.now()}`,
      title: newTitle,
      author: newAuthor,
      description: newDesc || `${newTitle} haqida foydali darslik va taʼlimiy qoʻllanma.`,
      price: newPrice,
      type: newType,
      grade: newGrade,
      coverColor: newCoverColor,
      rating: 4.5,
      pages: [
        '1-SAHIFA: Yangi taʼlim darsining boshlanishi. Ushbu bobda fanning fundamental mezonlari va asoslarining yechilishi bilan tanishasiz.',
        '2-SAHIFA: Muammoli savollar yechimlari. Haqiqiy bilimga erishish doimiy oʻqish va takrorlash bilan vujudga keladi.',
        '3-SAHIFA: Najot Taʼlimda darslarni amaliyot bilan bogʻlagan oʻquvchilar hayotiy ishlarda yuqori mukofotga sazovor boʻladilar.'
      ]
    };

    onAddBook(createdBook);
    setSuccess('Yangi kitob muvaffaqiyatli qoʻshildi!');
    
    // reset
    setNewTitle('');
    setNewAuthor('');
    setNewDesc('');
    setTimeout(() => setSuccess(''), 3000);
  };

  const submitAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adTitle) return;

    const createdAd: AdCampaign = {
      id: `custom-ad-${Date.now()}`,
      title: adTitle,
      subtitle: adSubtitle || 'Sifatli IT taʼlim va nufuzli kurslar.',
      image: `https://picsum.photos/seed/${Date.now()}/800/400`,
      linkText: 'Batafsil ma’lumot',
      themeColor: 'from-orange-500 to-purple-500'
    };

    onAddAd(createdAd);
    setAdTitle('');
    setAdSubtitle('');
    setSuccess('Yangi reklama kampaniyasi muvaffaqiyatli joylashtirildi!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6" id="admin-panel">
      {/* Header */}
      <h2 className="text-xl font-bold flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 mb-6">
        <Settings className="text-orange-500" /> Admin Boshqaruv Markazi
      </h2>

      {success && (
        <div className="mb-6 bg-emerald-950/40 border border-emerald-950/50 text-emerald-400 p-3 rounded-xl text-xs font-semibold animate-pulse">
          🏆 {success}
        </div>
      )}

      {/* Analytics Info Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="p-4 bg-zinc-900/60 border border-zinc-800/80 rounded-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
            <span>YALPI ASOSCHI TUSHUMI:</span>
            <DollarSign size={14} className="text-orange-500" />
          </div>
          <p className="text-lg sm:text-xl font-black text-orange-400 mt-2">
            {creatorEarnings.toLocaleString('uz-UZ')} UZS
          </p>
          <span className="text-[9px] text-zinc-500">Oripov Muhammadali hisobiga</span>
        </div>

        <div className="p-4 bg-zinc-900/60 border border-zinc-800/80 rounded-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
            <span>KITOBLAR SONI:</span>
            <BookOpen size={14} className="text-orange-500" />
          </div>
          <p className="text-lg sm:text-xl font-black text-white mt-2">
            {books.length} ta
          </p>
          <span className="text-[9px] text-zinc-500">1-11 Sinf va IT yo‘nalishi</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* ADD BOOK TAB */}
        <div className="p-5 bg-zinc-900/40 border border-zinc-850 rounded-xl">
          <h3 className="font-bold text-sm text-white mb-4 flex items-center gap-1.5 border-b border-zinc-850 pb-2">
            <Plus size={16} className="text-orange-500" /> Yangi Kitob Qoʻshish (1-11 Sinf & IT)
          </h3>
          <form onSubmit={submitBook} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-zinc-400 mb-1 block">Kitob Nomi:</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Masalan: Fizika Asoslari"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
              <div>
                <label className="text-zinc-400 mb-1 block">Muallif:</label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="Masalan: Erkin Vohidov"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-zinc-400 mb-1 block">Qisqacha taʼrif / maʼlumot:</label>
              <textarea
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Kitobning asosiy mazmuni va o'quvchi nimalarni o'rganishi..."
                rows={2}
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 rounded-lg px-3 py-2 text-white outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-zinc-400 mb-1 block">Narxi (Kamida 50 000):</label>
                <input
                  type="number"
                  min="50000"
                  value={newPrice}
                  onChange={(e) => setNewPrice(Number(e.target.value))}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 rounded-lg px-3 py-2 text-white outline-none font-mono"
                />
              </div>
              
              <div>
                <label className="text-zinc-400 mb-1 block">Sinfi / Yo‘nalish:</label>
                <select
                  value={newGrade}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNewGrade(val === 'it' ? 'it' : Number(val));
                  }}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 rounded-lg px-2 py-2 text-white outline-none"
                >
                  <option value="it">Najot Ta'lim IT</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
                    <option key={n} value={n}>{n}-Sinf darsligi</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-zinc-400 mb-1 block">Formati:</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as 'ebook' | 'audiobook')}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 rounded-lg px-2 py-2 text-white outline-none"
                >
                  <option value="ebook">Elektron Kitob</option>
                  <option value="audiobook">Audio Kitob</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-zinc-400 mb-1 block">Muqova Rangi va Stilistikasi:</label>
              <select
                value={newCoverColor}
                onChange={(e) => setNewCoverColor(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 rounded-lg px-2 py-2 text-white outline-none"
              >
                <option value="from-orange-600 to-amber-500 text-black">Quyoshli Neon (Orange-Amber)</option>
                <option value="from-blue-600 to-cyan-500">Tiniq Okean (Blue-Cyan)</option>
                <option value="from-indigo-600 to-purple-500">Siyohrang Kosmos (Indigo-Purple)</option>
                <option value="from-rose-600 to-pink-500">Ehtirosli (Rose-Pink)</option>
                <option value="from-green-600 to-emerald-500">Yashil Tabiat (Green-Emerald)</option>
                <option value="from-zinc-800 to-zinc-950">Qora Hashamat (Zinc-Black)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-black font-extrabold rounded-xl active:scale-95 transition-all text-xs cursor-pointer shadow-[0_0_15px_rgba(249,115,22,0.2)]"
            >
              Kitobni sarmoya bilan chop etish
            </button>
          </form>
        </div>

        {/* PRICE MANAGEMENT & DELETE */}
        <div className="flex flex-col space-y-6">
          {/* Book Catalog controller with Price editor */}
          <div className="p-5 bg-zinc-900/40 border border-zinc-850 rounded-xl flex-1 overflow-y-auto max-h-[380px]">
            <h3 className="font-bold text-sm text-white mb-3 flex items-center gap-1.5 text-zinc-300">
              Mavjud darsliklar va narxlarni boshqarish ({books.length} ta)
            </h3>
            <div className="space-y-2">
              {books.map((b) => (
                <div key={b.id} className="p-3 bg-zinc-950 border border-zinc-900 rounded-lg flex items-center justify-between gap-3 text-xs">
                  <div>
                    <h4 className="font-bold text-white leading-tight">{b.title}</h4>
                    <span className="text-[10px] text-zinc-500 font-mono">Sinf: {b.grade === 'it' ? 'IT' : b.grade} | {b.type}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="50000"
                      value={b.price}
                      onChange={(e) => onUpdateBookPrice(b.id, Number(e.target.value))}
                      className="w-20 bg-zinc-900 border border-zinc-800 rounded px-1.5 py-1 text-right text-orange-400 font-mono focus:border-orange-500 outline-none"
                    />
                    
                    <button
                      onClick={() => onDeleteBook(b.id)}
                      className="p-1.5 bg-zinc-900 hover:bg-red-950 hover:text-red-400 border border-zinc-800 hover:border-red-900/60 rounded cursor-pointer transition-all"
                      title="Kitobni o'chirish"
                    >
                      <Trash size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
