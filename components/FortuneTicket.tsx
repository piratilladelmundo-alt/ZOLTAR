import React from 'react';
import { FortuneResult } from '../types';
import { ShoppingCart } from 'lucide-react';

interface FortuneTicketProps {
  fortune: FortuneResult;
  userName: string;
  onClose: () => void;
  texts: any;
}

const FortuneTicket: React.FC<FortuneTicketProps> = ({ fortune, userName, onClose, texts }) => {
  const amazonLink = "https://www.amazon.es/Mini-Zoltar-Speaks-Miniature-Editions/dp/0762464852/";

  const getTypeMessage = (type: string) => {
    switch (type) {
        case 'GRANTED': return texts.ticketGranted;
        case 'DENIED': return texts.ticketDenied;
        default: return texts.ticketMysterious;
    }
  };

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
      {/* Ticket Container */}
      <div className="relative bg-[#fffcf2] text-black w-full max-w-sm p-1 shadow-[0_0_50px_rgba(255,255,255,0.2)] transform rotate-1 animate-float">
        
        {/* Decorative Border */}
        <div className="border-4 border-double border-black p-6 h-full flex flex-col items-center justify-between min-h-[550px] bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')]">
          
          {/* Header */}
          <div className="text-center border-b-2 border-black pb-4 w-full">
            <h2 className="font-[Rye] text-4xl uppercase tracking-tighter mb-1">Zoltar</h2>
            <p className="font-[Cinzel] text-xs uppercase tracking-[0.3em] font-bold">Fortune Teller</p>
          </div>

          {/* Body */}
          <div className="flex-grow flex flex-col items-center justify-center py-6 text-center space-y-4">
            <p className="font-[Cinzel] text-sm italic text-gray-600">{texts.ticketTo}: {userName}</p>
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white mb-2">
              <span className="text-xl">★</span>
            </div>
            <p className="font-[Cinzel] font-bold text-xl leading-relaxed px-2 uppercase">
              "{fortune.message}"
            </p>
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white mt-2">
              <span className="text-xl">★</span>
            </div>
            <p className="font-[Cinzel] text-xs text-gray-500 mt-4 uppercase">
              {getTypeMessage(fortune.type)}
            </p>
          </div>

          {/* Footer / CTA */}
          <div className="w-full border-t-2 border-black pt-4 flex flex-col items-center space-y-4">
            <p className="font-[Cinzel] text-[10px] uppercase text-center text-gray-600">
              {texts.ticketEmailSent}
            </p>
            
            <a 
              href={amazonLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full group cursor-pointer hover:opacity-95 transition-all"
            >
              <div className="bg-yellow-500 border-2 border-black p-3 shadow-[4px_4px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all">
                <ShoppingCart className="w-5 h-5 text-black" />
                <div className="flex flex-col items-start leading-none">
                  <span className="font-[Rye] text-sm uppercase tracking-wider">{texts.buyZoltar}</span>
                  <span className="font-sans text-[9px] font-bold tracking-widest opacity-80">{texts.viewAmazon}</span>
                </div>
              </div>
            </a>

            <button 
              onClick={onClose}
              className="mt-2 text-xs underline font-[Cinzel] uppercase hover:text-red-700 p-2"
            >
              {texts.closeTicket}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FortuneTicket;