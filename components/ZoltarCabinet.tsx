import React, { useState } from 'react';
import { AppState } from '../types';

interface ZoltarCabinetProps {
  state: AppState;
  onCoinInsert: () => void;
  texts: any;
}

const ZoltarCabinet: React.FC<ZoltarCabinetProps> = ({ state, onCoinInsert, texts }) => {
  const isProcessing = state === AppState.PROCESSING;
  const isIdle = state === AppState.IDLE;
  const [isDroppingCoin, setIsDroppingCoin] = useState(false);

  // The image of the Mini Zoltar (Hyper-realistic / Product representation)
  const zoltarImage = "https://m.media-amazon.com/images/I/71rPAk-gGCS._AC_SL1500_.jpg";

  const handleInsertClick = () => {
    if (isDroppingCoin || !isIdle) return;
    
    setIsDroppingCoin(true);
    // Wait for animation to finish before changing app state
    setTimeout(() => {
        setIsDroppingCoin(false);
        onCoinInsert();
    }, 1200);
  };

  return (
    <div className={`relative w-full max-w-md mx-auto aspect-[3/5] md:aspect-[3/4] transition-transform duration-100 ${isProcessing ? 'animate-vibrate' : ''}`}>
      
      {/* Cabinet Top Ornament */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-[#2a1b15] rounded-t-full border-4 border-[#b48c36] z-10 flex items-center justify-center shadow-lg">
        <div className="w-20 h-20 bg-[#2a1b15] rounded-full border-4 border-[#b48c36] flex items-center justify-center -mt-8 shadow-inner">
           <span className="text-3xl font-[Rye] text-[#b48c36] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Z</span>
        </div>
      </div>

      {/* Main Box Structure */}
      <div className="w-full h-full bg-[#1a0f0a] border-[12px] border-[#4a2c1d] rounded-lg relative overflow-hidden shadow-[0_0_80px_rgba(251,191,36,0.1)]">
        
        {/* Inner Gold Frame */}
        <div className="absolute inset-0 border-4 border-[#b48c36] pointer-events-none z-20"></div>

        {/* Interior Background */}
        <div className="absolute inset-0 bg-black z-0">
            {/* The Zoltar Image */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-black">
                <img 
                    src={zoltarImage} 
                    alt="Zoltar Fortune Teller" 
                    className={`w-full h-full object-cover object-top transition-all duration-1000 ${isProcessing ? 'scale-105 brightness-110' : 'scale-100 brightness-100'} opacity-100`}
                />
            </div>
            
            {/* Dark overlay for mystery - Adjusted to show face better */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10"></div>
        </div>
        
        {/* Crystal Ball Effect Overlay (CSS over the image) */}
        {isProcessing && (
             <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-16 w-32 h-32 bg-purple-500 rounded-full blur-[60px] mix-blend-screen opacity-70 animate-pulse z-10"></div>
        )}

        {/* Glass Reflection */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-30"></div>
        <div className="absolute top-10 right-10 w-24 h-64 bg-white/5 skew-x-12 blur-md z-30 opacity-20"></div>

      </div>

      {/* Controls Area (Bottom of Cabinet) */}
      <div className="absolute -bottom-16 left-4 right-4 h-32 bg-[#1a0b0b] border-x-4 border-b-4 border-[#b48c36] rounded-b-lg flex flex-col items-center justify-center shadow-2xl z-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]">
         
         <div className="w-full flex justify-between items-center px-6 pt-2 h-full pb-4">
            <div className="flex flex-col items-center justify-center h-full gap-2 opacity-50">
                <div className="w-12 h-1 bg-black"></div>
                <div className="w-3 h-12 bg-black border border-[#b48c36] rounded-sm bg-gradient-to-b from-gray-800 to-black"></div>
            </div>

            {/* Interaction Button / Coin Slot */}
            <div className="flex-grow flex justify-center items-center relative">
                {isIdle ? (
                    <div 
                        onClick={handleInsertClick}
                        className="group relative cursor-pointer flex flex-col items-center"
                        title={texts.insertCoin}
                    >
                        {/* Red Coin Slot Button Thing */}
                        <div className="w-16 h-20 bg-gradient-to-b from-red-900 to-red-950 border-4 border-[#b48c36] rounded shadow-[0_4px_0_#450a0a] group-active:translate-y-1 group-active:shadow-none transition-all flex flex-col items-center justify-center relative overflow-visible z-20">
                             <div className="w-2 h-8 bg-black rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,1)] border border-red-900/50"></div>
                             <span className="mt-1 font-[Rye] text-[8px] text-[#fcd34d] uppercase tracking-widest leading-none text-center px-1">{texts.insertCoin}</span>
                        </div>

                        {/* Animated Coin */}
                        {isDroppingCoin && (
                             <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-12 h-12 bg-yellow-500 rounded-full border-4 border-yellow-700 shadow-xl flex items-center justify-center animate-coin-drop z-50 pointer-events-none">
                                <div className="w-8 h-8 rounded-full border border-yellow-600 flex items-center justify-center">
                                    <span className="text-yellow-800 font-[Rye] font-bold text-lg">$</span>
                                </div>
                             </div>
                        )}
                        
                        {/* Prompt Text below */}
                        {!isDroppingCoin && (
                            <span className="absolute -bottom-6 font-[Rye] text-[#b48c36] text-xs uppercase animate-pulse whitespace-nowrap drop-shadow-md">
                                {texts.insertCoin}
                            </span>
                        )}
                    </div>
                ) : isProcessing ? (
                    <div className="text-yellow-400 font-[Rye] animate-flicker text-center leading-tight text-sm whitespace-pre-line">
                    {texts.processing}
                    </div>
                ) : (
                    <div className="text-yellow-600/50 text-xs uppercase font-bold text-center border-2 border-yellow-900/30 p-2 rounded whitespace-pre-line">
                    {texts.sealed}
                    </div>
                )}
            </div>

            <div className="flex flex-col items-center justify-center h-full gap-2 opacity-50">
                <div className="w-12 h-1 bg-black"></div>
                <div className="w-8 h-8 rounded-full border-2 border-[#b48c36] bg-black/50 shadow-inner"></div>
            </div>
         </div>

      </div>
    </div>
  );
};

export default ZoltarCabinet;