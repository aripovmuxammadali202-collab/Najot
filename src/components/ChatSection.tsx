import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, HelpCircle, CheckCheck } from 'lucide-react';
import { Message } from '../types';

interface ChatSectionProps {
  messages: Message[];
  onSendMessage: (msg: Omit<Message, 'id' | 'timestamp'>) => void;
  userAvatar: string;
}

export const ChatSection: React.FC<ChatSectionProps> = ({ messages, onSendMessage, userAvatar }) => {
  const [inputText, setInputText] = useState('');
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUser]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Send user message
    onSendMessage({
      sender: 'Siz (Talaba)',
      text: inputText,
      isUser: true,
      avatar: userAvatar
    });

    const userText = inputText.toLowerCase();
    setInputText('');

    // Pre-programmed automated smart offline replies from Najot Ta'lim founders/mentors!
    setTypingUser('Temurbek Adhamov');
    
    setTimeout(() => {
      let replyText = 'Ajoyib fikr! Bilim olishdan aslo toʻxtamang. Najot Taʼlim eshigi siz kabi intiluvchan yoshlar uchun hamisha ochiq!';
      let responder = 'Temurbek Adhamov';
      let avatar = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face';

      if (userText.includes('kitob') || userText.includes('book') || userText.includes('oqish')) {
        replyText = 'Kitoblarimiz intellektual zaxiramizdir! Sahifalar orasidagi test mantiqlarni yechib, virtual balansingizni koʻpaytib boring.';
        responder = 'Muhammadali Oripov';
        avatar = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face';
      } else if (userText.includes('dasturlash') || userText.includes('it') || userText.includes('react') || userText.includes('python')) {
        replyText = 'React va Python boʻlimidagi Premium IT kitoblarini koʻrib chiqdingizmi? U yerdagi real loyihalar kodlari kelajakda portfoliongizga juda mos keladi!';
        responder = 'Ustoz Sardor (Frontend)';
        avatar = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face';
      } else if (userText.includes('pul') || userText.includes('coin') || userText.includes('balans') || userText.includes('tanga')) {
        replyText = 'Virtual balans orqali siz premium darsliklarni sarmoyasiz sotib olishingiz mumkin! Buning uchun darsliklarni oʻqing yoki oʻyinlar oʻynang.';
        responder = 'Admin Bot';
        avatar = 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face';
      } else if (userText.includes('salom') || userText.includes('assalom') || userText.includes('hello')) {
        replyText = 'Vaalaykum assalom! Kodingiz oson, vaqtingiz unumli boʻlsin. Qanday savolingiz bor?';
        responder = 'Najot Taʼlim Koʻmakchi';
        avatar = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face';
      }

      onSendMessage({
        sender: responder,
        text: replyText,
        isUser: false,
        avatar
      });

      setTypingUser(null);
    }, 1200);
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-col h-[500px]" id="chat-section-widget">
      {/* Top Header info */}
      <div className="p-4 border-b border-zinc-900 bg-zinc-900/40 flex items-center justify-between rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-zinc-950" />
            <div className="w-9 h-9 rounded-full bg-orange-600/30 flex items-center justify-center font-bold text-orange-400">
              💬
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold font-sans text-white">Najot Taʼlim Forum muloqoti</h3>
            <p className="text-[10px] text-zinc-500 font-mono">100% Offline Ishonchli Aloqa</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono bg-zinc-900 px-2 py-1 rounded">
          <Sparkles size={11} className="text-orange-500 animate-pulse" />
          Tezkor offline javoblar faollashtirilgan
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 max-w-[85%] ${
              msg.isUser ? 'ml-auto flex-row-reverse' : ''
            }`}
          >
            <img
              src={msg.avatar}
              alt={msg.sender}
              className="w-8 h-8 rounded-full border border-zinc-800 object-cover bg-zinc-900"
              referrerPolicy="no-referrer"
            />
            
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold text-zinc-400">{msg.sender}</span>
                <span className="text-[9px] font-mono text-zinc-600">{msg.timestamp}</span>
              </div>

              <div
                className={`p-3 rounded-xl text-xs leading-relaxed ${
                  msg.isUser
                    ? 'bg-orange-600 text-black font-medium shadow-[0_0_10px_rgba(249,115,22,0.15)] rounded-tr-none'
                    : 'bg-zinc-900 text-zinc-100 border border-zinc-850 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {typingUser && (
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono animate-pulse">
            <span className="h-1.5 w-1.5 bg-orange-500 rounded-full animate-bounce delay-75" />
            <span className="h-1.5 w-1.5 bg-orange-500 rounded-full animate-bounce delay-150" />
            <span className="h-1.5 w-1.5 bg-orange-500 rounded-full animate-bounce delay-200" />
            {typingUser} yozmoqda...
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggested Fast Questions */}
      <div className="p-3 bg-zinc-950/80 border-t border-zinc-900/60 flex flex-wrap gap-1.5">
        <button
          onClick={() => setInputText("Assalomu alaykum ustoz")}
          className="text-[9px] px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded cursor-pointer"
        >
          Salomlashish
        </button>
        <button
          onClick={() => setInputText("Virtual hamyondagi tangalarni qanday ishlatsam bo'ladi?")}
          className="text-[9px] px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded cursor-pointer"
        >
          Tangalar nima?
        </button>
        <button
          onClick={() => setInputText("Dasturlash darsliklari haqida ma'lumot bering")}
          className="text-[9px] px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded cursor-pointer"
        >
          IT darsliklari
        </button>
      </div>

      {/* Inputs Form */}
      <form onSubmit={handleSend} className="p-3 border-t border-zinc-900 flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Najot Ta'lim taqdimoti haqida xabar qoldiring..."
          className="flex-1 bg-zinc-900 border border-zinc-800 focus:border-orange-500 text-xs rounded-xl px-4 py-2 text-white focus:outline-none"
        />
        <button
          type="submit"
          className="bg-orange-600 hover:bg-orange-700 active:scale-95 text-black p-2 rounded-xl transition-all flex items-center justify-center cursor-pointer"
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
};
