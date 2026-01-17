
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, Award, MessageCircle, ArrowLeft, Heart, CheckCircle2, PlayCircle, Images, ArrowRight } from 'lucide-react';
import { MOCK_CLEANERS } from '../constants';
import { summarizeProfile } from '../services/gemini';

const CleanerDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const cleaner = MOCK_CLEANERS.find(c => c.id === id);
  const [summary, setSummary] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (cleaner) {
      summarizeProfile(cleaner.description).then(setSummary);
    }
  }, [cleaner]);

  if (!cleaner) return <div className="p-4 text-center">Profissional não encontrado.</div>;

  return (
    <div className="-mx-4 -mt-6">
      <div className="relative h-72 w-full">
        <img src={cleaner.photo} className="w-full h-full object-cover" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white"
        >
          <ArrowLeft size={20} />
        </button>
        
        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white"
        >
          <Heart size={20} fill={isFavorite ? 'white' : 'none'} />
        </button>

        <div className="absolute bottom-6 left-4 right-4">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-2xl font-bold text-white">{cleaner.name}</h2>
            {cleaner.verified && <ShieldCheck size={20} className="text-blue-400 fill-white shadow-sm" />}
          </div>
          <div className="flex items-center gap-4 text-white/90 text-sm">
            <div className="flex items-center gap-1">
              <Star size={16} fill="currentColor" className="text-yellow-400" />
              <span className="font-bold">{cleaner.rating}</span>
              <span className="text-white/60">({cleaner.reviewsCount})</span>
            </div>
            <div className="flex items-center gap-1">
              <Award size={16} className="text-blue-300" />
              <span>{cleaner.experienceYears} anos de exp.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 px-4 py-8 space-y-8 -mt-4 rounded-t-3xl relative z-10">
        {summary && (
          <div className="bg-indigo-600 p-4 rounded-2xl text-white shadow-xl shadow-indigo-500/20">
            <p className="font-medium italic text-sm">"{summary}"</p>
          </div>
        )}

        <section>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Sobre</h3>
          <p className="text-slate-600 leading-relaxed text-sm">
            {cleaner.description}
          </p>
        </section>

        {/* PORTFOLIO SECTION (SOCIAL PROOF) */}
        {cleaner.portfolio && cleaner.portfolio.length > 0 && (
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Images size={20} className="text-indigo-600" />
                Portfólio de Sucesso
              </h3>
            </div>
            
            <div className="space-y-4">
              {cleaner.portfolio.map(item => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                  {item.type === 'BEFORE_AFTER' ? (
                    <div className="flex">
                      <div className="relative flex-1 h-32">
                        <img src={item.beforeUrl} className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 left-2 bg-black/60 text-white text-[8px] font-black uppercase px-1.5 rounded">Antes</span>
                      </div>
                      <div className="w-px bg-white z-10 h-full"></div>
                      <div className="relative flex-1 h-32">
                        <img src={item.afterUrl} className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 right-2 bg-green-600 text-white text-[8px] font-black uppercase px-1.5 rounded">Depois</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-32 w-full">
                      <img src={item.thumbnailUrl} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <PlayCircle size={40} className="text-white opacity-80" />
                      </div>
                      <span className="absolute bottom-2 right-2 bg-indigo-600 text-white text-[8px] font-black uppercase px-2 py-0.5 rounded flex items-center gap-1">
                        <PlayCircle size={10} />
                        Prova em Vídeo
                      </span>
                    </div>
                  )}
                  <div className="p-3 text-[11px] font-bold text-slate-600 bg-slate-50/50">
                    {item.description}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <h3 className="text-lg font-bold text-slate-800 mb-3">Serviços Oferecidos</h3>
          <div className="grid grid-cols-2 gap-3">
            {cleaner.services.map(service => (
              <div key={service} className="flex items-center gap-2 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <CheckCircle2 size={16} className="text-green-500 flex-shrink-0" />
                <span className="text-xs font-medium text-slate-700">{service}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-32">
          <h3 className="text-lg font-bold text-slate-800 mb-3">Disponibilidade</h3>
          <div className="flex justify-between">
            {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(day => (
              <div 
                key={day}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-black border transition-colors ${
                  cleaner.availability.includes(day)
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                    : 'bg-white border-slate-100 text-slate-300'
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </section>

        <div className="fixed bottom-24 left-4 right-4 flex gap-3 z-50 md:max-w-md md:left-auto md:right-auto md:w-[calc(100%-2rem)]">
          <button 
            onClick={() => navigate('/chat')}
            className="w-14 h-14 bg-white border border-slate-200 text-blue-600 rounded-2xl flex items-center justify-center shadow-lg active:bg-blue-50"
          >
            <MessageCircle size={24} />
          </button>
          <button className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-blue-500/20 active:scale-95 transition-transform flex items-center justify-center gap-2">
            Contratar agora • R${cleaner.hourlyRate}/h
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CleanerDetail;
