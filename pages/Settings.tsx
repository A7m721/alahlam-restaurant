import React, { useState } from 'react';
import { ArrowLeft, Bell, Moon, ChevronRight, Lock, FileText, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="min-h-screen bg-black">
      <div className="p-4 flex items-center bg-black border-b border-zinc-900 sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="text-white p-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-gold text-xl font-bold ml-4">Settings</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* General Section */}
        <section>
          <h2 className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-3 px-2">General</h2>
          <div className="bg-zinc-900 rounded-2xl overflow-hidden">
            <ToggleItem 
              icon={<Bell size={20} />} 
              label="Push Notifications" 
              value={notifications} 
              onToggle={() => setNotifications(!notifications)} 
            />
            <div className="h-[1px] bg-zinc-800 mx-4" />
            <ToggleItem 
              icon={<Moon size={20} />} 
              label="Dark Mode" 
              value={darkMode} 
              onToggle={() => setDarkMode(!darkMode)} 
            />
          </div>
        </section>

        {/* Support Section */}
        <section>
          <h2 className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-3 px-2">Support & Legal</h2>
          <div className="bg-zinc-900 rounded-2xl overflow-hidden">
            <LinkItem icon={<Lock size={20} />} label="Privacy Policy" />
            <div className="h-[1px] bg-zinc-800 mx-4" />
            <LinkItem icon={<FileText size={20} />} label="Terms of Service" />
          </div>
        </section>

        <button className="w-full flex items-center justify-center gap-2 text-red-500 font-bold py-4 mt-8 bg-zinc-900 rounded-2xl">
          <LogOut size={20} />
          Log Out
        </button>
      </div>
    </div>
  );
};

const ToggleItem: React.FC<{ icon: React.ReactNode; label: string; value: boolean; onToggle: () => void }> = ({ icon, label, value, onToggle }) => (
  <div className="flex items-center justify-between p-4">
    <div className="flex items-center gap-3 text-white">
      <div className="text-gold">{icon}</div>
      <span className="font-medium">{label}</span>
    </div>
    <div 
      onClick={onToggle}
      className={`w-12 h-7 rounded-full relative cursor-pointer transition-colors ${value ? 'bg-gold' : 'bg-zinc-700'}`}
    >
      <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all shadow-md ${value ? 'left-6' : 'left-1'}`} />
    </div>
  </div>
);

const LinkItem: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <button className="w-full flex items-center justify-between p-4 hover:bg-zinc-800/50 transition-colors">
    <div className="flex items-center gap-3 text-white">
      <div className="text-zinc-400">{icon}</div>
      <span className="font-medium">{label}</span>
    </div>
    <ChevronRight size={18} className="text-zinc-600" />
  </button>
);