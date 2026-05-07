
"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bot, Lock, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock login
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-green rounded-2xl text-white mb-6 shadow-xl shadow-brand-green/30">
            <Bot size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">VerAgents</h1>
          <p className="text-slate-500 mt-2">Plataforma interna de agentes de IA</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-premium border border-slate-100">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 ml-1">Email Corporativo</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.nome@vergroup.com"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-brand-green text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-brand-dark transition-all shadow-lg shadow-brand-green/20"
            >
              Entrar na Plataforma
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-400 italic">
              Acesso restrito para colaboradores do grupo.
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-8 grayscale opacity-50">
          <span className="text-xs font-bold tracking-widest text-slate-400">VERGROUP</span>
          <span className="text-xs font-bold tracking-widest text-slate-400">VERADS</span>
          <span className="text-xs font-bold tracking-widest text-slate-400">NOVI</span>
        </div>
      </motion.div>
    </div>
  );
}
