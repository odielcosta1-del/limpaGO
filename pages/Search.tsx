
import React, { useState } from 'react';
import { Search as SearchIcon, Filter, Star, MapPin } from 'lucide-react';
import { MOCK_CLEANERS } from '../constants';
import { useNavigate } from 'react-router-dom';

const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filters = ['Todos', 'Faxina Pesada', 'Vidros', 'Pós-Obra', 'Passadoria'];

  const filteredCleaners = MOCK_CLEANERS.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'Todos' || c.services.includes(activeFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text"
          placeholder="Buscar por nome ou serviço..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border transition-all ${
              activeFilter === filter 
                ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                : 'bg-white border-slate-100 text-slate-600'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredCleaners.length > 0 ? (
          filteredCleaners.map(cleaner => (
            <div 
              key={cleaner.id}
              onClick={() => navigate(`/cleaner/${cleaner.id}`)}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-4 active:scale-[0.98] transition-transform"
            >
              <img src={cleaner.photo} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" alt="" />
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-bold text-slate-800">{cleaner.name}</h4>
                  <div className="flex items-center gap-1 text-yellow-500 font-bold text-xs">
                    <Star size={12} fill="currentColor" />
                    {cleaner.rating}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-slate-400 text-[10px] mb-1">
                  <MapPin size={10} />
                  {cleaner.location}
                </div>
                <div className="flex flex-wrap gap-1">
                  {cleaner.services.slice(0, 2).map(s => (
                    <span key={s} className="bg-slate-50 text-slate-500 text-[9px] px-1.5 py-0.5 rounded font-medium border border-slate-100">
                      {s}
                    </span>
                  ))}
                  {cleaner.services.length > 2 && (
                    <span className="text-slate-400 text-[9px] font-medium">+{cleaner.services.length - 2}</span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="text-blue-600 font-bold text-sm">R${cleaner.hourlyRate}</div>
                <div className="text-[9px] text-slate-400 font-medium">por hora</div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500">Nenhum profissional encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
