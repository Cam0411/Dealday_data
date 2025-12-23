
import React from 'react';
import { Heart, ChevronLeft, Bell, BellOff, ShoppingCart, Trash2 } from 'lucide-react';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';

export const Saved: React.FC = () => {
  const { wishlist, products, setCurrentPage } = useApp();
  const savedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="pb-24 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="bg-white dark:bg-gray-800 p-4 sticky top-0 z-10 border-b border-gray-100 dark:border-gray-700 flex items-center gap-4">
        <button onClick={() => setCurrentPage('home')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl dark:text-white"><ChevronLeft /></button>
        <h1 className="text-xl font-header font-bold dark:text-white">❤️ Deals đã lưu</h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
          <div className="w-32 h-32 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center text-6xl mb-6">❤️</div>
          <h2 className="text-xl font-header font-bold text-gray-800 dark:text-white mb-2">Chưa lưu deal nào</h2>
          <p className="text-gray-400 dark:text-gray-500 text-sm mb-8">Hãy lưu những deal bạn quan tâm để nhận thông báo khi giá giảm thêm hoặc sắp hết hàng.</p>
          <button onClick={() => setCurrentPage('home')} className="bg-[#FF6B35] text-white px-8 py-3 rounded-2xl font-bold">Khám phá ngay</button>
        </div>
      ) : (
        <div className="p-4 space-y-4">
          <div className="bg-orange-50 dark:bg-orange-900/10 p-4 rounded-3xl flex items-center justify-between mb-2 border border-orange-100 dark:border-orange-900/20">
             <div className="flex items-center gap-3">
                <Bell className="text-[#FF6B35]" size={20} />
                <div>
                   <h4 className="text-xs font-bold text-gray-800 dark:text-white">Thông báo cho deal lưu</h4>
                   <p className="text-[10px] text-gray-500 dark:text-gray-400">Nhận tin khi deal sắp hết hạn</p>
                </div>
             </div>
             <div className="w-10 h-5 bg-[#FF6B35] rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {savedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
