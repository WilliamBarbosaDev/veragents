
"use client"

import React from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  CreditCard, 
  Key,
  Globe,
  Check
} from 'lucide-react';

const sections = [
  { id: 'profile', name: 'Perfil', icon: User, description: 'Gerencie suas informações pessoais e foto.' },
  { id: 'security', name: 'Segurança', icon: Shield, description: 'Senhas, 2FA e sessões ativas.' },
  { id: 'api', name: 'Chaves de API', icon: Key, description: 'Integrações com OpenAI e Anthropic.' },
  { id: 'notifications', name: 'Notificações', icon: Bell, description: 'Alertas de consumo e novos leads.' },
  { id: 'billing', name: 'Faturamento', icon: CreditCard, description: 'Planos, notas fiscais e métodos de pagamento.' },
];

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Configurações</h1>
        <p className="text-slate-500 mt-1">Gerencie as preferências da sua conta e da plataforma.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation */}
        <div className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              className="w-full text-left px-6 py-4 rounded-2xl transition-all hover:bg-slate-50 group flex items-center gap-4"
            >
              <section.icon className="text-slate-400 group-hover:text-brand-green" size={20} />
              <div>
                <p className="font-bold text-slate-900 text-sm">{section.name}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white rounded-3xl p-8 shadow-soft border border-slate-50">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Key className="text-brand-green" size={24} />
              Configuração de API
            </h3>

            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Globe className="text-slate-900" size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">OpenAI API Key</p>
                    <p className="text-xs text-slate-500 font-mono mt-1">sk-••••••••••••••••••••••••••••4j2k</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-brand-green/10 text-brand-green text-[10px] font-black uppercase rounded-full">Ativo</span>
                  <button className="text-sm font-bold text-slate-400 hover:text-slate-600 px-4 py-2">Alterar</button>
                </div>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 opacity-60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <Globe className="text-slate-900" size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">Anthropic Claude Key</p>
                      <p className="text-xs text-slate-500 mt-1 italic">Não configurado</p>
                    </div>
                  </div>
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold">Conectar</button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-soft border border-slate-50">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Shield className="text-brand-green" size={24} />
              Preferências de Sistema
            </h3>

            <div className="space-y-6">
              {[
                'Habilitar log de tokens consumidos',
                'Notificar quando o agente falhar',
                'Backup automático diário',
                'Modo de debug em tempo real'
              ].map((pref, i) => (
                <div key={pref} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <span className="text-sm font-medium text-slate-700">{pref}</span>
                  <button className={i < 2 ? "w-12 h-6 bg-brand-green rounded-full relative flex items-center px-1" : "w-12 h-6 bg-slate-200 rounded-full relative flex items-center px-1"}>
                    <div className={i < 2 ? "w-4 h-4 bg-white rounded-full shadow-sm translate-x-6 transition-all" : "w-4 h-4 bg-white rounded-full shadow-sm transition-all"} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-end">
              <button className="bg-brand-green text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-green/20 flex items-center gap-2">
                <Check size={18} />
                Salvar Alterações
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
