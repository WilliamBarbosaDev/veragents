
"use client"

import React, { useState } from 'react';
import { 
  Code2, 
  Palette, 
  Monitor, 
  MessageCircle, 
  Copy, 
  Check,
  Smartphone,
  Eye
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function WidgetsPage() {
  const [copied, setCopied] = useState(false);
  const [primaryColor, setPrimaryColor] = useState('#00A859');
  
  const embedCode = `<script src="https://cdn.veragents.com/widget.js" async></script>
<script>
  window.VerAgents = {
    agentId: 'AGENT_ID_HERE',
    theme: {
      primaryColor: '${primaryColor}',
      position: 'right'
    }
  };
</script>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Widget Web</h1>
          <p className="text-slate-500 mt-1">Personalize e instale o chat flutuante no seu site.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Configuration */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-soft border border-slate-50 space-y-8">
            <div className="flex items-center gap-3 mb-2">
              <Palette className="text-brand-green" size={20} />
              <h3 className="font-bold text-slate-900">Personalização Visual</h3>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 block">Cor Principal</label>
              <div className="flex items-center gap-4">
                <input 
                  type="color" 
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-12 h-12 rounded-xl border-none cursor-pointer" 
                />
                <input 
                  type="text" 
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-mono text-sm"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 block">Posição</label>
              <div className="grid grid-cols-2 gap-4">
                <button className="py-3 bg-brand-green text-white rounded-xl font-bold text-sm">Direita</button>
                <button className="py-3 bg-slate-50 text-slate-500 border border-slate-100 rounded-xl font-bold text-sm">Esquerda</button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 block">Texto de Saudação</label>
              <input 
                type="text" 
                placeholder="Olá! Como podemos ajudar hoje?"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-green"
              />
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className="flex items-center gap-3">
                <Code2 className="text-brand-neon" size={20} />
                <h3 className="font-bold text-white">Código de Instalação</h3>
              </div>
              <button 
                onClick={copyToClipboard}
                className="p-2 text-slate-400 hover:text-white transition-colors"
              >
                {copied ? <Check size={20} className="text-brand-neon" /> : <Copy size={20} />}
              </button>
            </div>
            
            <pre className="text-xs text-slate-300 font-mono bg-slate-800/50 p-6 rounded-2xl overflow-x-auto relative z-10 border border-white/5">
              {embedCode}
            </pre>

            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-brand-green/20 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Preview */}
        <div className="bg-slate-100 rounded-[3rem] p-4 border-8 border-white shadow-premium flex flex-col items-center justify-center min-h-[600px] relative overflow-hidden">
          <div className="absolute top-8 flex gap-4">
            <button className="p-2 bg-white rounded-lg shadow-sm text-slate-900"><Monitor size={18} /></button>
            <button className="p-2 text-slate-400"><Smartphone size={18} /></button>
          </div>

          <div className="text-center space-y-4 mb-12">
            <Eye className="mx-auto text-slate-300" size={48} />
            <h4 className="font-bold text-slate-400">Preview do Widget</h4>
            <p className="text-xs text-slate-400 max-w-[200px]">Visualize como o chat aparecerá no seu site em tempo real.</p>
          </div>

          {/* Floating Widget Mock */}
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute bottom-10 right-10 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white"
            style={{ backgroundColor: primaryColor }}
          >
            <MessageCircle size={32} />
          </motion.div>

          <div className="absolute bottom-32 right-10 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
            <div className="p-4 flex items-center gap-3 text-white" style={{ backgroundColor: primaryColor }}>
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <MessageCircle size={18} />
              </div>
              <span className="font-bold text-sm">Suporte VerAgents</span>
            </div>
            <div className="p-6">
              <div className="bg-slate-50 p-3 rounded-xl rounded-tl-none text-xs text-slate-600 mb-4">
                Olá! Como posso ajudar você hoje?
              </div>
              <div className="h-8 bg-slate-50 rounded-xl border border-slate-100 flex items-center px-3">
                <span className="text-[10px] text-slate-300">Digite sua mensagem...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
