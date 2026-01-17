
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Building2, Ruler, Calendar, Clock, FileText, ArrowLeft } from 'lucide-react';

const RequestForm: React.FC = () => {
  const navigate = useNavigate();
  const [propertyType, setPropertyType] = useState<'CASA' | 'APARTAMENTO'>('CASA');

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full border border-slate-100 shadow-sm">
          <ArrowLeft size={18} />
        </button>
        <h2 className="text-xl font-bold text-slate-800">Publicar Serviço</h2>
      </div>

      <div className="space-y-8">
        {/* Property Type Selection */}
        <section>
          <label className="text-sm font-bold text-slate-700 block mb-3">Tipo de Imóvel</label>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setPropertyType('CASA')}
              className={`p-4 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all ${
                propertyType === 'CASA' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'
              }`}
            >
              <Home size={32} className={propertyType === 'CASA' ? 'text-blue-600' : 'text-slate-300'} />
              <span className={`font-bold text-sm ${propertyType === 'CASA' ? 'text-blue-600' : 'text-slate-600'}`}>Casa</span>
            </button>
            <button 
              onClick={() => setPropertyType('APARTAMENTO')}
              className={`p-4 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all ${
                propertyType === 'APARTAMENTO' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'
              }`}
            >
              <Building2 size={32} className={propertyType === 'APARTAMENTO' ? 'text-blue-600' : 'text-slate-300'} />
              <span className={`font-bold text-sm ${propertyType === 'APARTAMENTO' ? 'text-blue-600' : 'text-slate-600'}`}>Apartamento</span>
            </button>
          </div>
        </section>

        {/* Details Inputs */}
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                <Ruler size={20} />
              </div>
              <div className="flex-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Tamanho (m²)</label>
                <input type="number" placeholder="Ex: 80" className="w-full text-slate-800 font-medium focus:outline-none" />
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                <Calendar size={20} />
              </div>
              <div className="flex-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Data Preferencial</label>
                <input type="date" className="w-full text-slate-800 font-medium focus:outline-none" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                <Clock size={20} />
              </div>
              <div className="flex-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Horário</label>
                <input type="time" className="w-full text-slate-800 font-medium focus:outline-none" />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 flex-shrink-0">
                <FileText size={20} />
              </div>
              <div className="flex-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Observações Extras</label>
                <textarea 
                  rows={3}
                  placeholder="Ex: Tenho pet, preciso focar na cozinha..."
                  className="w-full text-slate-800 font-medium focus:outline-none resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => {
            alert('Solicitação publicada com sucesso! Diaristas na sua região serão notificadas.');
            navigate('/');
          }}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all"
        >
          Publicar Solicitação
        </button>
      </div>
    </div>
  );
};

export default RequestForm;
