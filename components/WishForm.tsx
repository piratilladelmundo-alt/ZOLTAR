import React, { useState } from 'react';
import { UserData } from '../types';

interface WishFormProps {
  onSubmit: (data: UserData) => void;
  onCancel: () => void;
  texts: any;
}

const WishForm: React.FC<WishFormProps> = ({ onSubmit, onCancel, texts }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [wish, setWish] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !wish.trim()) {
      setError(texts.errorEmpty);
      return;
    }
    if (!email.includes('@')) {
      setError(texts.errorEmail);
      return;
    }
    onSubmit({ name, email, wish });
  };

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-all duration-500">
      <div className="w-full max-w-md bg-zinc-900 border-2 border-amber-600/50 p-8 rounded-lg shadow-[0_0_30px_rgba(180,83,9,0.3)] relative">
        <button 
          onClick={onCancel}
          className="absolute top-2 right-4 text-amber-700 hover:text-amber-500 text-2xl font-bold"
        >
          &times;
        </button>
        
        <h2 className="text-3xl font-[Rye] text-amber-500 text-center mb-6 tracking-widest uppercase text-shadow">
          {texts.formTitle}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4 font-[Cinzel]">
          <div>
            <label htmlFor="name" className="block text-amber-700 mb-1 text-xs tracking-widest uppercase">{texts.formName}</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black border-b-2 border-amber-800 text-amber-100 p-2 focus:outline-none focus:border-amber-500 placeholder-amber-900/50 transition-colors text-center"
              placeholder={texts.placeholderName}
              autoComplete="off"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-amber-700 mb-1 text-xs tracking-widest uppercase">{texts.formEmail}</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border-b-2 border-amber-800 text-amber-100 p-2 focus:outline-none focus:border-amber-500 placeholder-amber-900/50 transition-colors text-center"
              placeholder="email@example.com"
              autoComplete="off"
            />
          </div>

          <div>
            <label htmlFor="wish" className="block text-amber-700 mb-1 text-xs tracking-widest uppercase">{texts.formWish}</label>
            <textarea
              id="wish"
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              className="w-full bg-black border-2 border-amber-900/50 text-amber-100 p-3 focus:outline-none focus:border-amber-500 placeholder-amber-900/50 transition-colors text-center min-h-[100px] resize-none"
              placeholder={texts.placeholderWish}
            />
          </div>

          {error && (
            <p className="text-red-500 text-xs text-center tracking-widest animate-pulse">{error}</p>
          )}

          <div className="pt-2 flex justify-center">
            <button
              type="submit"
              className="bg-amber-900/40 hover:bg-amber-800/60 text-amber-200 border border-amber-600 px-8 py-2 rounded-sm uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:scale-105"
            >
              {texts.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WishForm;