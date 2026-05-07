
"use client"

import React from 'react';
import { CHANNELS } from '@/lib/mock-data';
import { 
  Plus, 
  MessageSquare, 
  Camera, 
  Globe, 
  ArrowUpRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap: Record<string, any> = {
  whatsapp: MessageSquare,
  instagram: Camera,
  web: Globe,
};

export default function ChannelsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Canais de Integração</h1>
          <p className="text-slate-500 mt-1">Conecte seus agentes às plataformas onde seus clientes estão.</p>
        </div>
        <button className="bg-brand-green text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-brand-dark transition-all shadow-lg shadow-brand-green/20">
          <Plus size={20} />
          Novo Canal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CHANNELS.map((channel, i) => {
          const Icon = iconMap[channel.icon] || Globe;
          return (
            <motion.div
              key={channel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-soft border border-slate-50 flex flex-col justify-between"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 shadow-sm border border-slate-100">
                  <Icon size={28} />
                </div>
                <span className="px-3 py-1 bg-brand-green/10 text-brand-green text-[10px] font-black uppercase tracking-tighter rounded-full border border-brand-green/20">
                  Conectado
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">{channel.name}</h3>
                <p className="text-sm text-slate-400 mt-1">Status operacional normal</p>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-1 text-slate-400">
                  <ShieldCheck size={14} />
                  <span className="text-[10px] font-bold">SSL Seguro</span>
                </div>
                <button className="flex items-center gap-1 text-sm font-bold text-brand-green hover:underline">
                  Configurar
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          );
        })}

        <div className="border-2 border-dashed border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center text-center group hover:border-brand-green hover:bg-brand-green/[0.02] transition-all cursor-pointer">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-brand-green group-hover:bg-brand-green/10 transition-all mb-4">
            <Zap size={28} />
          </div>
          <h4 className="font-bold text-slate-400 group-hover:text-slate-900">Adicionar Canal</h4>
          <p className="text-xs text-slate-300 mt-1 max-w-[150px]">Facebook Messenger, Telegram ou API Customizada</p>
        </div>
      </div>
    </div>
  );
}
