import React, { useState } from 'react';
import { ExternalLink, Sparkles, Megaphone, TicketPercent } from 'lucide-react';
import { AdCampaign } from '../types';

interface AdDisplayProps {
  ads: AdCampaign[];
  onInteract: (bonus: number) => void;
}

export const AdDisplay: React.FC<AdDisplayProps> = ({ ads, onInteract }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [claimedCampaigns, setClaimedCampaigns] = useState<string[]>([]);
  const currentAd = ads[currentIndex % ads.length];

  if (!currentAd) return null;

  const handleNextAd = () => {
    setCurrentIndex((prev) => (prev + 1) % ads.length);
  };

  const handleClaimReward = (campaignId: string) => {
    if (claimedCampaigns.includes(campaignId)) return;
    setClaimedCampaigns((prev) => [...prev, campaignId]);
    onInteract(15000); // Gives 15,000 UZS for checking the ad!
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg p-5 relative group" id={`ad-display-${currentAd.id}`}>
      {/* Absolute Badge */}
      <div className="absolute top-3 left-3 bg-red-600/90 text-white font-mono text-[9px] uppercase px-2 py-0.5 rounded tracking-widest flex items-center gap-1 z-10 animate-bounce">
        <Megaphone size={10} />
        Homiylik Reklamasi
      </div>

      <div className="absolute top-3 right-3 flex items-center gap-2">
        <span className="text-[10px] text-zinc-500 font-mono">
          {((currentIndex % ads.length) + 1)} / {ads.length}
        </span>
        <button
          onClick={handleNextAd}
          className="text-xs text-orange-400 hover:text-orange-300 font-semibold underline cursor-pointer"
        >
          Keyingisi
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Banner Image Placeholder */}
        <div className="md:col-span-4 relative rounded-xl overflow-hidden aspect-video md:aspect-[4/3] bg-zinc-900 border border-zinc-800">
          <img
            src={currentAd.image}
            alt={currentAd.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black.90 opacity-40" />
        </div>

        {/* Content */}
        <div className="md:col-span-8 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400 font-sans tracking-tight leading-snug">
              {currentAd.title}
            </h3>
            <p className="text-zinc-400 text-xs mt-1 leading-snug max-w-xl">
              {currentAd.subtitle}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href="https://najottedu.uz"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-zinc-900 text-white border border-zinc-800 rounded-lg text-xs font-semibold hover:border-zinc-700 hover:bg-zinc-800 transition-all flex items-center gap-1.5"
            >
              Ulanish <ExternalLink size={12} />
            </a>

            {!claimedCampaigns.includes(currentAd.id) ? (
              <button
                onClick={() => handleClaimReward(currentAd.id)}
                className="px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-500 text-black font-semibold rounded-lg text-xs hover:opacity-90 transition-all flex items-center gap-1.5 shadow-[0_0_10px_rgba(249,115,22,0.2)]"
              >
                <Sparkles size={12} /> Reklamani ko'rib +15K olish
              </button>
            ) : (
              <span className="text-emerald-400 text-xs flex items-center gap-1 font-medium bg-emerald-950/40 border border-emerald-900/30 px-3 py-1.5 rounded-lg">
                <TicketPercent size={12} className="text-emerald-400 animate-pulse" /> +15,000 UZS mukofot olindi!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
