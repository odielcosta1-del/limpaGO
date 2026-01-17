
import React from 'react';
import { MOCK_CHATS, MOCK_CLEANERS } from '../constants';
import { Search, ChevronRight } from 'lucide-react';

const ChatPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Mensagens</h2>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text"
          placeholder="Pesquisar conversas..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <div className="space-y-2">
        {MOCK_CHATS.map(chat => {
          const cleaner = MOCK_CLEANERS.find(c => c.id === chat.participants[1]);
          return (
            <div 
              key={chat.id}
              className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-slate-100 active:bg-slate-50 transition-colors"
            >
              <div className="relative">
                <img src={cleaner?.photo} className="w-14 h-14 rounded-full object-cover" alt="" />
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h4 className="font-bold text-slate-800 truncate">{cleaner?.name}</h4>
                  <span className="text-[10px] text-slate-400 font-medium">{chat.timestamp}</span>
                </div>
                <p className="text-sm text-slate-500 truncate">{chat.lastMessage}</p>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChatPage;
