
import React, { useState } from 'react';
import { db } from '../services/db';

interface LoginProps {
  onLogin: (user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isSignup) {
      if (!name || !email) return setError('All fields are required');
      const user = await db.signup({ name, email, role: 'student' });
      onLogin(user);
    } else {
      const user = await db.login(email);
      if (user) {
        onLogin(user);
      } else {
        setError('Account not found in our prestige records.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-6 animate-in zoom-in duration-500">
      <div className="bg-slate-900 w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden border border-slate-800">
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 py-16 px-10 text-center">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-yellow-500 font-black text-3xl mx-auto mb-6 shadow-xl">E</div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">{isSignup ? 'Begin Legacy' : 'Welcome Back'}</h2>
          <p className="text-slate-900/70 font-bold text-xs uppercase tracking-widest mt-2">{isSignup ? 'Secure your exclusive access' : 'Enter the professional portal'}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-8 bg-slate-900">
          {error && <p className="bg-red-500/10 text-red-400 p-4 rounded-xl text-xs text-center font-bold border border-red-500/20">{error}</p>}
          
          {isSignup && (
            <div>
              <label className="block text-[10px] font-black text-yellow-500 uppercase tracking-[0.2em] mb-3 ml-1">Full Legal Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: John Harrison" 
                className="w-full px-6 py-4 rounded-2xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
              />
            </div>
          )}
          
          <div>
            <label className="block text-[10px] font-black text-yellow-500 uppercase tracking-[0.2em] mb-3 ml-1">Business Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com" 
              className="w-full px-6 py-4 rounded-2xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-yellow-500 text-slate-900 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/10 hover:-translate-y-1"
          >
            {isSignup ? 'Create Master Account' : 'Authenticate Access'}
          </button>
          
          <div className="text-center">
            <button 
                type="button"
                onClick={() => setIsSignup(!isSignup)}
                className="text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-yellow-500 transition-colors"
            >
              {isSignup ? 'Member already? Authenticate' : 'New Prospect? Register Interest'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
