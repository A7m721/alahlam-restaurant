import React from 'react';
import { ArrowLeft, User, Mail, Phone, MapPin, Edit2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Profile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="p-4 flex items-center bg-black sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="text-white p-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-gold text-xl font-bold ml-4">My Profile</h1>
      </div>

      <div className="p-6">
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-28 h-28 rounded-full bg-zinc-800 border-2 border-gold flex items-center justify-center mb-4 relative">
            <User size={48} className="text-gold" />
            <button className="absolute bottom-0 right-0 bg-gold text-black p-2 rounded-full border-4 border-black">
              <Edit2 size={14} />
            </button>
          </div>
          <h2 className="text-white text-2xl font-bold">Guest User</h2>
          <p className="text-gray-500">Gold Member</p>
        </div>

        {/* Info Cards */}
        <div className="space-y-4">
          <ProfileItem icon={<Mail size={20} />} label="Email" value="guest@alahlam.com" />
          <ProfileItem icon={<Phone size={20} />} label="Phone" value="+1 234 567 890" />
          <ProfileItem icon={<MapPin size={20} />} label="Address" value="Dubai, UAE" />
        </div>
        
        <div className="mt-12 p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 text-center">
             <p className="text-gray-400 text-sm mb-2">Total Orders</p>
             <p className="text-3xl font-bold text-gold">12</p>
        </div>
      </div>
    </div>
  );
};

const ProfileItem: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="flex items-center bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
    <div className="text-gold p-2 bg-black rounded-lg mr-4">{icon}</div>
    <div>
      <p className="text-gray-500 text-xs uppercase tracking-wider">{label}</p>
      <p className="text-white font-medium">{value}</p>
    </div>
  </div>
);