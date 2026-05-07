
"use client"

import React, { useState } from 'react';
import { AGENTS, COMPANIES } from '@/lib/mock-data';
import { 
  Plus, 
  Search, 
  Settings2, 
  Play, 
  Pause, 
  ChevronRight,
  BrainCircuit,
  Thermometer,
  Bot
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AgentsPage() {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Agentes de IA</h1>
          <p className="text-slate-500 mt-1">Configure e monitore a inteligência dos seus robôs.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-brand-green text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-brand-dark transition-all shadow-lg shadow-brand-green/20"
        >
          <Plus size={20} />
          Criar Agente
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-soft border border-slate-50 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar agente..."
            className="w-full pl-12 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-green transition-all"
          />
        </div>
        <select className="bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl text-sm font-medium focus:outline-none">
          <option>Todas as Empresas</option>
          {COMPANIES.map(c => <option key={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-3xl shadow-soft border border-slate-50 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="px-8 py-5">Agente</th>
              <th className="px-8 py-5">Empresa</th>
              <th className="px-8 py-5">Modelo</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {AGENTS.map((agent) => (
              <tr 
                key={agent.id} 
                onClick={() => window.location.href = `/agentes/${agent.id}`}
                className="hover:bg-slate-50/50 transition-colors cursor-pointer group"
              >
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green">
                      <Bot size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{agent.name}</p>
                      <p className="text-xs text-slate-400">ID: {agent.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 text-sm font-medium text-slate-600">
                  {COMPANIES.find(c => c.id === agent.companyId)?.name}
                </td>
                <td className="px-8 py-6">
                  <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-500">
                    {agent.model}
                  </span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${agent.status === 'online' ? 'bg-brand-green' : 'bg-slate-300'}`} />
                    <span className="text-sm font-medium text-slate-700 capitalize">{agent.status}</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-slate-400 hover:bg-white rounded-lg hover:text-brand-green shadow-sm cursor-pointer">
                      <Settings2 size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:bg-white rounded-lg hover:text-brand-green shadow-sm cursor-pointer">
                      {agent.status === 'online' ? <Pause size={18} /> : <Play size={18} />}
                    </button>
                    <ChevronRight size={20} className="text-slate-300 ml-2" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isCreating && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Novo Agente</h2>
              <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-slate-600">
                <Plus className="rotate-45" size={24} />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Nome do Agente</label>
                  <input type="text" placeholder="Ex: Assistente Comercial" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-green" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Modelo OpenAI</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-green">
                    <option>gpt-4o</option>
                    <option>gpt-4o-mini</option>
                    <option>o1-preview</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Prompt de Sistema (Instruções)</label>
                <textarea 
                  rows={6} 
                  placeholder="Você é um assistente prestativo da empresa..." 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-green resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                      <Thermometer size={16} />
                      Temperatura
                    </label>
                    <span className="text-xs font-bold text-brand-green">0.7</span>
                  </div>
                  <input type="range" className="w-full accent-brand-green" min="0" max="1" step="0.1" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <BrainCircuit size={16} />
                    Status Inicial
                  </label>
                  <div className="flex gap-4">
                    <button className="flex-1 py-3 bg-brand-green text-white rounded-xl font-bold text-sm">Ativo</button>
                    <button className="flex-1 py-3 bg-slate-100 text-slate-500 rounded-xl font-bold text-sm">Inativo</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
              <button onClick={() => setIsCreating(false)} className="px-6 py-3 font-bold text-slate-500 hover:text-slate-700">Cancelar</button>
              <button className="bg-brand-green text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-green/20 hover:bg-brand-dark transition-all">
                Salvar Agente
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
