
export const COMPANIES = [
  { id: '1', name: 'VERGROUP', logo: 'VG', status: 'active', agentsCount: 5 },
  { id: '2', name: 'VerAds', logo: 'VA', status: 'active', agentsCount: 3 },
  { id: '3', name: 'Novi Tecnologia', logo: 'NT', status: 'active', agentsCount: 2 },
];

export const AGENTS = [
  { 
    id: '1', 
    name: 'Atendente VERGROUP', 
    companyId: '1', 
    model: 'gpt-4o', 
    temperature: 0.7, 
    status: 'online',
    prompt: 'Você é um assistente da VERGROUP...'
  },
  { 
    id: '2', 
    name: 'Suporte VerAds', 
    companyId: '2', 
    model: 'gpt-4o-mini', 
    temperature: 0.5, 
    status: 'online',
    prompt: 'Você é o suporte técnico da VerAds...'
  },
  { 
    id: '3', 
    name: 'Vendedor Novi', 
    companyId: '3', 
    model: 'gpt-4o', 
    temperature: 0.9, 
    status: 'offline',
    prompt: 'Você é um vendedor da Novi Tecnologia...'
  },
];

export const CHANNELS = [
  { id: '1', name: 'WhatsApp', icon: 'whatsapp', status: 'connected' },
  { id: '2', name: 'Instagram', icon: 'instagram', status: 'connected' },
  { id: '3', name: 'Web Widget', icon: 'web', status: 'connected' },
];

export const CONVERSATIONS = [
  {
    id: '1',
    customer: 'João Silva',
    lastMessage: 'Gostaria de saber mais sobre o plano premium.',
    time: '10:30',
    status: 'open',
    agent: 'Atendente VERGROUP',
    mode: 'ai', // ai, human, paused
    unread: 2,
  },
  {
    id: '2',
    customer: 'Maria Oliveira',
    lastMessage: 'Obrigada pelo retorno!',
    time: 'Yesterday',
    status: 'closed',
    agent: 'Suporte VerAds',
    mode: 'human',
    unread: 0,
  },
];

export const MESSAGES = [
  { id: '1', conversationId: '1', sender: 'customer', text: 'Olá, bom dia!', time: '10:25' },
  { id: '2', conversationId: '1', sender: 'agent', text: 'Olá! Sou o assistente da VERGROUP. Como posso ajudar?', time: '10:26' },
  { id: '3', conversationId: '1', sender: 'customer', text: 'Gostaria de saber mais sobre o plano premium.', time: '10:30' },
];
