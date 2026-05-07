
"use client"

import React, { useState } from 'react';
import { CONVERSATIONS, MESSAGES } from '@/lib/mock-data';
import { 
  Search, 
  MoreVertical, 
  Send, 
  Paperclip, 
  Bot, 
  User as UserIcon,
  PauseCircle,
  PlayCircle,
  UserCheck,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function InboxPage() {
  const [selectedConv, setSelectedConv] = useState(CONVERSATIONS[0]);
  const [mode, setMode] = useState(selectedConv.mode);

  return (
    <div className="h-[calc(100vh-120px)] flex gap-6">
      {/* Sidebar - Conversation List */}
      <div className="w-96 bg-white rounded-3xl shadow-soft border border-slate-50 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-50">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Conversas</h2>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar no chat..."
              className="w-full pl-12 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
          {CONVERSATIONS.map((conv) => (
            <div 
              key={conv.id}
              onClick={() => setSelectedConv(conv)}
              className={cn(
                "p-5 cursor-pointer transition-all flex items-start gap-4",
                selectedConv.id === conv.id ? "bg-slate-50 border-r-4 border-r-brand-green" : "hover:bg-slate-50/50"
              )}
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green font-bold">
                {conv.customer.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-bold text-slate-900 truncate">{conv.customer}</p>
                  <span className="text-[10px] font-medium text-slate-400">{conv.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <div className="w-5 h-5 bg-brand-green rounded-full flex items-center justify-center text-[10px] text-white font-black">
                  {conv.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 bg-white rounded-3xl shadow-soft border border-slate-50 flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="px-8 py-4 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
              <UserIcon size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{selectedConv.customer}</h3>
              <p className="text-xs text-slate-400">Atendido por <span className="font-medium text-slate-600">{selectedConv.agent}</span></p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100 mr-4">
              <button 
                onClick={() => setMode('ai')}
                className={cn("px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2", mode === 'ai' ? "bg-brand-green text-white shadow-sm" : "text-slate-500")}
              >
                <Bot size={14} /> IA
              </button>
              <button 
                onClick={() => setMode('human')}
                className={cn("px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2", mode === 'human' ? "bg-brand-green text-white shadow-sm" : "text-slate-500")}
              >
                <UserIcon size={14} /> Humano
              </button>
              <button 
                onClick={() => setMode('paused')}
                className={cn("px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2", mode === 'paused' ? "bg-red-500 text-white shadow-sm" : "text-slate-500")}
              >
                <PauseCircle size={14} /> Pausado
              </button>
            </div>
            <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30">
          <div className="flex justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">Hoje</span>
          </div>
          {MESSAGES.map((msg) => (
            <div 
              key={msg.id}
              className={cn(
                "flex",
                msg.sender === 'agent' ? "justify-end" : "justify-start"
              )}
            >
              <div className={cn(
                "max-w-md p-4 rounded-2xl text-sm shadow-sm",
                msg.sender === 'agent' 
                  ? "bg-brand-green text-white rounded-tr-none" 
                  : "bg-white text-slate-900 border border-slate-100 rounded-tl-none"
              )}>
                <p>{msg.text}</p>
                <p className={cn("text-[9px] mt-2 text-right", msg.sender === 'agent' ? "text-white/70" : "text-slate-400")}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-6 border-t border-slate-50 bg-white">
          <div className="flex items-center gap-4">
            <button className="p-3 text-slate-400 hover:bg-slate-50 rounded-2xl transition-colors">
              <Paperclip size={20} />
            </button>
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="Digite sua mensagem..."
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-green transition-all pr-12"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-green">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="w-80 bg-white rounded-3xl shadow-soft border border-slate-50 p-6 flex flex-col gap-8 overflow-y-auto">
        <div>
          <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-4">Informações do Cliente</h4>
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-300 mb-4 border border-slate-50">
              <UserIcon size={40} />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">{selectedConv.customer}</h3>
            <p className="text-sm text-slate-400">São Paulo, Brasil</p>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-4">Ações Rápidas</h4>
          <div className="space-y-3">
            <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10">
              <UserCheck size={18} /> Assumir Atendimento
            </button>
            <button className="w-full py-3 bg-white text-slate-900 border border-slate-100 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50">
              <PlayCircle size={18} /> Reativar IA
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-4">Detalhes Técnicos</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Agente</span>
              <span className="text-xs font-bold text-slate-900">VERGROUP-GPT4</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Conversas Prévias</span>
              <span className="text-xs font-bold text-slate-900">12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Sentimento</span>
              <span className="text-xs font-bold text-brand-green">Positivo</span>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-50">
          <button className="flex items-center gap-2 text-slate-400 hover:text-slate-600 text-sm font-medium">
            <Info size={16} />
            Ver histórico completo
          </button>
        </div>
      </div>
    </div>
  );
}
