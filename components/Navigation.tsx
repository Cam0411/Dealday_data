
import React from 'react';
import { Home, Search, ShoppingBasket, User, Bell, Users, LayoutGrid, MapPin, Mic, Camera, ChevronDown, ShoppingCart } from 'lucide-react';
import { useApp } from '../AppContext';

export const Header: React.FC = () => {
  const { currentPage, setCurrentPage, setSearchQuery, cart, user } = useApp();
  
  return (
    <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl p-4 pt-12 pb-4 border-b border-gray-100 dark:border-gray-700 transition-colors shadow-sm">
      <div className="flex justify-between items-center mb-4 px-1">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setCurrentPage('home')}>
          <div className="w-9 h-9 bg-gradient-to-br from-[#E11145] to-[#8A1F96] rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg">DD</div>
          <div className="flex flex-col">
             <div className="flex items-center gap-1">
                <MapPin size={10} className="text-[#E11145]" />
                <span className="text-[10px] font-bold text-gray-800 dark:text-gray-200 truncate max-w-[120px]">{user.location.address}</span>
                <ChevronDown size={10} className="text-gray-400" />
             </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
           {/* Giỏ hàng nổi bật trên Header cố định */}
           <button 
             onClick={() => setCurrentPage('shopping')}
             className="relative p-2.5 bg-gray-50 dark:bg-gray-700 rounded-2xl text-gray-800 dark:text-white border border-gray-100 dark:border-gray-600 shadow-sm active:scale-90 transition-all"
           >
              <ShoppingCart size={20} strokeWidth={2.5} />
              {cart.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E11145] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full border-2 border-white dark:border-gray-800 animate-bounce">
                  {cart.items.length}
                </span>
              )}
           </button>
           <button className="relative p-2.5 bg-gray-50 dark:bg-gray-700 rounded-2xl text-gray-400">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-gray-800"></span>
           </button>
        </div>
      </div>

      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input 
          type="text" 
          placeholder="Bạn đang cần mua gì?"
          className="w-full bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white placeholder-gray-400 rounded-2xl py-3 pl-11 pr-16 outline-none text-sm border-2 border-transparent focus:border-pink-100 transition-all shadow-inner"
          onFocus={() => setCurrentPage('search')}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-300 border-l border-gray-200 dark:border-gray-700 pl-3">
           <Mic size={18} className="hover:text-[#E11145] transition-colors cursor-pointer" />
           <Camera size={18} className="hover:text-[#E11145] transition-colors cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export const BottomNav: React.FC = () => {
  const { currentPage, setCurrentPage, cart } = useApp();
  
  const tabs = [

    { id: 'products', icon: LayoutGrid, label: 'Kệ hàng' },
    { id: 'community', icon: Users, label: 'Họp chợ' },
        { id: 'home', icon: Home, label: 'Trang Chủ' },
    { id: 'shopping', icon: ShoppingBasket, label: 'Đi Chợ' },
    { id: 'profile', icon: User, label: 'Tôi' },
  ];

  return (
    <div className="px-4 pb-6 bg-white/95 dark:bg-gray-800/95 border-t border-gray-100 dark:border-gray-700">
      <nav className="max-w-md mx-auto flex justify-around items-center py-3 px-1">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            onClick={() => setCurrentPage(tab.id as any)}
            className={`flex flex-col items-center gap-1 transition-all flex-1 ${currentPage === tab.id ? 'text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
          >
            <div className={`relative p-2 rounded-2xl transition-all duration-300 ${
              currentPage === tab.id 
                ? 'bg-pink-50 dark:bg-pink-900/20 scale-105' 
                : 'hover:bg-gray-50 dark:hover:bg-gray-700/30'
            }`}>
              <tab.icon size={22} fill={currentPage === tab.id ? 'currentColor' : 'none'} strokeWidth={2.5} />
              {tab.id === 'shopping' && cart.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E11145] text-white text-[8px] font-black px-1.5 py-0.5 rounded-full border border-white dark:border-gray-800">
                   {cart.items.length}
                </span>
              )}
            </div>
            <span className="text-[9px] font-black uppercase tracking-tighter">
              {tab.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};
