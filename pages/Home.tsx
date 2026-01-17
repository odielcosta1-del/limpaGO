
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, MapPin, Sparkles, UserCheck, Briefcase } from 'lucide-react';
import { MOCK_CLEANERS } from '../constants';
import { getCleaningAdvice } from '../services/gemini';
import { useRole } from '../App';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { role, setRole } = useRole();
  const [advice, setAdvice] = useState('Carregando dica do dia...');

  useEffect(() => {
    const fetchAdvice = async () => {
      const tip = await getCleaningAdvice("limpeza de vidros");
      setAdvice(tip);
    };
    fetchAdvice();
  }, []);

  return (
    <div className="space-y-6">
      {/* Role Toggle Switch - Added to Home */}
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

      {/* Welcome & Tip section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-xl font-bold mb-1">Olá, Cliente! 👋</h2>
          <p className="text-blue-100 text-sm mb-4">Que tal deixar sua casa brilhando hoje?</p>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={16} className="text-yellow-300" />
              <span className="text-xs font-semibold uppercase tracking-wider">Dica Inteligente</span>
            </div>
            <p className="text-sm italic">"{advice}"</p>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
      </section>

      {/* Trust Badges Summary */}
      <section className="flex justify-between gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['Verificada', 'Top 10%', 'Seguro Pix'].map((label, idx) => (
          <div key={idx} className="flex-shrink-0 flex items-center gap-1 bg-white px-3 py-2 rounded-full border border-slate-100 shadow-sm">
            <ShieldCheck size={14} className="text-green-500" />
            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">{label}</span>
          </div>
        ))}
      </section>

      {/* Featured Cleaners */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-lg font-bold text-slate-800">Diaristas Próximas</h3>
          <button 
            onClick={() => navigate('/search')}
            className="text-blue-600 text-sm font-medium"
          >
            Ver todas
          </button>
        </div>
        
        <div className="space-y-4">
          {MOCK_CLEANERS.map((cleaner) => (
            <div 
              key={cleaner.id}
              onClick={() => navigate(`/cleaner/${cleaner.id}`)}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex gap-4 active:bg-slate-50 transition-colors"
            >
              <img 
                src={cleaner.photo} 
                alt={cleaner.name} 
                className="w-20 h-20 rounded-xl object-cover"
              />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-slate-800">{cleaner.name}</h4>
                    <div className="flex items-center gap-1 text-slate-500 text-xs">
                      <MapPin size={12} />
                      <span>{cleaner.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded text-yellow-700 font-bold text-xs">
                    <Star size={12} fill="currentColor" />
                    {cleaner.rating}
                  </div>
                </div>
                
                <p className="text-xs text-slate-600 line-clamp-2 mt-2 leading-relaxed">
                  {cleaner.description}
                </p>

                <div className="flex items-center justify-between mt-3">
                  <div className="text-blue-600 font-bold text-sm">
                    R${cleaner.hourlyRate}/h
                  </div>
                  <div className="flex gap-1">
                    {cleaner.verified && (
                      <div className="bg-blue-50 text-blue-600 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">
                        Verificada
                      </div>
                    )}
                    {cleaner.topRated && (
                      <div className="bg-orange-50 text-orange-600 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">
                        Top
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gamification for Cleaners Preview (if user was cleaner) */}
      <section className="bg-white rounded-3xl p-5 border-2 border-dashed border-slate-200">
        <h3 className="text-slate-800 font-bold mb-3 flex items-center gap-2">
          🏆 Desafios da Semana
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-600">Complete 5 faxinas</span>
            <span className="font-bold text-blue-600">+ R$ 50,00</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full w-[60%]"></div>
          </div>
          <p className="text-[10px] text-slate-400">Faltam apenas 2 serviços para resgatar sua recompensa!</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
