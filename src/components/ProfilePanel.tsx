import React, { useState } from 'react';
import { User, Wallet, Sparkles, PlusCircle, Award, CheckCircle, BookOpen, Clock } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfilePanelProps {
  profile: UserProfile;
  onChangeProfile: (updates: Partial<UserProfile>) => void;
  creatorEarnings: number;
}

const AVATARS = [
  { name: 'Oripov Muhammadali', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
  { name: 'Temurbek Athamov', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
  { name: 'Oydina', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face' },
  { name: 'Sardorbek', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face' },
  { name: 'Zilolaxon', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
  { name: 'Dilshod', url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face' }
];

export const ProfilePanel: React.FC<ProfilePanelProps> = ({ profile, onChangeProfile, creatorEarnings }) => {
  const [tempName, setTempName] = useState(profile.name);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Top up balance helper
  const handleTopup = (amount: number) => {
    // Only allow when balance is exactly 0
    if (profile.balance > 0) {
      setErrorMsg(`Sizning balansingiz hali 0 so'm emas! Faqat balansingiz to'liq 0 so'm qolgandagina qo'shimcha mablag' olishingiz mumkin. Hozirgi balans: ${profile.balance.toLocaleString('uz-UZ')} UZS`);
      setTimeout(() => setErrorMsg(''), 7000);
      return;
    }

    // Must not exceed 100,000 UZS
    if (amount > 100000) {
      setErrorMsg("Bir martalik oladigan pulingiz 100 ming so'mdan oshishi mumkin emas!");
      setTimeout(() => setErrorMsg(''), 5000);
      return;
    }

    onChangeProfile({ balance: profile.balance + amount });
    setSuccessMsg(`Muvaffaqiyatli balans +${amount.toLocaleString('uz-UZ')} UZS ga to'ldirildi!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleSaveName = () => {
    onChangeProfile({ name: tempName });
    setSuccessMsg('Profil ismi muvaffaqiyatli oʻzgartirildi!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6" id="profile-management-panel">
      {/* Title */}
      <h2 className="text-xl font-bold flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 mb-6">
        <User className="text-orange-500" /> Profil va Virtual Maʼlumotlar Sozlamasi
      </h2>

      {successMsg && (
        <div className="mb-4 bg-emerald-950/40 border border-emerald-900/30 text-emerald-400 p-3 rounded-xl text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle size={14} /> {successMsg}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Side: Avatar selector & name */}
        <div className="p-4 bg-zinc-900/40 border border-zinc-800/80 rounded-xl flex flex-col items-center">
          <div className="relative group">
            <img
              src={profile.avatar}
              alt="Avatar"
              className="w-24 h-24 rounded-full border-4 border-orange-600 bg-zinc-900 p-1 object-cover shadow-[0_0_20px_rgba(249,115,22,0.3)]"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-1 right-1 bg-amber-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
              {profile.level}-Daraja
            </span>
          </div>

          {/* Quick Name Editor */}
          <div className="mt-4 w-full">
            <label className="text-[10px] text-zinc-500 font-mono block">ISMINGIZNI TARKIBLANG:</label>
            <div className="flex gap-2 mt-1">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="flex-1 bg-zinc-950 border border-zinc-800 focus:border-orange-500 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
              <button
                onClick={handleSaveName}
                className="bg-orange-600 hover:bg-orange-700 text-black font-bold text-xs px-3 py-1.5 rounded-lg active:scale-95 transition-all cursor-pointer"
              >
                Saqlash
              </button>
            </div>
          </div>

          {/* Choose predefined Avatar */}
          <div className="mt-5 w-full">
            <label className="text-[10px] text-zinc-500 font-mono block mb-2">HAQIQIY INSON AVATARLARINI TANLASH:</label>
            <div className="grid grid-cols-3 gap-2">
              {AVATARS.map((av, index) => (
                <button
                  key={index}
                  onClick={() => {
                    onChangeProfile({ avatar: av.url, name: av.name });
                    setTempName(av.name);
                    setSuccessMsg(`${av.name} qahramoni muvaffaqiyatli tanlandi!`);
                    setTimeout(() => setSuccessMsg(''), 3000);
                  }}
                  className={`avatar-choice border rounded-xl p-2.5 transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                    profile.avatar === av.url ? 'border-orange-500 bg-orange-950/40 scale-102 ring-1 ring-orange-500/30' : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/80 hover:bg-zinc-900'
                  }`}
                >
                  <img src={av.url} alt={av.name} className="w-10 h-10 rounded-full object-cover bg-zinc-900 border border-zinc-750" referrerPolicy="no-referrer" />
                  <span className="text-[9.5px] font-sans font-bold text-center block text-zinc-350 leading-tight truncate w-full">{av.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Virtual Wallet Balance & Topups */}
        <div className="flex flex-col justify-between">
          
          {/* Wallet Balance widget */}
          <div className="p-4 bg-gradient-to-tr from-zinc-900 to-zinc-950 border border-zinc-850 rounded-2xl relative overflow-hidden">
            <div className="absolute right-[-10px] top-[-10px] text-zinc-800 text-9xl font-bold select-none pointer-events-none font-mono opacity-5">
              Wallet
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
              <Wallet size={14} className="text-orange-500" /> VIRTUAL KUTUBXONA BALANSI:
            </div>
            <div className="text-xl sm:text-2xl font-black mt-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-500 font-sans tracking-wide">
              {profile.balance.toLocaleString('uz-UZ')} <span className="text-xs text-zinc-300">UZS</span>
            </div>

            {/* Topup explanation warnings */}
            {profile.balance > 0 ? (
              <p className="text-[10px] text-zinc-500 font-mono mt-2 border-t border-zinc-850 pt-2">
                🔒 Pulingiz hali tugagani yo'q. Balansingiz <b>0 so'm</b> qolgandagina pulni oshirish mumkin!
              </p>
            ) : (
              <p className="text-[10px] text-emerald-500 font-mono mt-2 border-t border-zinc-850 pt-2 animate-pulse">
                🔓 Balansingiz 0 so'm qoldi! Endi pul olishingiz mumkin (Maksimum 100,000 UZS gacha).
              </p>
            )}

            {errorMsg && (
              <div className="mt-2.5 p-2 bg-red-950/40 border border-red-900/30 text-red-400 text-[10px] font-semibold rounded-xl">
                ⚠️ {errorMsg}
              </div>
            )}
            
            {/* Topup button trigger */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => handleTopup(10000)}
                disabled={profile.balance > 0}
                className={`px-3 py-1.5 border text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1 active:scale-95 transition-all ${
                  profile.balance > 0
                    ? 'bg-zinc-900/40 border-zinc-850 text-zinc-650 cursor-not-allowed opacity-50'
                    : 'bg-zinc-900 border-zinc-800 hover:border-orange-500 hover:text-orange-400 text-white'
                }`}
              >
                <PlusCircle size={12} className={profile.balance > 0 ? 'text-zinc-600' : 'text-orange-500'} /> +10K UZS
              </button>
              <button
                onClick={() => handleTopup(50000)}
                disabled={profile.balance > 0}
                className={`px-3 py-1.5 border text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1 active:scale-95 transition-all ${
                  profile.balance > 0
                    ? 'bg-zinc-900/40 border-zinc-850 text-zinc-650 cursor-not-allowed opacity-50'
                    : 'bg-zinc-900 border-zinc-800 hover:border-orange-500 hover:text-orange-400 text-white'
                }`}
              >
                <PlusCircle size={12} className={profile.balance > 0 ? 'text-zinc-600' : 'text-orange-500'} /> +50K UZS
              </button>
              <button
                onClick={() => handleTopup(100000)}
                disabled={profile.balance > 0}
                className={`px-3 py-1.5 border text-xs font-black rounded-xl cursor-pointer flex items-center gap-1 active:scale-95 transition-all ${
                  profile.balance > 0
                    ? 'bg-zinc-900/40 border-zinc-850 text-zinc-650 cursor-not-allowed opacity-50'
                    : 'bg-gradient-to-r from-orange-600/30 to-amber-500/30 border-orange-500/50 hover:border-orange-500 text-orange-400'
                }`}
              >
                <Sparkles size={12} className={profile.balance > 0 ? 'text-zinc-600' : 'text-amber-400'} /> +100K UZS (Maks)
              </button>
            </div>
          </div>

          {/* Gamified stats & Creator commissions */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="p-3 bg-zinc-900/60 border border-zinc-800/80 rounded-xl text-center">
              <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-zinc-500 uppercase">
                <BookOpen size={12} className="text-orange-500" /> Sahifalar
              </div>
              <p className="text-lg font-black text-white mt-1">{(profile.xp / 10).toFixed(0)}</p>
              <p className="text-[9px] text-zinc-500">Mutolaa mukofotlari</p>
            </div>

            <div className="p-3 bg-zinc-900/60 border border-zinc-800/80 rounded-xl text-center">
              <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-zinc-500 uppercase">
                <Clock size={12} className="text-orange-500" /> Kutubxonachi
              </div>
              <p className="text-lg font-black text-white mt-1">{profile.ownedBooks.length} ta</p>
              <p className="text-[9px] text-zinc-500 font-sans">Sotib olingan kitoblar</p>
            </div>
          </div>

          {/* Site Owner Revenue tracking requested by the user */}
          <div className="mt-4 p-3.5 bg-orange-950/20 border border-orange-900/30 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-medium">Asoschi hisobi (Muhammadali):</span>
              <span className="text-xs font-black text-orange-400">
                {creatorEarnings.toLocaleString('uz-UZ')} UZS
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-1 font-sans">
              Har safar kitob sotib olganingizda ushbu kitob toʻlovi toʻgʻridan-toʻgʻri sayt asoschisi <b>Oripov Muhammadali</b> hamyoniga yetkaziladi.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
