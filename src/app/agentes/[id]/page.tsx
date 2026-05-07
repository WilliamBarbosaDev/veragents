"use client"

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AGENTS } from '@/lib/mock-data';
import { 
  ArrowLeft, 
  Save, 
  Bot, 
  Cpu, 
  MessageSquare, 
  Database, 
  Settings2, 
  Zap, 
  Plus, 
  Trash2, 
  Upload, 
  Globe,
  BrainCircuit,
  Thermometer,
  ShieldCheck,
  Code
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

type TabType = 'geral' | 'instrucoes' | 'treinamento' | 'canais' | 'api';

export default function AgentDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('geral');
  const agent = AGENTS.find(a => a.id === id);

  if (!agent) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <Bot size={64} className="text-slate-200 mb-4" />
        <h2 className="text-xl font-bold text-slate-900">Agente não encontrado</h2>
        <button onClick={() => router.push('/agentes')} className="mt-4 text-brand-green font-bold">Voltar para listagem</button>
      </div>
    );
  }

  const tabs: { id: TabType, label: string, icon: any }[] = [
    { id: 'geral', label: 'Configurações Gerais', icon: Settings2 },
    { id: 'instrucoes', label: 'Instruções & Prompt', icon: BrainCircuit },
    { id: 'treinamento', label: 'Base de Conhecimento', icon: Database },
    { id: 'canais', label: 'Integrações', icon: MessageSquare },
    { id: 'api', label: 'API & Webhooks', icon: Code },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-20">
      {/* Header */}
      <div className="flex items-center justify-between sticky top-0 bg-[#fafafa]/80 backdrop-blur-md py-4 z-40">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push('/agentes')}
            className="p-2 bg-white border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green">
              <Bot size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">{agent.name}</h1>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">ID: {agent.id} • {agent.model}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-3 bg-white border border-slate-100 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
            Descartar Alterações
          </button>
          <button className="px-6 py-3 bg-brand-green text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-brand-green/20 hover:bg-brand-dark transition-all">
            <Save size={18} />
            Salvar Agente
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-brand-green text-white shadow-md shadow-brand-green/10" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-3xl border border-slate-50 shadow-soft p-8"
          >
            {activeTab === 'geral' && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-widest">Nome do Agente</label>
                    <input 
                      type="text" 
                      defaultValue={agent.name}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-green font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-widest">Modelo de Linguagem</label>
                    <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-green font-bold">
                      <option>gpt-4o</option>
                      <option>gpt-4o-mini</option>
                      <option>o1-preview</option>
                      <option>claude-3-5-sonnet</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                        <Thermometer size={16} className="text-brand-green" />
                        Temperatura (Criatividade)
                      </label>
                      <span className="text-sm font-black text-brand-green bg-brand-green/10 px-3 py-1 rounded-full">0.7</span>
                    </div>
                    <input type="range" min="0" max="1" step="0.1" defaultValue="0.7" className="w-full accent-brand-green h-2 bg-slate-100 rounded-full" />
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                      <span>Focado / Preciso</span>
                      <span>Criativo / Aleatório</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center gap-2">
                      <ShieldCheck size={16} className="text-brand-green" />
                      Status do Agente
                    </label>
                    <div className="flex gap-4">
                      <button className="flex-1 py-4 bg-brand-green text-white rounded-2xl font-bold flex items-center justify-center gap-2">
                        <Zap size={18} /> Online
                      </button>
                      <button className="flex-1 py-4 bg-slate-50 text-slate-400 border border-slate-100 rounded-2xl font-bold">
                        Pausado
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'instrucoes' && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Prompt de Sistema</h3>
                      <p className="text-sm text-slate-500">Defina a personalidade e o comportamento base do agente.</p>
                    </div>
                    <button className="text-xs font-black text-brand-green uppercase tracking-widest bg-brand-green/10 px-4 py-2 rounded-xl">Ver Exemplos</button>
                  </div>
                  <textarea 
                    rows={12}
                    className="w-full px-6 py-6 bg-slate-50 border border-slate-100 rounded-3xl focus:outline-none focus:border-brand-green font-mono text-sm leading-relaxed"
                    placeholder="Ex: Você é um assistente comercial da VerAds especializado em prospecção B2B..."
                    defaultValue="Você é um assistente altamente profissional da empresa VerGroup. Seu objetivo é atender os clientes com excelência, respondendo dúvidas de forma clara, educada e eficiente. Utilize as informações da base de conhecimento quando necessário. Se não souber a resposta, peça para o cliente aguardar que um atendente humano irá assumir."
                  />
                </div>

                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-50">
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-2">Variáveis Suportadas</h4>
                    <p className="text-xs text-slate-500 mb-4">Utilize estas tags para personalizar as respostas em tempo real.</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white rounded-lg text-xs font-mono text-brand-green border border-slate-100">{'{customer_name}'}</span>
                      <span className="px-3 py-1 bg-white rounded-lg text-xs font-mono text-brand-green border border-slate-100">{'{agent_name}'}</span>
                      <span className="px-3 py-1 bg-white rounded-lg text-xs font-mono text-brand-green border border-slate-100">{'{company_name}'}</span>
                      <span className="px-3 py-1 bg-white rounded-lg text-xs font-mono text-brand-green border border-slate-100">{'{current_time}'}</span>
                    </div>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-2">Ações Automatizadas</h4>
                    <p className="text-xs text-slate-500 mb-4">O que o agente deve fazer em situações específicas.</p>
                    <label className="flex items-center gap-3 cursor-pointer mb-2">
                      <div className="w-10 h-6 bg-brand-green rounded-full relative p-1 transition-all">
                        <div className="w-4 h-4 bg-white rounded-full ml-auto" />
                      </div>
                      <span className="text-sm font-medium text-slate-700">Transferir para humano se irritado</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <div className="w-10 h-6 bg-slate-300 rounded-full relative p-1 transition-all">
                        <div className="w-4 h-4 bg-white rounded-full" />
                      </div>
                      <span className="text-sm font-medium text-slate-700">Coletar e-mail automaticamente</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'treinamento' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Base de Conhecimento</h3>
                    <p className="text-sm text-slate-500">Documentos e fontes que o agente utiliza para aprender sobre seu negócio.</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-all">
                      <Globe size={16} /> URL Scraper
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-brand-green text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-green/20 hover:bg-brand-dark transition-all">
                      <Upload size={16} /> Carregar Arquivo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    { name: 'tabela-precos-2024.pdf', type: 'PDF', size: '2.4 MB', status: 'Processado' },
                    { name: 'faq-atendimento.docx', type: 'DOCX', size: '156 KB', status: 'Processado' },
                    { name: 'https://verads.com.br/sobre', type: 'URL', size: '-', status: 'Sincronizado' },
                  ].map((doc, i) => (
                    <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-brand-green transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-green shadow-sm">
                          <Database size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{doc.name}</p>
                          <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{doc.type} • {doc.size}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="px-3 py-1 bg-brand-green/10 text-brand-green text-[10px] font-black uppercase tracking-widest rounded-full">
                          {doc.status}
                        </span>
                        <button className="p-2 text-slate-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-8 border-2 border-dashed border-slate-100 rounded-3xl text-center bg-slate-50/50">
                  <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-slate-300 mx-auto mb-4 shadow-sm">
                    <Upload size={32} />
                  </div>
                  <h4 className="font-bold text-slate-900">Arraste novos documentos</h4>
                  <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">Suportamos PDF, DOCX, TXT e links de sites. Máximo 10MB por arquivo.</p>
                </div>
              </div>
            )}

            {activeTab === 'canais' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Canais de Atuação</h3>
                  <p className="text-sm text-slate-500">Defina onde este agente terá permissão para responder automaticamente.</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {[
                    { name: 'WhatsApp Oficial', provider: 'Meta Cloud API', icon: MessageSquare, active: true },
                    { name: 'Instagram Direct', provider: 'VERGROUP API', icon: Globe, active: false },
                    { name: 'Web Widget', provider: 'Direct Embed', icon: Zap, active: true },
                    { name: 'Telegram Bot', provider: 'Telegram API', icon: Bot, active: false },
                  ].map((canal, i) => (
                    <div key={i} className="p-6 bg-white border border-slate-100 rounded-3xl flex items-center justify-between hover:border-brand-green transition-all shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm", canal.active ? "bg-brand-green/10 text-brand-green" : "bg-slate-50 text-slate-300")}>
                          <canal.icon size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{canal.name}</p>
                          <p className="text-xs text-slate-400 font-medium">{canal.provider}</p>
                        </div>
                      </div>
                      <div className={cn("w-12 h-7 rounded-full relative p-1 cursor-pointer transition-all", canal.active ? "bg-brand-green" : "bg-slate-200")}>
                        <div className={cn("w-5 h-5 bg-white rounded-full transition-all shadow-sm", canal.active ? "ml-auto" : "ml-0")} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex gap-4">
                  <div className="w-10 h-10 bg-amber-500 rounded-2xl flex items-center justify-center text-white shrink-0">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900">Dica de Atuação</h4>
                    <p className="text-sm text-amber-800/80 leading-relaxed mt-1">Este agente está configurado com alta criatividade. Recomendamos monitorar as conversas no **Inbox Unificado** durante os primeiros dias de ativação em canais de vendas diretas.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Desenvolvimento & API</h3>
                  <p className="text-sm text-slate-500">Integre este agente diretamente em seu próprio sistema ou configure webhooks de eventos.</p>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-black text-slate-700 uppercase tracking-widest">API Key do Agente</label>
                  <div className="flex gap-3">
                    <input 
                      type="password" 
                      readOnly
                      defaultValue="va_live_938fhshd938fhsdhf83hd8f3hd8f3h"
                      className="flex-1 px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-mono text-sm"
                    />
                    <button className="px-6 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm">Copiar</button>
                  </div>
                </div>

                <div className="p-6 bg-slate-900 rounded-3xl text-slate-300 font-mono text-sm overflow-hidden relative">
                  <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                    <span className="text-white font-bold">Exemplo de Requisição (Node.js)</span>
                    <span className="text-xs opacity-50">javascript</span>
                  </div>
                  <pre className="overflow-x-auto py-2">
{`fetch('https://api.veragents.com/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    message: 'Olá, como posso ajudar?',
    stream: true
  })
});`}
                  </pre>
                  <div className="absolute right-4 top-16">
                    <Code className="text-white/5" size={80} />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
