
import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  ArrowDownCircle,
  Trophy,
  Gift,
  CheckCircle2,
  UserCheck,
  Briefcase,
  Camera,
  PlayCircle,
  PlusCircle,
  Images
} from 'lucide-react';
import { MOCK_REQUESTS } from '../constants';
import { getCleaningAdvice } from '../services/gemini';
import { useRole } from '../App';

const CleanerDashboard: React.FC = () => {
  const { role, setRole } = useRole();
  const [advice, setAdvice] = useState('Carregando estratégia de ganhos...');
  const [cleaningsCompleted, setCleaningsCompleted] = useState(3);
  const targetCleanings = 5;

  useEffect(() => {
    const fetchAdvice = async () => {
      const tip = await getCleaningAdvice("como ser uma diarista top-rated e ganhar mais");
      setAdvice(tip);
    };
    fetchAdvice();
  }, []);

  const progressPercentage = (cleaningsCompleted / targetCleanings) * 100;

  return (
    <div className="space-y-6">
      {/* Role Toggle Switch */}
      <section className="bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm flex mb-2">
        <button 
          onClick={() => setRole('CLIENT')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs transition-all ${
            role === 'CLIENT' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400'
          }`}
        >
          <UserCheck size={16} />
          Sou Cliente
        </button>
        <button 
          onClick={() => setRole('CLEANER')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs transition-all ${
            role === 'CLEANER' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'
          }`}
        >
          <Briefcase size={16} />
          Sou Diarista
        </button>
      </section>

      {/* Earnings Summary */}
      <section className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-indigo-100 text-xs font-medium uppercase tracking-wider">Ganhos do Mês</p>
              <h2 className="text-3xl font-bold">R$ 1.240,50</h2>
            </div>
            <button 
              onClick={() => alert('Abrindo extrato detalhado de pagamentos...')}
              className="bg-white/20 p-3 rounded-xl backdrop-blur-md active:scale-95 transition-transform flex flex-col items-center"
            >
              <ArrowDownCircle size={24} />
              <span className="text-[8px] font-bold mt-1 uppercase tracking-tighter">Extrato</span>
            </button>
          </div>
          
          <div className="bg-black/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-yellow-300 flex-shrink-0" />
              <p className="text-[11px] font-medium italic">"{advice}"</p>
            </div>
          </div>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-400/20 rounded-full blur-2xl"></div>
      </section>

      {/* SOCIAL PROOF / PORTFOLIO MANAGEMENT */}
      <section className="bg-white rounded-3xl p-5 border border-indigo-50 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
            <Images size={18} className="text-indigo-600" />
            Meu Portfólio de Sucesso
          </h3>
          <span className="text-[10px] font-bold text-indigo-400 uppercase">Provas Sociais</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => alert('Abrindo câmera para Antes e Depois...')}
            className="flex flex-col items-center justify-center p-4 bg-indigo-50 rounded-2xl border-2 border-dashed border-indigo-200 text-indigo-600 active:scale-95 transition-all"
          >
            <Camera size={24} className="mb-1" />
            <span className="text-[10px] font-black uppercase">Antes e Depois</span>
          </button>
          <button 
            onClick={() => alert('Selecione um vídeo da sua galeria...')}
            className="flex flex-col items-center justify-center p-4 bg-violet-50 rounded-2xl border-2 border-dashed border-violet-200 text-violet-600 active:scale-95 transition-all"
          >
            <PlayCircle size={24} className="mb-1" />
            <span className="text-[10px] font-black uppercase">Postar Vídeo</span>
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <div className="relative w-24 h-24 flex-shrink-0 bg-slate-100 rounded-xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-slate-800">Cozinha</div>
          </div>
          <div className="relative w-24 h-24 flex-shrink-0 bg-slate-100 rounded-xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <PlayCircle size={20} className="text-white" />
            </div>
          </div>
          <button className="w-24 h-24 flex-shrink-0 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400">
            <PlusCircle size={24} />
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 font-medium">Fotos e vídeos aumentam em 80% suas chances de contratação!</p>
      </section>

      {/* Reward Incentive */}
      <section className="bg-white rounded-3xl p-5 border-2 border-indigo-100 shadow-sm relative overflow-hidden">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-100 rounded-xl text-amber-600">
              <Trophy size={20} />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Desafio da Semana</h3>
              <p className="text-[10px] text-slate-500 font-medium italic">Ganhe um bônus extra de R$ 50,00</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-indigo-600 font-bold text-xs bg-indigo-50 px-2 py-1 rounded-lg">
            <Gift size={14} />
            Incentivo
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <span className="text-xs font-bold text-slate-600">Meta: {cleaningsCompleted}/{targetCleanings} faxinas</span>
            <span className="text-[10px] font-bold text-indigo-500 uppercase">Faltam {(targetCleanings - cleaningsCompleted)}!</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-50 shadow-inner">
            <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full transition-all duration-1000 ease-out flex items-center justify-end px-1" style={{ width: `${progressPercentage}%` }}>
              <div className="w-1.5 h-1.5 bg-white rounded-full shadow-sm animate-pulse"></div>
            </div>
          </div>
          <div className="flex justify-between items-center bg-indigo-50/50 p-2 rounded-xl border border-dashed border-indigo-100">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-indigo-400" />
              <span className="text-[10px] font-medium text-indigo-700">Prêmio: Depósito imediato</span>
            </div>
            <button className="text-[10px] font-black text-indigo-600 underline uppercase">Regras</button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Nota', val: '5.0', icon: <Star size={12} className="text-yellow-500" fill="currentColor"/> },
          { label: 'Serviços', val: '12', icon: <TrendingUp size={12} className="text-indigo-500"/> },
          { label: 'Nível', val: 'Prata', icon: <ShieldCheck size={12} className="text-blue-500"/> },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-3 rounded-2xl border border-slate-100 text-center shadow-sm active:bg-slate-50 transition-colors">
            <div className="flex justify-center mb-1">{stat.icon}</div>
            <div className="text-sm font-bold text-slate-800">{stat.val}</div>
            <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Available Requests */}
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-800">Novos Pedidos</h3>
        <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-ping"></div>
          Disponíveis agora
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_REQUESTS.map((request) => (
          <div key={request.id} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4 relative overflow-hidden active:scale-[0.98] transition-transform">
            <div className="flex justify-between items-start">
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center border border-indigo-100 text-indigo-400">
                  {request.propertyType === 'APARTAMENTO' ? <MapPin size={24} /> : <Calendar size={24} />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{request.propertyType} • {request.size}m²</h4>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase">
                    <Star size={10} className="text-yellow-500" fill="currentColor" />
                    Cliente Premium • 1.2km de você
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-indigo-600 font-black text-lg">R$ {(request.size * 1.5).toFixed(2)}</div>
                <p className="text-[10px] text-slate-400 font-bold">GANHO LÍQUIDO</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
                <Calendar size={14} className="text-indigo-400" />
                {request.date}
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
                <Clock size={14} className="text-indigo-400" />
                às {request.time}
              </div>
            </div>

            <button onClick={() => alert('Candidatura enviada!')} className="w-full bg-indigo-600 text-white py-3 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">
              Aceitar Serviço
              <ChevronRight size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CleanerDashboard;
