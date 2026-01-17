
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Camera, DollarSign, Briefcase, Calendar, Star, ShieldCheck } from 'lucide-react';

const CleanerRegistration: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const services = [
    'Faxina Simples', 'Faxina Pesada', 'Pós-Obra', 
    'Limpeza de Cozinha', 'Passadoria', 'Limpeza de Vidros',
    'Organização de Armários', 'Área Externa'
  ];

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      alert('Cadastro de Diarista enviado para análise! Em breve você começará a receber pedidos.');
      navigate('/profile');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-2 bg-white rounded-full border border-slate-100 shadow-sm">
          <ArrowLeft size={18} />
        </button>
        <h2 className="text-xl font-bold text-slate-800">Trabalhe conosco</h2>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${step >= i ? 'bg-blue-600' : 'bg-slate-200'}`} />
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Seu Perfil Profissional</h3>
            <p className="text-slate-500 text-sm px-4">Conte para os clientes um pouco sobre você e sua experiência.</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400 relative border-2 border-dashed border-slate-300">
              <Camera size={32} />
              <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-1.5 rounded-full border-2 border-white shadow-md">
                <Check size={14} />
              </div>
            </div>
            <span className="text-[10px] font-bold text-slate-400 mt-3 uppercase tracking-wider">Foto de Perfil</span>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Descrição do Perfil</label>
              <textarea 
                rows={4}
                placeholder="Ex: Diarista com 10 anos de experiência, focada em organização e capricho..."
                className="w-full text-slate-800 font-medium focus:outline-none resize-none text-sm"
              />
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                <DollarSign size={20} />
              </div>
              <div className="flex-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Preço por Hora (R$)</label>
                <input type="number" placeholder="35" className="w-full text-slate-800 font-bold focus:outline-none" />
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Serviços e Especialidades</h3>
            <p className="text-slate-500 text-sm px-4">Selecione os tipos de limpeza que você realiza.</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {services.map(service => (
              <button 
                key={service}
                onClick={() => toggleService(service)}
                className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                  selectedServices.includes(service) ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'
                }`}
              >
                <span className={`font-semibold text-sm ${selectedServices.includes(service) ? 'text-blue-700' : 'text-slate-600'}`}>{service}</span>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                  selectedServices.includes(service) ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'
                }`}>
                  {selectedServices.includes(service) && <Check size={12} />}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Quase lá! 🚀</h3>
            <p className="text-slate-500 text-sm px-4">Revise as informações e finalize sua conta de prestadora.</p>
          </div>

          <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck size={24} className="text-blue-200" />
              <div>
                <h4 className="font-bold">Verificação de Segurança</h4>
                <p className="text-[10px] text-blue-100">Seu perfil passará por uma análise de 24h.</p>
              </div>
            </div>
            
            <div className="bg-white/10 p-4 rounded-2xl border border-white/20 text-xs leading-relaxed">
              Ao clicar em finalizar, você concorda com nossos Termos de Uso e Política de Privacidade para prestadores de serviço.
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h4 className="font-bold text-slate-800 flex items-center gap-2">
              <Star size={18} className="text-yellow-500" />
              Benefícios do Diarista Pro
            </h4>
            <ul className="space-y-3">
              {[
                'Receba pagamentos direto no app',
                'Seguro contra acidentes leves',
                'Acesso a clube de descontos em produtos',
                'Suporte prioritário 24/7'
              ].map((b, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                  <div className="w-1 h-1 bg-blue-600 rounded-full" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <button 
        onClick={handleNext}
        className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all"
      >
        {step < 3 ? 'Próximo Passo' : 'Finalizar Cadastro'}
      </button>

      {step === 1 && (
        <p className="text-center text-[10px] text-slate-400 font-medium px-8">
          Sua segurança é nossa prioridade. Todos os dados são criptografados.
        </p>
      )}
    </div>
  );
};

export default CleanerRegistration;
