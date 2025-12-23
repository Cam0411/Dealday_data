
import React, { useState } from 'react';
import { ChevronLeft, ArrowUpCircle, ArrowDownCircle, Info } from 'lucide-react';
import { useApp } from '../AppContext';

export const PointsHistory: React.FC = () => {
  const { pointsHistory, user, setCurrentPage } = useApp();
  const [filter, setFilter] = useState<'ALL' | 'EARN' | 'REDEEM'>('ALL');

  const filtered = pointsHistory.filter(p => filter === 'ALL' || p.type === filter);

  return (
    <div className="pb-24 dark:bg-gray-900 min-h-screen">
      <div className="bg-gradient-to-br from-[#E11145] to-[#8A1F96] p-8 pt-12 text-white sticky top-0 z-10">
         <div className="flex items-center gap-4 mb-8">
            <button onClick={() => setCurrentPage('profile')} className="p-2 bg-white/20 rounded-xl"><ChevronLeft /></button>
            <h1 className="text-xl font-header font-bold">Lịch sử điểm thưởng</h1>
         </div>
         
         <div className="flex items-center justify-between">
            <div>
               <p className="text-xs uppercase font-bold tracking-widest opacity-80 mb-1">Điểm hiện có</p>
               <h2 className="text-4xl font-price font-bold">{user.points} <span className="text-lg opacity-70">điểm</span></h2>
            </div>
            <div className="bg-white/20 p-4 rounded-[32px] backdrop-blur-md border border-white/30 text-center min-w-[100px]">
               <p className="text-[10px] font-bold opacity-80 mb-1">TỔNG TÍCH LŨY</p>
               <div className="text-xl font-bold">{user.totalPointsEarned}</div>
            </div>
         </div>
      </div>

      <div className="px-6 -mt-6">
         <div className="bg-white dark:bg-gray-800 rounded-[32px] p-2 flex shadow-lg mb-6">
            {(['ALL', 'EARN', 'REDEEM'] as const).map(f => (
               <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 py-3 text-xs font-bold rounded-2xl transition-all ${filter === f ? 'bg-pink-50 dark:bg-pink-900/20 text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
               >
                 {f === 'ALL' ? 'Tất cả' : f === 'EARN' ? 'Nhận điểm' : 'Dùng điểm'}
               </button>
            ))}
         </div>
         {/* ... (phần còn lại giữ nguyên structure) ... */}
         <div className="space-y-4">
            {filtered.map(item => (
              <div key={item.id} className="bg-white dark:bg-gray-800 p-4 rounded-3xl flex items-center gap-4 border border-gray-50 dark:border-gray-700 shadow-sm">
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.type === 'EARN' ? 'bg-green-50 dark:bg-green-900/20 text-green-500' : 'bg-red-50 dark:bg-red-900/20 text-red-500'}`}>
                    {item.type === 'EARN' ? <ArrowUpCircle size={24} /> : <ArrowDownCircle size={24} />}
                 </div>
                 <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-800 dark:text-white">{item.description}</h4>
                    <p className="text-[10px] text-gray-400">{new Date(item.timestamp).toLocaleDateString('vi-VN')}</p>
                 </div>
                 <div className={`text-lg font-bold ${item.type === 'EARN' ? 'text-green-500' : 'text-[#E11145]'}`}>
                    {item.type === 'EARN' ? '+' : ''}{item.amount}
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};
