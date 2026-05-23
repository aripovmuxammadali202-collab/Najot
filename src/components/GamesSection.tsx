import React, { useState, useEffect } from 'react';
import { Swords, RotateCcw, Brain, Coins, Trophy, Dumbbell } from 'lucide-react';
import { MemoryCard } from '../types';

interface GamesSectionProps {
  balance: number;
  onReward: (amount: number) => void;
}

export const GamesSection: React.FC<GamesSectionProps> = ({ balance, onReward }) => {
  const [activeGame, setActiveGame] = useState<'tugOfWar' | 'memory' | null>('tugOfWar');

  // Tug of War States
  const [ropePosition, setRopePosition] = useState(50); // range 0 to 100
  const [opponentName, setOpponentName] = useState('Temurbek Adhamov');
  const [isTugPlaying, setIsTugPlaying] = useState(false);
  const [tugDifficulty, setTugDifficulty] = useState(1); // 1 = easy, 2 = medium, 3 = hard
  const [tugMessage, setTugMessage] = useState('Boshlash uchun raqibni tanlang va oʻyinni boshlang!');

  // Memory Game States
  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchedCount, setMatchedCount] = useState(0);
  const [isMemoryFinished, setIsMemoryFinished] = useState(false);

  // Initialize Memory Game
  const symbols = ['⚛️ React', '🐍 Python', '🎨 Figma', '🌐 JS', '☕ Go', '💼 SMM'];
  
  const initMemoryGame = () => {
    const deck: MemoryCard[] = [];
    const deckSymbols = [...symbols, ...symbols];
    
    // Shuffle
    const shuffledSymbols = deckSymbols.sort(() => Math.random() - 0.5);
    
    shuffledSymbols.forEach((symbol, index) => {
      deck.push({
        id: index,
        symbol,
        isMatched: false,
        isFlipped: false
      });
    });
    
    setMemoryCards(deck);
    setSelectedCards([]);
    setMoves(0);
    setMatchedCount(0);
    setIsMemoryFinished(false);
  };

  useEffect(() => {
    initMemoryGame();
  }, []);

  // Tug of War Game Engine
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTugPlaying) {
      interval = setInterval(() => {
        // Opponent pulls rope depending on difficulty
        const opponentPull = Math.random() * (2 + tugDifficulty);
        setRopePosition((prev) => {
          const nextVal = prev - opponentPull;
          if (nextVal <= 10) {
            setIsTugPlaying(false);
            setTugMessage('Siz yutqazdingiz! Raqib arqonni oʻz tomoniga tortib ketdi. Yana urinib koʻring.');
            return 10;
          }
          return nextVal;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isTugPlaying, tugDifficulty]);

  const handleTugPull = () => {
    if (!isTugPlaying) return;
    setRopePosition((prev) => {
      const nextVal = prev + 4.5;
      if (nextVal >= 90) {
        setIsTugPlaying(false);
        onReward(20000); // Earn 20k UZS
        setTugMessage(`🎉 Gʻalaba! Siz ${opponentName}ni magʻlub etdingiz va 20,000 UZS hamyoningizga qoʻshildi!`);
        return 90;
      }
      return nextVal;
    });
  };

  const startTugOfWar = (name: string, diff: number) => {
    setOpponentName(name);
    setTugDifficulty(diff);
    setRopePosition(50);
    setIsTugPlaying(true);
    setTugMessage('Tezkorlik bilan "TORTISH" tugmasini bosing yoki ekraningizga bosing!');
  };

  // Memory Match Card Click Handler
  const handleCardClick = (id: number) => {
    if (selectedCards.length >= 2 || memoryCards[id].isFlipped || memoryCards[id].isMatched) return;

    // Flip card
    const updated = [...memoryCards];
    updated[id].isFlipped = true;
    setMemoryCards(updated);

    const newSelected = [...selectedCards, id];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstId, secondId] = newSelected;
      
      if (memoryCards[firstId].symbol === memoryCards[secondId].symbol) {
        // Match!
        setTimeout(() => {
          const matched = [...memoryCards];
          matched[firstId].isMatched = true;
          matched[secondId].isMatched = true;
          setMemoryCards(matched);
          setSelectedCards([]);
          const newMatched = matchedCount + 2;
          setMatchedCount(newMatched);
          
          if (newMatched === symbols.length * 2) {
            setIsMemoryFinished(true);
            onReward(25000); // 25,000 UZS
          }
        }, 300);
      } else {
        // Unflip cards after a second
        setTimeout(() => {
          const reset = [...memoryCards];
          reset[firstId].isFlipped = false;
          reset[secondId].isFlipped = false;
          setMemoryCards(reset);
          setSelectedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6" id="games-section-wrapper">
      {/* Tab Switchers */}
      <div className="flex bg-zinc-900/60 p-1 rounded-xl mb-6 max-w-sm border border-zinc-800/80">
        <button
          onClick={() => setActiveGame('tugOfWar')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeGame === 'tugOfWar' ? 'bg-orange-600 text-black shadow-md' : 'text-zinc-400 hover:text-white'
          }`}
          id="tab-tug-of-war"
        >
          <Dumbbell size={14} /> Arqon Tortish
        </button>
        <button
          onClick={() => setActiveGame('memory')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeGame === 'memory' ? 'bg-orange-600 text-black shadow-md' : 'text-zinc-400 hover:text-white'
          }`}
          id="tab-memory-match"
        >
          <Brain size={14} /> Xotira Oʻyini
        </button>
      </div>

      {/* TUG OF WAR GAME VIEW */}
      {activeGame === 'tugOfWar' && (
        <div className="flex flex-col items-center">
          <div className="text-center max-w-lg">
            <h2 className="text-xl font-bold flex items-center justify-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
              <Swords className="text-orange-500 animate-pulse" /> Arqon Tortish Arena
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Najot Taʼlim asoschilari va ustozlari bilan kuch sinashing va virtual bonus hamyonga ega boʻling.
            </p>
          </div>

          {/* Arena visual display */}
          <div className="w-full bg-zinc-900 border border-zinc-800/80 rounded-xl p-6 my-6 relative overflow-hidden">
            {/* Red center mark */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-red-500/80 z-0 border-dashed" />

            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 mb-2 z-10 relative">
              <span className="flex items-center gap-1">👽 RAQIB: <span className="text-red-400 font-bold">{opponentName}</span></span>
              <span className="flex items-center gap-1">🤠 SIZ: <span className="text-green-400 font-bold">Oʻquvchi</span></span>
            </div>

            {/* Simulated rope animation track */}
            <div className="h-10 w-full bg-black/40 border border-zinc-800 rounded-lg flex items-center relative my-4">
              {/* Rope line */}
              <div className="absolute left-[5%] right-[5%] h-1 bg-gradient-to-r from-red-600 via-amber-500 to-green-600" />
              
              {/* Center pull ribbon */}
              <div 
                className="absolute h-8 w-8 bg-orange-500 border border-white hover:scale-105 rounded-full flex items-center justify-center font-bold text-xs text-black shadow-[0_0_15px_rgba(249,115,22,0.6)] transition-all duration-100 ease-out z-10"
                style={{ left: `calc(${ropePosition}% - 16px)` }}
              >
                🎗️
              </div>
            </div>

            {/* Action Zone */}
            <div className="flex flex-col items-center mt-6 gap-3 z-10 relative">
              {isTugPlaying ? (
                <button
                  onMouseDown={handleTugPull}
                  onTouchStart={handleTugPull}
                  className="w-32 h-32 bg-gradient-to-tr from-green-500 to-emerald-400 active:scale-95 text-black font-extrabold text-lg rounded-full flex flex-col items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.4)] border-4 border-black border-dashed select-none"
                  id="btn-tug-active-pull"
                >
                  <span>TORT!</span>
                  <span className="text-[9px] font-normal font-mono">BOSING!</span>
                </button>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <p className="text-xs font-mono font-medium text-amber-500 text-center max-w-md bg-amber-950/20 border border-amber-900/30 px-4 py-2 rounded-lg">
                    {tugMessage}
                  </p>
                  
                  {/* Match Selection Controls */}
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      onClick={() => startTugOfWar('Sardor Ustoz (Frontend)', 1.2)}
                      className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-orange-500 rounded-lg text-xs font-semibold cursor-pointer text-white"
                    >
                      Oson (Sardor Mentor)
                    </button>
                    <button
                      onClick={() => startTugOfWar('Muhammadali Oripov', 2.3)}
                      className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-orange-500 rounded-lg text-xs font-semibold cursor-pointer text-white"
                    >
                      Oʻrta (Oripov Muhammadali)
                    </button>
                    <button
                      onClick={() => startTugOfWar('Temurbek Adhamov', 3.4)}
                      className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-orange-500 rounded-lg text-xs font-semibold cursor-pointer text-white"
                    >
                      Qiyin (Asoschi Temurbek)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MEMORY MATCH VIEW */}
      {activeGame === 'memory' && (
        <div className="flex flex-col items-center">
          <div className="text-center max-w-lg mb-4">
            <h2 className="text-xl font-bold flex items-center justify-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
              <Brain className="text-orange-500 animate-pulse" /> Kod-Xotira Akademiyasi
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              IT va dasturlash atamalarini uchrashuviga qarab juftlang. Butun juftlarni topsangiz +20K tanga yutasiz!
            </p>
          </div>

          <div className="flex justify-between w-full max-w-sm mb-4 text-xs font-mono text-zinc-400">
            <span>Urinishlar: <span className="text-white font-bold">{moves}</span></span>
            <span>Ochilganlar: <span className="text-white font-bold">{matchedCount} / 12</span></span>
          </div>

          {/* Memory grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 w-full max-w-sm">
            {memoryCards.map((card) => (
              <button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`aspect-square rounded-xl flex items-center justify-center font-bold text-xs cursor-pointer border transition-all duration-300 ${
                  card.isMatched
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                    : card.isFlipped
                    ? 'bg-zinc-800 border-orange-500 text-white transform rotate-y-180 scale-105'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-600 hover:border-zinc-700 hover:bg-zinc-800/80'
                }`}
              >
                {card.isFlipped || card.isMatched ? card.symbol : '❓'}
              </button>
            ))}
          </div>

          {/* Reset / Finished state */}
          <div className="mt-6">
            {isMemoryFinished ? (
              <div className="text-center">
                <p className="text-emerald-400 font-bold flex items-center gap-1.5 bg-emerald-950/40 border border-emerald-900/30 px-4 py-2 rounded-xl mb-4 text-sm">
                  <Trophy size={16} /> Tabriklaymiz! Siz hamma kartalarni moslashtirdingiz va 20,000 UZS yutdingiz!
                </p>
                <button
                  onClick={initMemoryGame}
                  className="px-4 py-2 bg-orange-600 text-black font-extrabold rounded-lg text-xs flex items-center gap-1.5 mx-auto cursor-pointer"
                >
                  <RotateCcw size={12} /> Qaytadan oʻynash
                </button>
              </div>
            ) : (
              <button
                onClick={initMemoryGame}
                className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 text-xs rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={12} /> Yangilash
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
