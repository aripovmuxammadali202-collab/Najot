import { useState, useEffect } from 'react';
import {
  BookOpen,
  Headphones,
  Search,
  MessageCircle,
  Gamepad2,
  User,
  Settings,
  Smartphone,
  Laptop,
  Coins,
  DollarSign,
  Heart,
  ChevronRight,
  Sparkles,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';

// Core types & Default mock datasets
import { Book, Comment, Message, UserProfile, AdCampaign } from './types';
import { INITIAL_BOOKS, INITIAL_COMMENTS, ADS, INITIAL_CHATS } from './data/mockData';

// Shared modular sub-components
import { SplashLanding } from './components/SplashLanding';
import { AdDisplay } from './components/AdDisplay';
import { GamesSection } from './components/GamesSection';
import { ProfilePanel } from './components/ProfilePanel';
import { ChatSection } from './components/ChatSection';
import { AdminPanel } from './components/AdminPanel';
import { BookDetailModal } from './components/BookDetailModal';
import { BookReader } from './components/BookReader';
import { AudioPlayer } from './components/AudioPlayer';

export default function App() {
  // Splash and Screen flow states
  const [isPlayingSplash, setIsPlayingSplash] = useState<boolean>(() => {
    const savedSplash = localStorage.getItem('nt_splash_viewed');
    return savedSplash ? JSON.parse(savedSplash) : true;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'games' | 'chat' | 'profile' | 'admin'>('dashboard');
  
  // App View simulator: 'web' or 'mobile'
  const [viewMode, setViewMode] = useState<'web' | 'mobile'>('web');

  // Book filtering & searches
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<number | 'all' | 'it'>('all');
  const [selectedFormat, setSelectedFormat] = useState<'all' | 'ebook' | 'audiobook'>('all');

  // Core databases
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('nt_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [comments, setComments] = useState<Comment[]>(() => {
    const saved = localStorage.getItem('nt_comments');
    return saved ? JSON.parse(saved) : INITIAL_COMMENTS;
  });

  const [ads, setAds] = useState<AdCampaign[]>(() => {
    const saved = localStorage.getItem('nt_ads');
    return saved ? JSON.parse(saved) : ADS;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('nt_chats');
    return saved ? JSON.parse(saved) : INITIAL_CHATS;
  });

  // User Profile with preloaded starting virtual balance
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('nt_user_profile');
    if (saved) return JSON.parse(saved);
    return {
      id: 'student-user',
      name: 'Oripov Muhammadali',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      balance: 50000, // Starting at 50,000 UZS as requested
      level: 1,
      xp: 0,
      ownedBooks: ['grade-1-alifbe'], // initially owns Alifbe
      ratingsCount: 0,
      minutesRead: 0,
      createdAt: new Date().toISOString()
    };
  });

  // Site Creator's Wallet earnings accumulated from sales
  const [creatorEarnings, setCreatorEarnings] = useState<number>(() => {
    const saved = localStorage.getItem('nt_creator_earnings');
    return saved ? Number(saved) : 0;
  });

  // Track if the 100,000 UZS milestone bonus of 10,000 UZS has been awarded in this cycle
  const [hasGiven100kBonus, setHasGiven100kBonus] = useState<boolean>(() => {
    const saved = localStorage.getItem('nt_bonus_awarded');
    return saved === 'true';
  });

  // Reading context
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [activeReadingBook, setActiveReadingBook] = useState<Book | null>(null);
  const [activePlayingAudio, setActivePlayingAudio] = useState<Book | null>(null);

  // Auto-topup when balance goes below 50,000 UZS, AND award 10,000 UZS bonus when reaching 100,000 UZS
  useEffect(() => {
    let changed = false;
    let nextBalance = profile.balance;
    let notificationText = '';
    let showNotification = false;

    // 1. Give 10,000 UZS bonus when balance reaches exactly/or more than 100,000 UZS
    if (nextBalance >= 100000 && !hasGiven100kBonus) {
      nextBalance = nextBalance + 10000;
      setHasGiven100kBonus(true);
      localStorage.setItem('nt_bonus_awarded', 'true');
      changed = true;
      showNotification = true;
      notificationText = `🎁 Tabriklaymiz! Balansingiz 100,000 soʻmga yetgani uchun xushnudlik ila +10,000 UZS BONUS berildi! Jami balans: ${nextBalance.toLocaleString('uz-UZ')} UZS`;
    } else if (nextBalance < 100000 && hasGiven100kBonus) {
      setHasGiven100kBonus(false);
      localStorage.setItem('nt_bonus_awarded', 'false');
    }

    // 2. Auto-topup when balance goes below 50,000 UZS
    if (nextBalance < 50000) {
      nextBalance = nextBalance + 50000;
      changed = true;
      showNotification = true;
      notificationText = `💰 Avto-balans: Balans 50,000 soʻmdan kamaygani sababli tizim sizga avtomatik ravishda +50,000 UZS berdi! Jami balans: ${nextBalance.toLocaleString('uz-UZ')} UZS`;
    }

    // Determine absolute cap: if bonus is already given, the cap is 110,000 UZS, otherwise 100,000 UZS.
    const maxCap = (hasGiven100kBonus || nextBalance >= 100000) ? 110000 : 100000;
    if (nextBalance > maxCap) {
      nextBalance = maxCap;
      changed = true;
    }

    if (changed) {
      setProfile((prev) => ({
        ...prev,
        balance: nextBalance
      }));

      if (showNotification) {
        const alertId = 'nt-balance-alert';
        let alertEl = document.getElementById(alertId);
        if (!alertEl) {
          alertEl = document.createElement('div');
          alertEl.id = alertId;
          alertEl.className = 'fixed top-18 right-6 bg-zinc-950 border border-emerald-500/60 text-emerald-400 font-extrabold text-[11.5px] px-4 py-3 rounded-2xl shadow-[0_0_25px_rgba(16,185,129,0.3)] z-50 flex items-center gap-2 animate-slide-up font-sans';
          document.body.appendChild(alertEl);
        }
        alertEl.innerHTML = notificationText;
        setTimeout(() => alertEl?.remove(), 6000);
      }
    }
  }, [profile.balance, hasGiven100kBonus]);

  // Synchronize state changes to LocalStorage for complete offline safety ("internetsizam ishlasin")
  useEffect(() => {
    localStorage.setItem('nt_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('nt_comments', JSON.stringify(comments));
  }, [comments]);

  useEffect(() => {
    localStorage.setItem('nt_ads', JSON.stringify(ads));
  }, [ads]);

  useEffect(() => {
    localStorage.setItem('nt_chats', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('nt_user_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('nt_creator_earnings', String(creatorEarnings));
  }, [creatorEarnings]);

  // Handle get started trigger
  const handleStartApp = () => {
    localStorage.setItem('nt_splash_viewed', JSON.stringify(false));
    setIsPlayingSplash(false);
    // Directly focus profile tab so users can personalize parameters immediately!
    setActiveTab('profile');
  };

  // Register a book purchase
  const handleBuyBook = (bookId: string, price: number) => {
    if (profile.balance < price) return;

    // Deduct user balance and add book to owned array
    setProfile((prev) => ({
      ...prev,
      balance: prev.balance - price,
      ownedBooks: [...prev.ownedBooks, bookId],
      xp: prev.xp + 50 // Buying gives some XP
    }));

    // Every book purchase commission goes to site founder Oripov Muhammadali
    setCreatorEarnings((prev) => prev + price);

    // Refresh modal states
    setSelectedBook((prev) => prev && prev.id === bookId ? { ...prev, isOwned: true } as any : prev);
  };

  // Claim game reward coins
  const handleRewardCoins = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      balance: prev.balance + amount,
      xp: prev.xp + 30, // rewards unlock level ups
      level: prev.xp + 30 >= prev.level * 200 ? prev.level + 1 : prev.level
    }));
  };

  // Post a review
  const handleAddComment = (bookId: string, rating: number, text: string) => {
    const newComm: Comment = {
      id: `comment-${Date.now()}`,
      bookId,
      authorName: profile.name,
      avatar: profile.avatar,
      rating,
      text,
      timestamp: new Date().toISOString().split('T')[0]
    };
    setComments((prev) => [newComm, ...prev]);
  };

  // Add a new book as Admin
  const handleAdminAddBook = (newB: Book) => {
    setBooks((prev) => [newB, ...prev]);
  };

  const handleAdminDeleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  const handleAdminUpdateBookPrice = (id: string, nextPrice: number) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, price: nextPrice } : b))
    );
  };

  const handleAdminAddAd = (newAd: AdCampaign) => {
    setAds((prev) => [newAd, ...prev]);
  };

  // Chat message submit
  const handleSendMessage = (msgObj: Omit<Message, 'id' | 'timestamp'>) => {
    const newMsg: Message = {
      ...msgObj,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  // Earned coins while flipping ebook pages!
  const handleReadingProgressReward = (amount: number) => {
    setProfile((prev) => ({
      ...prev,
      balance: prev.balance + amount,
      xp: prev.xp + 10,
      minutesRead: prev.minutesRead + 1,
      level: prev.xp + 10 >= prev.level * 200 ? prev.level + 1 : prev.level
    }));
  };

  // Filter book database
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGrade =
      selectedGrade === 'all' ? true : book.grade === selectedGrade;

    const matchesFormat =
      selectedFormat === 'all' ? true : book.type === selectedFormat;

    return matchesSearch && matchesGrade && matchesFormat;
  });

  // Render the core contents of each tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            {/* Quick Balance Status Ticker */}
            <div className="bg-zinc-900/40 border border-zinc-800 p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-orange-600/10 border border-orange-500/30 rounded-xl flex items-center justify-center font-bold text-orange-400">
                  💰
                </div>
                <div>
                  <h4 className="text-xs text-zinc-500 font-mono">XUSUSIY BALANSLARINGIZ:</h4>
                  <p className="text-sm font-black text-white">{profile.balance.toLocaleString('uz-UZ')} UZS</p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('profile')}
                className="text-xs text-orange-400 hover:text-orange-300 font-semibold underline cursor-pointer"
              >
                Balansni to'ldirish (+pul oshirish)
              </button>
            </div>

            {/* Search and Grade Toggles */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search Bar query input */}
                <div className="flex-1 relative">
                  <span className="absolute left-3 top-2.5 text-zinc-500">
                    <Search size={16} />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Sinf kitoblari, IT mavzusi yoki darslik nomini qidiring..."
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-orange-500 text-white"
                  />
                </div>

                {/* format selector */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedFormat(selectedFormat === 'ebook' ? 'all' : 'ebook')}
                    className={`px-3 py-2 rounded-xl text-xs border font-medium cursor-pointer transition-all ${
                      selectedFormat === 'ebook'
                        ? 'bg-orange-600 text-black border-orange-500 font-bold'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:border-zinc-700'
                    }`}
                  >
                    Faqat Elektron
                  </button>
                  <button
                    onClick={() => setSelectedFormat(selectedFormat === 'audiobook' ? 'all' : 'audiobook')}
                    className={`px-3 py-2 rounded-xl text-xs border font-medium cursor-pointer transition-all ${
                      selectedFormat === 'audiobook'
                        ? 'bg-orange-600 text-black border-orange-500 font-bold'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:border-zinc-700'
                    }`}
                  >
                    Faqat Audio kitoblar
                  </button>
                </div>
              </div>

              {/* GRADES AND IT ACADEMY PAGES FILTER BAR */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
                <button
                  onClick={() => setSelectedGrade('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                    selectedGrade === 'all' ? 'bg-orange-600 text-black' : 'bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-white'
                  }`}
                >
                  Barcha darsliklar
                </button>

                <button
                  onClick={() => setSelectedGrade('it')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                    selectedGrade === 'it' ? 'bg-orange-400 text-black shadow-md' : 'bg-orange-950/20 border border-orange-900/30 text-orange-400'
                  }`}
                >
                  🚀 Najot Ta'lim (IT Kurslar)
                </button>

                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
                  <button
                    key={n}
                    onClick={() => setSelectedGrade(n)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                      selectedGrade === n ? 'bg-orange-600 text-black' : 'bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {n}-Sinf sahifasi
                  </button>
                ))}
              </div>
            </div>

            {/* Catalog Grid */}
            <div>
              {filteredBooks.length === 0 ? (
                <div className="p-12 text-center text-zinc-500 italic text-xs border border-zinc-900 rounded-xl font-sans">
                  Soʻralgan yoʻnalish yoki sinf boʻyicha birorta ham darslik topilmadi. Qidiruvni oʻzgartiring!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {filteredBooks.map((book) => {
                    const hasBought = profile.ownedBooks.includes(book.id);
                    return (
                      <div
                        key={book.id}
                        onClick={() => setSelectedBook(book)}
                        className="bg-zinc-950 border border-zinc-850 hover:border-orange-500/40 rounded-2xl p-5 cursor-pointer transition-all shadow-md hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between group"
                      >
                        {/* Glowing dynamic cover aspect representation - larger layout */}
                        <div className={`w-full aspect-[4/5] bg-gradient-to-br ${book.coverColor} rounded-xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden shadow-inner border border-white/5`}>
                          <span className="text-[10px] font-mono bg-black/45 text-white px-2.5 py-1 rounded-full w-max font-bold">
                            {book.grade === 'it' ? 'Najot IT' : `${book.grade}-Sinf`}
                          </span>

                          <div className="text-sm sm:text-lg font-black tracking-tight leading-snug text-white line-clamp-3 uppercase font-sans text-shadow">
                            {book.title}
                          </div>

                          <span className="text-[10px] sm:text-xs font-bold text-white/90 line-clamp-1 truncate block">
                            {book.author}
                          </span>

                          {/* Quick visual badge details */}
                          <div className="absolute bottom-3 right-3">
                            {book.type === 'ebook' ? (
                              <BookOpen className="text-white bg-black/40 p-1.5 h-7 w-7 rounded-full border border-white/10" />
                            ) : (
                              <Headphones className="text-white bg-black/40 p-1.5 h-7 w-7 rounded-full border border-white/10 animate-pulse" />
                            )}
                          </div>
                        </div>

                        {/* Text labels below cover page */}
                        <div className="mt-4 space-y-2 font-sans">
                          <h4 className="font-extrabold text-sm sm:text-base text-zinc-100 line-clamp-1 leading-snug group-hover:text-orange-400 transition-colors">
                            {book.title}
                          </h4>
                          
                          <div className="flex items-center justify-between text-xs">
                            {/* owned status */}
                            {hasBought ? (
                              <span className="text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-900/30 px-2 py-0.5 rounded-md text-[10px]">
                                Olingan ✓
                              </span>
                            ) : (
                              <span className="text-amber-500 font-black font-mono">
                                {book.price.toLocaleString('uz-UZ')} UZS
                              </span>
                            )}

                            <span className="text-zinc-400 font-mono font-bold">
                              ★ {book.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick guide on earn virtual cash context */}
            <div className="p-4 bg-orange-950/10 border border-orange-900/20 rounded-xl text-center text-[11px] text-zinc-400 font-sans max-w-3xl mx-auto">
              🏆 <b>Gamifikatsiya qoidasi:</b> Har bir kitob oʻqiganingiz yoki dars tinglaganingiz sayin virtual tangalar olasiz. Ushbu tangalar bilan yangi premium darsliklarni sarmoyasiz sotib oling!
            </div>
          </div>
        );

      case 'games':
        return <GamesSection balance={profile.balance} onReward={handleRewardCoins} />;

      case 'chat':
        return (
          <ChatSection
            messages={messages}
            onSendMessage={handleSendMessage}
            userAvatar={profile.avatar}
          />
        );

      case 'profile':
        return (
          <ProfilePanel
            profile={profile}
            onChangeProfile={(ups) => setProfile((prev) => ({ ...prev, ...ups }))}
            creatorEarnings={creatorEarnings}
          />
        );

      case 'admin':
        return (
          <AdminPanel
            books={books}
            ads={ads}
            onAddBook={handleAdminAddBook}
            onDeleteBook={handleAdminDeleteBook}
            onUpdateBookPrice={handleAdminUpdateBookPrice}
            onAddAd={handleAdminAddAd}
            creatorEarnings={creatorEarnings}
          />
        );

      default:
        return null;
    }
  };

  // If splash loading presentation is active
  if (isPlayingSplash) {
    return <SplashLanding onStart={handleStartApp} />;
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between p-4 sm:p-6" id="applet-primary-root">
      
      {/* Top Application Settings Control bar \& view switcher */}
      <div className="max-w-7xl mx-auto w-full border-b border-zinc-900 pb-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center font-bold text-black cursor-pointer shadow-[0_0_10px_rgba(249,115,22,0.3)]" onClick={() => setActiveTab('dashboard')}>
            N
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-white text-sm font-sans">
              Najot Taʼlim <span className="text-orange-500">Kitoblar</span>
            </h1>
            <p className="text-[9px] text-zinc-500 font-mono">E-Kutubxona & Audio Do‘kon</p>
          </div>
        </div>

        {/* View Mode Simulator Switching as requested: "mobil ilovasi ham ishlab chiqilsin" */}
        <div className="flex items-center bg-zinc-900 p-1 rounded-xl border border-zinc-800 text-[10px] font-mono">
          <button
            onClick={() => setViewMode('web')}
            className={`px-3 py-1 rounded-lg flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'web' ? 'bg-orange-600 text-black font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Laptop size={12} /> Veb-sayt ko'rinishi
          </button>
          <button
            onClick={() => setViewMode('mobile')}
            className={`px-3 py-1 rounded-lg flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'mobile' ? 'bg-orange-600 text-black font-bold' : 'text-zinc-400 hover:text-white'
            }`}
            id="toggle-mobile-simulation"
          >
            <Smartphone size={12} /> Mobil Ilova ko'rinishi
          </button>
        </div>

        {/* Virtual Balance indicator on navigation header */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-zinc-950 border border-zinc-850 px-3.5 py-1.5 rounded-xl">
            <Coins size={14} className="text-orange-500 animate-spin" />
            <span className="text-xs font-black text-white font-mono">{profile.balance.toLocaleString('uz-UZ')} {profile.level}-Daraja</span>
          </div>

          <button
            onClick={() => {
              localStorage.setItem('nt_splash_viewed', JSON.stringify(true));
              setIsPlayingSplash(true);
            }}
            className="text-[10px] font-mono text-zinc-500 hover:text-zinc-300 underline cursor-pointer"
          >
            Splash-ekranga qaytish
          </button>
        </div>

      </div>

      {/* CORE WRAPPER SCREEN */}
      <div className="max-w-7xl mx-auto w-full flex-grow flex flex-col justify-start">
        
        {/* SIMULATED MOBILE PHONE FRAME if viewMode === 'mobile' */}
        {viewMode === 'mobile' ? (
          <div className="max-w-[360px] w-full mx-auto border-[10px] border-zinc-850 rounded-[40px] bg-black p-4 inline-block shadow-[0_0_60px_rgba(249,115,22,0.15)] relative overflow-hidden my-6">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4.5 bg-zinc-850 rounded-full z-20 flex items-center justify-center">
              <span className="w-2.5 h-2.5 bg-zinc-950 rounded-full mr-2" />
              <span className="w-12 h-1 bg-zinc-900 rounded-full" />
            </div>

            {/* Mobile Nav Header */}
            <div className="pt-3 pb-2 border-b border-zinc-900 mb-4 text-center">
              <span className="text-[10px] font-bold tracking-tight text-orange-500">Najot Ta'lim Mobile</span>
              <span className="block text-[8px] text-zinc-650 font-mono">14:41 • Offline Tizim</span>
            </div>

            <div className="overflow-y-auto max-h-[640px] scrollbar-none pr-1">
              {renderTabContent()}
            </div>
          </div>
        ) : (
          /* STANDARD FULL RESPONSIVE DESKTOP INTERFACE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar drawer selection controls */}
            <div className="lg:col-span-3 bg-zinc-950 border border-zinc-850 rounded-3xl p-5 space-y-2">
              <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest block mb-4 px-2">Kutubxona menyusi</span>
              
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                  activeTab === 'dashboard' ? 'bg-orange-600 text-black shadow-lg shadow-orange-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                }`}
                id="sidebar-tab-catalog"
              >
                <span className="flex items-center gap-2"><BookOpen size={14} /> Kitob javoni</span>
                <ChevronRight size={12} />
              </button>

              <button
                onClick={() => setActiveTab('games')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                  activeTab === 'games' ? 'bg-orange-600 text-black shadow-lg shadow-orange-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                }`}
                id="sidebar-tab-games"
              >
                <span className="flex items-center gap-2"><Gamepad2 size={14} /> Oʻyin burchagi</span>
                <ChevronRight size={12} />
              </button>

              <button
                onClick={() => setActiveTab('chat')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                  activeTab === 'chat' ? 'bg-orange-600 text-black shadow-lg shadow-orange-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                }`}
                id="sidebar-tab-chat"
              >
                <span className="flex items-center gap-2"><MessageCircle size={14} /> Talabalar Forumi</span>
                <ChevronRight size={12} />
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                  activeTab === 'profile' ? 'bg-orange-600 text-black shadow-lg shadow-orange-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                }`}
                id="sidebar-tab-profile"
              >
                <span className="flex items-center gap-2"><User size={14} /> Profil sozlamalari</span>
                <ChevronRight size={12} />
              </button>

              <button
                onClick={() => setActiveTab('admin')}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                  activeTab === 'admin' ? 'bg-orange-600 text-black shadow-lg shadow-orange-600/15' : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                }`}
                id="sidebar-tab-admin"
              >
                <span className="flex items-center gap-2"><Settings size={14} /> Admin boshqaruvi</span>
                <ChevronRight size={12} />
              </button>
            </div>

            {/* Principal view space */}
            <div className="lg:col-span-9">
              {renderTabContent()}
            </div>

          </div>
        )}
      </div>

      {/* FOOTER AUTHOR TRACE MARK AS STRICTLY COMMANDED BY USER */}
      <div className="max-w-7xl mx-auto w-full border-t border-zinc-900 pt-6 mt-12 text-zinc-500 text-xs text-center flex flex-col md:flex-row justify-between items-center gap-4 font-sans">
        <div>
          <span>© 2026 Najot Ta'lim darslik do'koni. Barcha ma'lumotlar saqlangan.</span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-semibold uppercase tracking-wider">
          <span className="text-orange-500">
            Sayt Asoschisi: <span className="text-white hover:text-orange-400">Oripov Muhammadli</span>
          </span>
          <span className="text-amber-500">
            Najot Ta'lim Asoschisi: <span className="text-white hover:text-amber-400">Temurber Athamov</span>
          </span>
        </div>
      </div>

      {/* CORE OVERLAY REGALIA PORTS */}
      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          comments={comments}
          profile={profile}
          onClose={() => setSelectedBook(null)}
          onBuyBook={handleBuyBook}
          onAddComment={handleAddComment}
          onStartReading={(b) => {
            setSelectedBook(null);
            if (b.type === 'ebook') {
              setActiveReadingBook(b);
            } else {
              setActivePlayingAudio(b);
            }
          }}
        />
      )}

      {/* Ebook Screen Reader interface overlay */}
      {activeReadingBook && (
        <BookReader
          title={activeReadingBook.title}
          pages={activeReadingBook.pages}
          onClose={() => setActiveReadingBook(null)}
          onEarnCoins={handleReadingProgressReward}
        />
      )}

      {/* Audio Player active floating overlay card */}
      {activePlayingAudio && (
        <AudioPlayer
          title={activePlayingAudio.title}
          author={activePlayingAudio.author}
          duration={activePlayingAudio.duration || '15:00'}
          onClose={() => setActivePlayingAudio(null)}
        />
      )}

    </div>
  );
}
