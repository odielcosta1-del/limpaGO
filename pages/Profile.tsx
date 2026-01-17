
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Settings, 
  CreditCard, 
  Shield, 
  Heart, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  Briefcase,
  Star,
  UserCheck,
  Plus,
  ArrowDownCircle,
  Wallet
} from 'lucide-react';
import { useRole } from '../App';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { role, setRole } = useRole();
  
  const clientData = {
    name: "João Oliveira",
    contractorRating: 4.8,
    contractorReviewsCount: 15,
    completedServices: 24,
    joinDate: "Jan 2024",
    photo: "https://picsum.photos/200/200?random=10"
  };

  const menuItems = [
    { icon: <Shield size={20} className="text-blue-500" />, label: 'Segurança e Verificação' },
    { icon: <Heart size={20} className="text-red-500" />, label: role === 'CLIENT' ? 'Diaristas Favoritas' : 'Clientes Favoritos' },
    { icon: <Settings size={20} className="text-slate-500" />, label: 'Configurações da Conta' },
    { icon: <HelpCircle size={20} className="text-green-500" />, label: 'Central de Ajuda' },
  ];

  const handleAction = (msg: string) => {
    alert(msg);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <img 
            src={clientData.photo} 
            className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl" 
            alt="Profile" 
          />
          <div className={`absolute bottom-1 right-1 ${role === 'CLEANER' ? 'bg-indigo-600' : 'bg-blue-600'} text-white p-1.5 rounded-full border-2 border-white shadow-lg`}>
            <Settings size={14} />
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">{clientData.name}</h2>
          <p className="text-slate-400 text-sm font-medium">Conta Ativa desde {clientData.joinDate}</p>
        </div>
      </div>

      {/* Role Toggle Switch */}
      <section className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm flex">
        <button 
          onClick={() => setRole('CLIENT')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
            role === 'CLIENT' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400'
          }`}
        >
          <UserCheck size={18} />
          Sou Cliente
        </button>
        <button 
          onClick={() => setRole('CLEANER')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
            role === 'CLEANER' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'
          }`}
        >
          <Briefcase size={18} />
          Sou Diarista
        </button>
      </section>

      {/* Wallet Section: Differentiated based on role */}
      <section className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Wallet size={20} className={role === 'CLEANER' ? 'text-indigo-600' : 'text-blue-600'} />
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
              {role === 'CLEANER' ? 'Ganhos Acumulados' : 'Minha Carteira'}
            </h3>
          </div>
          <span className={`text-lg font-black ${role === 'CLEANER' ? 'text-indigo-600' : 'text-slate-800'}`}>
            {role === 'CLEANER' ? 'R$ 1.240,50' : 'R$ 125,00'}
          </span>
        </div>

        {role === 'CLIENT' ? (
          <button 
            onClick={() => handleAction('Abrindo tela de recarga via Pix ou Cartão...')}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all"
          >
            <Plus size={18} />
            Recarregar Carteira
          </button>
        ) : (
          <button 
            onClick={() => handleAction('Abrindo extrato de pagamentos recebidos...')}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all"
          >
            <ArrowDownCircle size={18} />
            Pagamentos Recebidos
          </button>
        )}
      </section>

      {/* Stats Card */}
      <section className="bg-slate-50 rounded-3xl p-5 border border-slate-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-xl font-bold text-slate-800">{clientData.completedServices}</div>
            <div className="text-[9px] uppercase font-bold text-slate-400">Serviços Totais</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-slate-800 flex items-center justify-center gap-1">
              <Star size={14} fill="currentColor" className="text-yellow-500" />
              {role === 'CLIENT' ? clientData.contractorRating : '5.0'}
            </div>
            <div className="text-[9px] uppercase font-bold text-slate-400">Reputação {role === 'CLEANER' ? 'Diarista' : 'Cliente'}</div>
          </div>
        </div>
      </section>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {menuItems.map((item, idx) => (
          <button 
            key={idx}
            className={`w-full flex items-center gap-4 p-5 active:bg-slate-50 transition-colors border-b border-slate-50 last:border-0`}
          >
            {item.icon}
            <span className="flex-1 text-left font-semibold text-slate-700">{item.label}</span>
            <div className="flex items-center gap-2">
              <ChevronRight size={18} className="text-slate-300" />
            </div>
          </button>
        ))}
      </div>

      <button className="w-full flex items-center justify-center gap-2 py-4 text-red-500 font-bold bg-white rounded-2xl shadow-sm border border-slate-100 active:bg-red-50 transition-colors">
        <LogOut size={20} />
        Sair da Conta
      </button>

      <p className="text-center text-[10px] text-slate-300 font-medium pb-4">LimpJá v1.0.4 - Feito com ❤️</p>
    </div>
  );
};

export default ProfilePage;
