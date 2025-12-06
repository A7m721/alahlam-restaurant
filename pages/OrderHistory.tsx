import React from 'react';
import { ArrowLeft, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Order } from '../types';

const MOCK_ORDERS: Order[] = [
  { id: 'ORD-001', date: 'Oct 24, 2023', total: 450, status: 'Delivered', itemsCount: 3 },
  { id: 'ORD-002', date: 'Oct 20, 2023', total: 120, status: 'Cancelled', itemsCount: 1 },
  { id: 'ORD-003', date: 'Sep 15, 2023', total: 85, status: 'Delivered', itemsCount: 1 },
];

export const OrderHistory: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black">
      <div className="p-4 flex items-center bg-black border-b border-zinc-900 sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="text-white p-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-gold text-xl font-bold ml-4">Order History</h1>
      </div>

      <div className="p-4 space-y-4">
        {MOCK_ORDERS.map((order) => (
          <div key={order.id} className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-white font-bold text-lg">#{order.id}</p>
                <p className="text-zinc-500 text-sm">{order.date}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
                <span className="text-zinc-400 text-sm">{order.itemsCount} Items</span>
                <span className="text-gold font-bold text-lg">${order.total}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => {
  const styles = {
    Delivered: { color: 'text-green-500', icon: CheckCircle, bg: 'bg-green-500/10' },
    Preparing: { color: 'text-yellow-500', icon: Clock, bg: 'bg-yellow-500/10' },
    Cancelled: { color: 'text-red-500', icon: XCircle, bg: 'bg-red-500/10' },
  };
  
  const style = styles[status];
  const Icon = style.icon;

  return (
    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${style.bg} ${style.color}`}>
      <Icon size={14} />
      <span className="text-xs font-bold">{status}</span>
    </div>
  );
};