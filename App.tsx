import React, { useState, useEffect, useRef } from 'react';
import { AppState, UserData, FortuneResult, LanguageCode } from './types';
import ZoltarCabinet from './components/ZoltarCabinet';
import WishForm from './components/WishForm';
import FortuneTicket from './components/FortuneTicket';
import { generateZoltarPrediction } from './services/zoltarService';
import { Sparkles, Music2, VolumeX, ShoppingCart } from 'lucide-react';
import { translations } from './translations';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [fortune, setFortune] = useState<FortuneResult | null>(null);
  const [muted, setMuted] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>('es');
  const audioRef = useRef<HTMLAudioElement>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const t = translations[language];

  // Mysterious background music
  const MUSIC_URL = "https://cdn.pixabay.com/download/audio/2022/10/05/audio_663364df22.mp3?filename=dark-mystery-trailer-116062.mp3"; 

  // Gloomy Amusement Park Background
  // Source: Unsplash (Moody fairground night)
  const BACKGROUND_URL = "https://images.unsplash.com/photo-1596263576926-78711e61284d?q=80&w=2070&auto=format&fit=crop";

  useEffect(() => {
    if (audioRef.current) {
      if (muted) {
        audioRef.current.pause();
      } else if (hasInteracted) {
        audioRef.current.volume = 0.4;
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Audio play prevented:", error);
          });
        }
      }
    }
  }, [muted, hasInteracted]);

  const handleInteraction = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  const handleCoinInsert = () => {
    handleInteraction();
    setAppState(AppState.IDLE); 
    // Small delay is handled by the cabinet animation now
    setAppState(AppState.INPUT);
  };

  const handleFormSubmit = async (data: UserData) => {
    handleInteraction();
    setUserData(data);
    setAppState(AppState.PROCESSING);

    // Generate fortune via Gemini
    const result = await generateZoltarPrediction(data.name, data.wish, language);
    setFortune(result);

    // Simulate "Processing" time for animation
    setTimeout(() => {
        setAppState(AppState.RESULT);
        // Simulate Email Send
        triggerEmailSimulation(data);
    }, 4000);
  };

  const triggerEmailSimulation = (data: UserData) => {
    console.log(`[SIMULATION] Sending email to user: ${data.email}`);
    console.log(`[SIMULATION] Sending copy (CC) to admin: josemaria101@yahoo.es`);
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setUserData(null);
    setFortune(null);
  };

  return (
    <div 
      className="min-h-screen bg-[#050505] text-amber-500 font-sans relative overflow-hidden flex flex-col"
      onClick={handleInteraction} // Capture any click to start audio
    >
      <audio ref={audioRef} src={MUSIC_URL} loop />

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Main Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 grayscale-[50%]"
          style={{ backgroundImage: `url('${BACKGROUND_URL}')` }}
        ></div>
        
        {/* Dark Overlays for Readability and Gloom */}
        <div className="absolute inset-0 bg-black/70 bg-gradient-to-b from-black/90 via-transparent to-black/90"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-black"></div>
        
        {/* Fog/Mist effects */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent opacity-80"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 flex flex-col md:flex-row justify-between items-center w-full max-w-6xl mx-auto gap-4">
        <div className="flex items-center gap-2">
            <Sparkles className="text-yellow-500 w-6 h-6 animate-spin-slow" />
            <h1 className="text-2xl md:text-4xl font-[Rye] tracking-wider bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600 bg-clip-text text-transparent drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            Zoltarmachine.es
            </h1>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="bg-black/50 text-amber-500 border border-amber-900/50 rounded px-2 py-1 text-sm font-[Cinzel] focus:outline-none focus:border-amber-500 hover:bg-black/70 transition-colors"
          >
            <option value="es">🇪🇸 ES</option>
            <option value="en">🇺🇸 EN</option>
            <option value="fr">🇫🇷 FR</option>
            <option value="it">🇮🇹 IT</option>
            <option value="zh">🇨🇳 ZH</option>
            <option value="ru">🇷🇺 RU</option>
          </select>

          {/* Mute toggle */}
          <button 
            onClick={(e) => { e.stopPropagation(); setMuted(!muted); }}
            className="text-amber-800 hover:text-amber-500 transition-colors z-50 bg-black/50 p-2 rounded-full border border-amber-900/50"
            title={muted ? t.unmute : t.mute}
          >
            {muted ? <VolumeX size={20} /> : <Music2 size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow relative z-10 flex flex-col items-center justify-center p-4 pb-12">
        
        {/* The Machine */}
        <ZoltarCabinet 
            state={appState} 
            onCoinInsert={handleCoinInsert}
            texts={t}
        />

        {/* Overlays */}
        {appState === AppState.INPUT && (
          <WishForm 
            onSubmit={handleFormSubmit} 
            onCancel={() => setAppState(AppState.IDLE)} 
            texts={t}
          />
        )}

        {appState === AppState.RESULT && fortune && userData && (
          <FortuneTicket 
            fortune={fortune} 
            userName={userData.name}
            onClose={handleReset} 
            texts={t}
          />
        )}

      </main>

      {/* Toast Notification for Email */}
      {showToast && (
        <div className="fixed top-24 right-4 z-50 bg-green-900/90 border border-green-500 text-green-100 px-6 py-4 rounded shadow-[0_0_20px_rgba(0,255,0,0.2)] animate-float flex flex-col max-w-xs">
          <strong className="font-[Cinzel] text-lg mb-1">{t.toastTitle}</strong>
          <span className="text-sm opacity-80">{t.toastBody}</span>
          <div className="mt-2 text-[10px] text-green-300">
             {t.toastSim}
          </div>
        </div>
      )}

      {/* Footer / Affiliate */}
      <footer className="relative z-10 text-center py-8 bg-black/80 w-full mt-auto border-t border-amber-900/30 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center gap-4">
          
          {/* Prominent CTA */}
          <a 
              href="https://www.amazon.es/Mini-Zoltar-Speaks-Miniature-Editions/dp/0762464852/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 bg-gradient-to-b from-amber-600 to-amber-800 text-white px-8 py-3 rounded-full font-[Rye] text-lg tracking-wider hover:from-amber-500 hover:to-amber-700 transition-all shadow-[0_0_15px_rgba(217,119,6,0.5)] hover:shadow-[0_0_25px_rgba(217,119,6,0.8)] hover:-translate-y-1"
          >
              <ShoppingCart className="w-5 h-5 text-yellow-200" />
              <span>{t.footerBuy}</span>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
          </a>

          <p className="text-amber-900/60 text-xs font-[Cinzel] mt-4">
            Zoltarmachine.es &copy; {new Date().getFullYear()} | {t.copyright}
          </p>
        </div>
      </footer>

    </div>
  );
};

export default App;