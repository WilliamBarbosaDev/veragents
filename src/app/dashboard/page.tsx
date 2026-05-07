
"use client"

import React from 'react';
import { 
  Users, 
  MessageCircle, 
  Cpu, 
  Zap, 
  TrendingUp,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Total Conversas', value: '12,482', icon: MessageCircle, trend: '+12%', color: 'text-blue-600' },
  { label: 'Agentes Ativos', value: '14', icon: Cpu, trend: 'Estável', color: 'text-brand-green' },
  { label: 'Canais Conectados', value: '8', icon: Zap, trend: '+2', color: 'text-amber-500' },
  { label: 'Consumo Tokens', value: '842k', icon: TrendingUp, trend: '-5%', color: 'text-purple-600' },
];

const activity = [
  { id: 1, agent: 'Atendente VERGROUP', event: 'Nova conversa iniciada', time: '2 min atrás', user: 'João Silva' },
  { id: 2, agent: 'Suporte VerAds', event: 'Atendimento finalizado', time: '15 min atrás', user: 'Maria Oliveira' },
  { id: 3, agent: 'Vendedor Novi', event: 'Lead qualificado', time: '1h atrás', user: 'Carlos Souza' },
  { id: 4, agent: 'Atendente VERGROUP', event: 'Erro de API OpenAI', time: '2h atrás', user: 'Sistema', type: 'error' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Bem-vindo ao centro de comando dos seus agentes de IA.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-soft border border-slate-50 flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={stat.color + " p-3 bg-slate-50 rounded-2xl"}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">
                {stat.trend}
              </span>
            </div>
            <span className="text-slate-500 text-sm font-medium">{stat.label}</span>
            <span className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-soft border border-slate-50 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Atividade Recente</h3>
            <button className="text-sm text-brand-green font-semibold">Ver tudo</button>
          </div>
          <div className="divide-y divide-slate-50">
            {activity.map((item) => (
              <div key={item.id} className="p-6 flex items-center gap-4 hover:bg-slate-50 transition-all cursor-pointer">
                <div className={item.type === 'error' ? "w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500" : "w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400"}>
                  <Clock size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900">{item.agent}</p>
                    <span className="text-xs text-slate-400">{item.time}</span>
                  </div>
                  <p className="text-sm text-slate-500">{item.event} • <span className="font-medium text-slate-700">{item.user}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-brand-green to-brand-dark rounded-3xl p-8 text-white shadow-xl shadow-brand-green/20 relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Status do Sistema</h3>
            <p className="text-brand-neon text-sm font-medium flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-neon rounded-full animate-pulse" />
              Todos os sistemas operacionais
            </p>
          </div>
          
          <div className="mt-10 space-y-4 relative z-10">
            <div className="flex items-center justify-between text-sm">
              <span className="opacity-80">OpenAI API</span>
              <span className="font-bold">99.9%</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full">
              <div className="bg-brand-neon w-[99.9%] h-full rounded-full" />
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="opacity-80">Database Latency</span>
              <span className="font-bold">12ms</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full">
              <div className="bg-brand-neon w-[85%] h-full rounded-full" />
            </div>
          </div>

          <Cpu className="absolute -right-10 -bottom-10 w-48 h-48 opacity-10 rotate-12" />
        </div>
      </div>
    </div>
  );
}
