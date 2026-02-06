
import React, { useState } from 'react';
import { ICONS } from '../constants';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple password for demo
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-900 to-sky-950 relative overflow-hidden p-6">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-sky-500/10 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-md animate-in fade-in zoom-in duration-700">
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-12 rounded-[3rem] shadow-2xl relative">
          <div className="flex flex-col items-center mb-10">
            <div className="w-24 h-24 bg-gradient-to-tr from-emerald-400 to-sky-400 rounded-[2rem] flex flex-col items-center justify-center text-white shadow-2xl shadow-emerald-500/20 mb-6 relative group overflow-hidden">
               <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               {ICONS.Ship}
               <div className="flex gap-1 mt-1">
                 {ICONS.Dog}
                 {ICONS.Cat}
               </div>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase text-center leading-none mb-2">L'Arche de Noé</h1>
            <p className="text-emerald-300/80 text-[10px] uppercase font-bold tracking-[0.2em]">Gestion Vétérinaire Premium</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-emerald-300/60 uppercase tracking-widest ml-4">Clé d'accès sécurisée</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className={`w-full px-8 py-5 bg-white/5 border-2 ${error ? 'border-rose-500/50' : 'border-white/10'} rounded-[2rem] text-white text-center text-xl tracking-[0.5em] focus:border-emerald-400 focus:bg-white/10 outline-none transition-all placeholder:text-white/20`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-[2rem] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 group"
            >
              Déverrouiller l'arche
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </form>

          {error && (
            <p className="absolute bottom-6 left-0 right-0 text-center text-rose-400 text-xs font-bold animate-bounce uppercase tracking-tighter">
              Clé d'accès incorrecte
            </p>
          )}
        </div>
        
        <p className="text-center text-white/30 text-[10px] mt-8 uppercase font-bold tracking-widest">
          Propulsé par L'Arche de Noé &copy; 2024
        </p>
      </div>
    </div>
  );
};

export default Login;
