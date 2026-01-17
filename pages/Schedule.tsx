
import React from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, CheckCircle, MessageSquare } from 'lucide-react';

const SchedulePage: React.FC = () => {
  const appointments = [
    {
      id: 1,
      cleaner: 'Maria Silva',
      date: 'Amanhã, 14 de Maio',
      time: '08:30',
      status: 'Confirmado',
      address: 'Rua das Flores, 123 - Apto 42'
    },
    {
      id: 2,
      cleaner: 'Ana Oliveira',
      date: 'Sexta, 17 de Maio',
      time: '13:00',
      status: 'Pendente',
      address: 'Rua das Flores, 123 - Apto 42'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Minha Agenda</h2>
        <div className="flex items-center gap-1 text-blue-600 font-bold text-[10px] uppercase">
          <MessageSquare size={14} />
          Avaliação Mútua
        </div>
      </div>
      
      <div className="space-y-4">
        {appointments.map(app => (
          <div key={app.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
                  app.status === 'Confirmado' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
                }`}>
                  {app.status}
                </span>
                <h4 className="font-bold text-slate-800 text-lg mt-2">{app.cleaner}</h4>
              </div>
              <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
                <CalendarIcon size={24} />
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CalendarIcon size={16} />
                <span>{app.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>às {app.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span className="truncate">{app.address}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 flex gap-3">
              <button className="flex-1 py-2 text-sm font-bold text-slate-500 bg-slate-50 rounded-lg active:bg-slate-100">
                Cancelar
              </button>
              <button className="flex-1 py-2 text-sm font-bold text-white bg-blue-600 rounded-lg shadow-md active:scale-95 transition-transform">
                Detalhes
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-indigo-50 p-5 rounded-3xl border border-indigo-100">
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm">
            <CheckCircle size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-indigo-900 text-sm">Comunidade de Confiança</h4>
            <p className="text-indigo-700/70 text-[10px] leading-tight">
              Após cada serviço, você avalia a profissional e ela avalia você. Isso garante um ambiente seguro para todos!
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Dica de Segurança</p>
        <p className="text-xs text-slate-600">Pagamentos pelo Pix garantem sua nota máxima como contratante!</p>
      </div>
    </div>
  );
};

export default SchedulePage;
