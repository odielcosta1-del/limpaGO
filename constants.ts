
import { Cleaner, Chat, CleaningRequest } from './types';

export const MOCK_CLEANERS: Cleaner[] = [
  {
    id: '1',
    name: 'Maria Silva',
    photo: 'https://picsum.photos/200/200?random=1',
    phone: '(11) 98765-4321',
    location: 'São Paulo, SP',
    role: 'CLEANER',
    rating: 4.9,
    reviewsCount: 124,
    description: 'Especialista em limpeza pesada e organização de armários. Trabalho com capricho há mais de 10 anos.',
    services: ['Faxina Pesada', 'Organização', 'Limpeza Pós-Obra'],
    hourlyRate: 35,
    experienceYears: 12,
    verified: true,
    topRated: true,
    highTrust: true,
    availability: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
    portfolio: [
      {
        id: 'p1',
        type: 'BEFORE_AFTER',
        beforeUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200',
        afterUrl: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=200',
        description: 'Limpeza de cozinha pesada'
      },
      {
        id: 'p2',
        type: 'VIDEO',
        videoUrl: '#',
        thumbnailUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=200',
        description: 'Tour pela sala organizada'
      }
    ]
  },
  {
    id: '2',
    name: 'Ana Oliveira',
    photo: 'https://picsum.photos/200/200?random=2',
    phone: '(11) 91234-5678',
    location: 'São Bernardo, SP',
    role: 'CLEANER',
    rating: 4.7,
    reviewsCount: 89,
    description: 'Diarista ágil para limpezas rápidas do dia a dia. Também faço passadoria.',
    services: ['Faxina Simples', 'Passadoria', 'Limpeza de Cozinha'],
    hourlyRate: 25,
    experienceYears: 5,
    verified: true,
    topRated: false,
    highTrust: true,
    availability: ['Seg', 'Qua', 'Sáb'],
    portfolio: []
  }
];

export const MOCK_CHATS: Chat[] = [
  {
    id: 'c1',
    participants: ['user1', '1'],
    lastMessage: 'Olá, gostaria de agendar para sexta-feira.',
    timestamp: '14:30'
  }
];

export const MOCK_REQUESTS: CleaningRequest[] = [
  {
    id: 'r1',
    clientId: 'user1',
    propertyType: 'APARTAMENTO',
    size: 75,
    rooms: 2,
    date: '2024-05-20',
    time: '09:00',
    notes: 'Preciso de foco na cozinha e nos vidros da varanda.',
    status: 'PENDENTE'
  },
  {
    id: 'r2',
    clientId: 'user2',
    propertyType: 'CASA',
    size: 150,
    rooms: 4,
    date: '2024-05-21',
    time: '08:00',
    notes: 'Limpeza pesada pós-festa. Tenho 2 cachorros dóceis.',
    status: 'PENDENTE'
  },
  {
    id: 'r3',
    clientId: 'user3',
    propertyType: 'APARTAMENTO',
    size: 45,
    rooms: 1,
    date: '2024-05-22',
    time: '14:00',
    notes: 'Faxina rápida e passadoria de 10 camisas.',
    status: 'PENDENTE'
  }
];
