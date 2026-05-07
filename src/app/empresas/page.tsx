
"use client"

import React, { useState, useEffect } from 'react';
import { COMPANIES } from '@/lib/mock-data';
import { Plus, MoreVertical, LayoutGrid, List, X, Building2, Users, Shield, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CompaniesPage() {
  const [mounted, setMounted] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<any>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-screen bg-[#fafafa]" />;

  return (
    <div className="space-y-8">
      {/* Overlay global para fechar menus - evita bloqueio de cliques entre cards */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMenu(null)}
            className="fixed inset-0 z-40 bg-transparent"
          />
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Empresas</h1>
          <p className="text-slate-500 mt-1">Gerencie as empresas do grupo e seus acessos.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-brand-green text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-brand-dark transition-all shadow-lg shadow-brand-green/20 cursor-pointer active:scale-95"
        >
          <Plus size={20} />
          Nova Empresa
        </button>
      </div>

      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-soft border border-slate-50">
        <div className="flex items-center gap-4">
          <button className="p-2 bg-slate-100 rounded-lg text-slate-900 cursor-pointer">
            <LayoutGrid size={20} />
          </button>
          <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg cursor-pointer">
            <List size={20} />
          </button>
        </div>
        <div className="text-sm text-slate-500 font-medium">
          Mostrando {COMPANIES.length} empresas
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COMPANIES.map((company, i) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-3xl p-8 shadow-soft border border-slate-50 hover:shadow-premium transition-all group relative"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-2xl font-black text-slate-400 group-hover:bg-brand-green group-hover:text-white transition-all">
                {company.logo}
              </div>
              <div className="relative">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMenu(activeMenu === company.id ? null : company.id);
                  }}
                  className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
                >
                  <MoreVertical size={20} />
                </button>
                
                <AnimatePresence>
                  {activeMenu === company.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 overflow-hidden"
                    >
                      <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-brand-green transition-colors font-medium cursor-pointer">Editar Empresa</button>
                      <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-brand-green transition-colors font-medium cursor-pointer">Gerenciar Agentes</button>
                      <div className="h-px bg-slate-50 my-1" />
                      <button className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors font-medium cursor-pointer">Excluir</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">{company.name}</h3>
            
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-brand-green rounded-full" />
              <span className="text-xs font-bold text-brand-green uppercase tracking-wider">{company.status}</span>
            </div>

            <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-900">{company.agentsCount}</span>
                <span className="text-xs text-slate-400 font-medium">Agentes Ativos</span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCompany(company);
                }}
                className="text-sm font-bold text-slate-900 hover:text-brand-green transition-colors flex items-center gap-1 cursor-pointer active:scale-95"
              >
                Ver Detalhes
                <ArrowUpRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Nova Empresa */}
      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                <h2 className="text-2xl font-bold text-slate-900">Cadastrar Empresa</h2>
                <button onClick={() => setIsCreating(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 hover:text-slate-600 transition-all cursor-pointer">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Nome da Empresa</label>
                  <input type="text" placeholder="Ex: VerAds Performance" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-green transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">CNPJ (Opcional)</label>
                  <input type="text" placeholder="00.000.000/0000-00" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-green transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Website</label>
                  <input type="url" placeholder="https://..." className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-green transition-all" />
                </div>
              </div>
              <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-4">
                <button onClick={() => setIsCreating(false)} className="px-6 py-3 font-bold text-slate-500 hover:text-slate-700 transition-colors cursor-pointer">Cancelar</button>
                <button className="bg-brand-green text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-green/20 hover:bg-brand-dark transition-all cursor-pointer">
                  Confirmar Cadastro
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Detalhes */}
      <AnimatePresence>
        {selectedCompany && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="h-32 bg-brand-green/10 relative">
                <button 
                  onClick={() => setSelectedCompany(null)}
                  className="absolute top-4 right-4 p-2 bg-white rounded-xl text-slate-400 hover:text-slate-600 shadow-sm z-10 cursor-pointer"
                >
                  <X size={20} />
                </button>
                <div className="absolute -bottom-10 left-8 w-24 h-24 bg-white rounded-3xl shadow-lg border-4 border-white flex items-center justify-center text-4xl font-black text-brand-green">
                  {selectedCompany.logo}
                </div>
              </div>
              
              <div className="pt-16 px-8 pb-8">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">{selectedCompany.name}</h2>
                    <p className="text-slate-500 flex items-center gap-2 mt-1">
                      <Building2 size={14} />
                      ID: {selectedCompany.id} • Empresa do Grupo
                    </p>
                  </div>
                  <span className="px-4 py-1.5 bg-brand-green/10 text-brand-green text-xs font-black uppercase tracking-widest rounded-full border border-brand-green/20">
                    {selectedCompany.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                    <Users className="mx-auto text-brand-green mb-2" size={20} />
                    <p className="text-2xl font-bold text-slate-900">{selectedCompany.agentsCount}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Agentes IA</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                    <Shield className="mx-auto text-brand-green mb-2" size={20} />
                    <p className="text-2xl font-bold text-slate-900">Ativo</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Plano Pro</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                    <ArrowUpRight className="mx-auto text-brand-green mb-2" size={20} />
                    <p className="text-2xl font-bold text-slate-900">98%</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Uptime</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Configurações Rápidas</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="p-4 bg-white border border-slate-100 rounded-2xl text-left hover:border-brand-green hover:shadow-sm transition-all group cursor-pointer">
                      <p className="font-bold text-slate-900 text-sm group-hover:text-brand-green">Chaves de API</p>
                      <p className="text-xs text-slate-400">Gerenciar integração OpenAI</p>
                    </button>
                    <button className="p-4 bg-white border border-slate-100 rounded-2xl text-left hover:border-brand-green hover:shadow-sm transition-all group cursor-pointer">
                      <p className="font-bold text-slate-900 text-sm group-hover:text-brand-green">Relatórios</p>
                      <p className="text-xs text-slate-400">Ver consumo de tokens</p>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

