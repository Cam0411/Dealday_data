
import React from 'react';
import { ChevronLeft, Plus, ChevronRight, Clock } from 'lucide-react';
import { useApp } from '../AppContext';

export const ShoppingPlans: React.FC = () => {
  const { setCurrentPage, shoppingPlans } = useApp();

  return (
    <div className="min-h-screen dark:bg-gray-900 bg-[#FDFDFD] flex flex-col pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md px-4 pt-12 pb-4 flex items-center justify-between border-b border-gray-50 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentPage('shopping')}
            className="p-2 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-800 dark:text-white active:scale-90 transition-all"
          >
            <ChevronLeft size={22} />
          </button>
          <h1 className="text-xl font-black font-header text-blue-600">Kế hoạch Mua Sắm</h1>
        </div>
        <button className="p-2 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-400 text-[10px] font-black uppercase">Ngày</button>
      </div>

      <div className="p-5 flex flex-col items-center">
        <button className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center text-gray-400 mb-6 active:scale-90 transition-all border border-black/5">
           <Plus size={24} />
        </button>

        <div className="w-full space-y-6">
          {shoppingPlans.map((plan, idx) => (
            <div key={idx} className={`${plan.color} dark:bg-gray-800 rounded-[32px] p-6 shadow-sm border border-black/5 relative overflow-hidden group`}>
               <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-black text-gray-800 dark:text-white text-lg leading-tight">{plan.title}</h4>
                    <p className="text-[10px] text-gray-500 font-bold mt-1 uppercase tracking-wider">{plan.date}</p>
                    <p className="text-[9px] text-gray-400 font-medium italic mt-0.5">{plan.remainingTime}</p>
                  </div>
               </div>

               <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    {plan.productIcons.map((icon, i) => (
                      <div key={i} className="w-10 h-10 bg-white/50 dark:bg-gray-700/50 rounded-xl flex items-center justify-center text-xl shadow-sm border border-white dark:border-gray-600">
                        {icon}
                      </div>
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">+{plan.productCount} sản phẩm</span>
               </div>

               {plan.countdown && (
                 <div className="mt-4 flex items-center justify-end gap-2 text-red-500">
                    <span className="text-[9px] font-bold uppercase">Ưu đãi kết thúc sau:</span>
                    <span className="text-xl font-price font-black tracking-tighter">{plan.countdown}</span>
                 </div>
               )}

               <button className="absolute bottom-6 right-6 w-10 h-10 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center text-red-500 shadow-md group-active:scale-90 transition-all border border-black/5">
                  <ChevronRight size={20} />
               </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
