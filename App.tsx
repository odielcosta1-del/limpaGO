
import React, { useState, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { 
  Home as HomeIcon, 
  Search as SearchIcon, 
  MessageCircle, 
  Calendar, 
  User as UserIcon,
  PlusCircle,
  Bell,
  Briefcase
} from 'lucide-react';

import HomePage from './pages/Home';
import SearchPage from './pages/Search';
import ChatPage from './pages/Chat';
import SchedulePage from './pages/Schedule';
import ProfilePage from './pages/Profile';
import CleanerDetail from './pages/CleanerDetail';
import RequestForm from './pages/RequestForm';
import CleanerRegistration from './pages/CleanerRegistration';
import CleanerDashboard from './pages/CleanerDashboard';

type UserRole = 'CLIENT' | 'CLEANER';

interface RoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) throw new Error('useRole must be used within RoleProvider');
  return context;
};

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { role } = useRole();

  const navItems = [
    { icon: <HomeIcon size={24} />, label: role === 'CLEANER' ? 'Painel' : 'Início', path: '/' },
    { icon: <SearchIcon size={24} />, label: 'Buscar', path: '/search' },
    { icon: <MessageCircle size={24} />, label: 'Chat', path: '/chat' },
    { icon: <Calendar size={24} />, label: 'Agenda', path: '/schedule' },
    { icon: <UserIcon size={24} />, label: 'Perfil', path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50 md:max-w-md md:mx-auto shadow-lg">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const activeColor = role === 'CLEANER' ? 'text-indigo-600' : 'text-blue-600';
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? activeColor : 'text-slate-400'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

const Header = () => {
  const { role } = useRole();
  return (
    <header className="sticky top-0 bg-white border-b border-slate-100 px-4 py-4 flex justify-between items-center z-40 md:max-w-md md:mx-auto">
      <div className="flex items-center gap-2">
        <div className={`w-8 h-8 ${role === 'CLEANER' ? 'bg-indigo-600' : 'bg-blue-600'} rounded-lg flex items-center justify-center transition-colors`}>
          <span className="text-white font-bold text-lg">{role === 'CLEANER' ? 'D' : 'L'}</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800 leading-none">{role === 'CLEANER' ? 'DiaristaPro' : 'LimpJá'}</h1>
          <span className={`text-[10px] font-bold ${role === 'CLEANER' ? 'text-indigo-400' : 'text-blue-400'} uppercase tracking-tighter`}>
            {role === 'CLEANER' ? 'Modo Prestador' : 'Modo Cliente'}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4 text-slate-600">
        <button className="relative">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">3</span>
        </button>
      </div>
    </header>
  );
};

function App() {
  const [role, setRole] = useState<UserRole>('CLIENT');

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      <Router>
        <div className="min-h-screen pb-24 bg-slate-50 md:max-w-md md:mx-auto md:shadow-2xl md:border-x md:border-slate-200">
          <Header />
          <main className="px-4 py-6">
            <Routes>
              <Route path="/" element={role === 'CLIENT' ? <HomePage /> : <CleanerDashboard />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/cleaner/:id" element={<CleanerDetail />} />
              <Route path="/request" element={<RequestForm />} />
              <Route path="/register-cleaner" element={<CleanerRegistration />} />
            </Routes>
          </main>
          <BottomNav />
          
          {role === 'CLIENT' && (
            <button 
              onClick={() => window.location.hash = '#/request'}
              className="fixed bottom-20 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl flex items-center justify-center active:scale-95 transition-transform z-50"
            >
              <PlusCircle size={32} />
            </button>
          )}
        </div>
      </Router>
    </RoleContext.Provider>
  );
}

export default App;
