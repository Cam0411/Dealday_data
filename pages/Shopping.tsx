
import React, { useState } from 'react';
import { ShoppingBag, ClipboardList, ChevronLeft, ChevronRight, Clock, MapPin, Zap, TrendingUp, Sparkles, PlusCircle, ArrowLeft, MoreHorizontal, ShoppingBasket, Truck, Heart } from 'lucide-react';
import { Cart } from './Cart';
import { Orders } from './Orders';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';

export const Shopping: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cart' | 'orders'>('cart');
  const { setCurrentPage, previousPage, wishlist, products, user, cart } = useApp();

  const handleBack = () => {
    // Danh sách các trang hợp lệ để quay lại, tránh vòng lặp vô tận
    const validPreviousPages = [
      'home', 
      'products', 
      'community', 
      'profile', 
      'search', 
      'saved', 
      'store-detail', 
      'product-detail',
      'favorite-stores',
      'shopping-plans'
    ];
    
    if (previousPage && validPreviousPages.includes(previousPage)) {
      setCurrentPage(previousPage as any);
    } else {
      setCurrentPage('home');
    }
  };

  const savedProducts = products.filter(p => wishlist.includes(p.id)).slice(0, 4);

  return (
    <div className="min-h-screen dark:bg-gray-900 bg-white flex flex-col pb-24 transition-colors overflow-x-hidden">
      {/* Premium Header with Functional Back Button */}
      <div className="bg-white/95 dark:bg-gray-800/95 glass-effect p-6 pt-12 sticky top-0 z-50 border-b border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center gap-5">
              <button 
                onClick={handleBack} 
                className="p-3.5 bg-gray-50 dark:bg-gray-700 hover:bg-pink-50 dark:hover:bg-pink-900/20 text-gray-800 dark:text-white rounded-2xl transition-all active:scale-90 border border-gray-100 dark:border-gray-600 shadow-soft group focus:outline-none focus:ring-2 focus:ring-[#E11145]/20"
                aria-label="Quay lại"
              >
                <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <div>
                <h1 className="text-2xl font-black font-header text-gray-900 dark:text-white tracking-tighter uppercase leading-none">Giỏ hàng</h1>
                <div className="flex items-center gap-1.5 mt-2">
                   <div className="w-1.5 h-1.5 bg-[#E11145] rounded-full animate-pulse" />
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">{cart.items.length} món đang chờ</p>
                </div>
              </div>
           </div>
           
           <button 
              onClick={() => setCurrentPage('shopping-plans')}
              className="p-3.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-2xl active:scale-90 transition-all border border-blue-100 dark:border-blue-900/30 shadow-soft"
              aria-label="Kế hoạch mua sắm"
            >
              <PlusCircle size={24} />
            </button>
        </div>

        {/* Tab Switcher with Premium Animation */}
        <div className="flex bg-gray-100/60 dark:bg-gray-900/60 p-1.5 rounded-[24px] border border-gray-100 dark:border-gray-700 relative">
           <div 
             className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] bg-white dark:bg-gray-700 rounded-[18px] shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${activeTab === 'orders' ? 'translate-x-full' : ''}`} 
           />
           <button 
            onClick={() => setActiveTab('cart')}
            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-[18px] text-[11px] font-black uppercase tracking-widest transition-all relative z-10 ${activeTab === 'cart' ? 'text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
           >
             <ShoppingBasket size={20} fill={activeTab === 'cart' ? 'currentColor' : 'none'} strokeWidth={2.5} />
             Giỏ món ({cart.items.length})
           </button>
           <button 
            onClick={() => setActiveTab('orders')}
            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-[18px] text-[11px] font-black uppercase tracking-widest transition-all relative z-10 ${activeTab === 'orders' ? 'text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
           >
             <ClipboardList size={20} fill={activeTab === 'orders' ? 'currentColor' : 'none'} strokeWidth={2.5} />
             Lịch sử
           </button>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {activeTab === 'cart' ? (
          <div className="animate-fade-in py-8 space-y-12">
            <Cart />

            {/* Recommendation Section */}
            <div className="px-6 space-y-8">
               <div className="flex justify-between items-center px-1">
                 <div className="flex items-center gap-3">
                    <h2 className="text-xl font-black font-header text-gray-900 dark:text-white uppercase tracking-tighter">Deal đã thích</h2>
                    <Heart size={18} className="text-red-500 fill-red-500 animate-pulse" />
                 </div>
                 <button 
                   onClick={() => setCurrentPage('saved')}
                   className="text-[11px] text-[#E11145] font-black uppercase tracking-widest bg-pink-50 dark:bg-pink-900/20 px-4 py-2 rounded-full active:scale-95 transition-all"
                 >
                   Xem hết
                 </button>
               </div>
               
               {savedProducts.length === 0 ? (
                 <div className="p-16 text-center bg-gray-50 dark:bg-gray-800/40 rounded-[44px] border-2 border-dashed border-gray-100 dark:border-gray-700 flex flex-col items-center">
                   <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-3xl flex items-center justify-center text-3xl shadow-soft mb-6 grayscale opacity-40">🛍️</div>
                   <p className="text-xs text-gray-400 font-bold italic uppercase tracking-widest opacity-60">Thả tim deal hời để xem tại đây</p>
                 </div>
               ) : (
                 <div className="grid grid-cols-2 gap-5">
                   {savedProducts.map(p => (
                     <ProductCard key={p.id} product={p} />
                   ))}
                 </div>
               )}
            </div>
          </div>
        ) : (
          <div className="flex-1 animate-fade-in overflow-y-auto no-scrollbar">
            <Orders />
          </div>
        )}
      </div>
    </div>
  );
};
