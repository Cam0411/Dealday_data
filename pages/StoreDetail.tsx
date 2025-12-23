
import React, { useState, useMemo } from 'react';
import { ChevronLeft, Share2, Heart, Star, MapPin, ChevronRight, Zap, Play, ShoppingCart, Clock, Filter, Sparkles, ChevronDown, ArrowLeft } from 'lucide-react';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';

export const StoreDetail: React.FC = () => {
  const { selectedStore, setCurrentPage, products, addToCart, setSelectedProduct } = useApp();
  const [activeTab, setActiveTab] = useState('Cửa hàng');

  if (!selectedStore) return null;

  const storeProducts = useMemo(() => 
    products.filter(p => p.store.id === selectedStore.id),
    [products, selectedStore.id]
  );
  
  const hotDeals = useMemo(() => 
    storeProducts.filter(p => p.isHotDeal),
    [storeProducts]
  );

  const tabs = ['Cửa hàng', 'Tất cả Deal', 'Danh mục', 'Đánh giá'];

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  return (
    <div className="min-h-screen bg-[#FDFDFD] dark:bg-gray-900 pb-24 transition-colors animate-fade-in overflow-x-hidden">
      {/* Premium Banner Section */}
      <div className="relative h-80 overflow-hidden shadow-2xl">
        <img 
          src={selectedStore.banner} 
          className="w-full h-full object-cover" 
          alt="Store Banner"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70"></div>
        
        {/* Header Actions */}
        <div className="absolute top-12 left-0 right-0 px-6 flex justify-between items-center z-20">
           <button 
             onClick={() => setCurrentPage('home')}
             className="p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white border border-white/30 shadow-2xl active:scale-90 transition-all hover:bg-white/40"
           >
             <ArrowLeft size={24} />
           </button>
           <div className="flex gap-3">
              <button className="p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white border border-white/30 shadow-2xl active:scale-90 transition-all hover:bg-white/40">
                <Heart size={22} />
              </button>
              <button className="p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white border border-white/30 shadow-2xl active:scale-90 transition-all hover:bg-white/40">
                <Share2 size={22} />
              </button>
           </div>
        </div>
      </div>

      {/* Store Info Overlay */}
      <div className="relative px-6 -mt-16 mb-12 z-30">
        <div className="bg-white dark:bg-gray-800 rounded-[40px] p-8 shadow-xl border border-gray-100 dark:border-gray-700">
           <div className="flex flex-col items-center">
              <div className="w-28 h-28 rounded-3xl border-4 border-white dark:border-gray-800 shadow-xl overflow-hidden bg-white -mt-20 mb-4 p-2 transition-transform hover:scale-105 duration-300">
                 <img src={selectedStore.logo} className="w-full h-full object-contain" alt="Store Logo" />
              </div>
              
              <div className="text-center mb-6">
                 <h1 className="text-2xl font-header font-black text-gray-900 dark:text-white tracking-tight uppercase mb-2">
                   {selectedStore.name}
                 </h1>
                 <div className="flex items-center justify-center gap-3">
                    <div className="flex items-center gap-1 text-yellow-500 font-bold">
                       <Star size={16} fill="currentColor" />
                       <span className="text-sm">{selectedStore.rating}</span>
                    </div>
                    <span className="text-gray-300 dark:text-gray-600">|</span>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">{selectedStore.reviewCount.toLocaleString()} đánh giá</span>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4 w-full">
                 <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-2xl flex items-center gap-3 border border-gray-100 dark:border-gray-700">
                    <div className="p-2 bg-white dark:bg-gray-800 rounded-lg text-blue-500 shadow-sm">
                       <MapPin size={18} />
                    </div>
                    <span className="text-xs font-black text-gray-700 dark:text-gray-300">{selectedStore.distance} km</span>
                 </div>
                 <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-2xl flex items-center gap-3 border border-gray-100 dark:border-gray-700">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                    <span className="text-xs font-black text-green-600 uppercase">Mở cửa</span>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Tabs - Sticky */}
      <div className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl border-b border-gray-100 dark:border-gray-700 flex no-scrollbar overflow-x-auto px-6">
         {tabs.map(tab => (
           <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 min-w-[120px] py-5 text-[10px] font-black uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-[#E11145]' : 'text-gray-400 dark:text-gray-500'}`}
           >
             {tab}
             {activeTab === tab && (
               <div className="absolute bottom-0 left-8 right-8 h-1 bg-[#E11145] rounded-t-full shadow-[0_-2px_10px_rgba(225,17,69,0.3)]" />
             )}
           </button>
         ))}
      </div>

      <div className="px-6 space-y-16 mt-12 pb-12">
        {/* Deal Siêu Hời Section */}
        <section className="animate-fade-in">
           <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-pink-50 dark:bg-pink-900/20 rounded-2xl flex items-center justify-center text-[#E11145] border border-pink-100 dark:border-pink-900/30">
                    <Zap size={24} fill="currentColor" />
                 </div>
                 <div>
                    <h2 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Deal siêu hời</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Săn ngay trong 24h</p>
                 </div>
              </div>
              <button className="w-10 h-10 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm rounded-xl flex items-center justify-center text-gray-400 hover:text-[#E11145] transition-all hover:scale-105">
                <ChevronRight size={20} />
              </button>
           </div>

           <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 -mx-6 px-6">
              {hotDeals.map(p => (
                <div 
                  key={p.id} 
                  className="min-w-[220px] bg-white dark:bg-gray-800 rounded-[32px] p-5 shadow-soft border border-gray-100 dark:border-gray-700 transition-all hover:shadow-xl hover:-translate-y-2 duration-300 cursor-pointer group"
                  onClick={() => { setSelectedProduct(p); setCurrentPage('product-detail'); }}
                >
                   {/* Product Image Wrapper */}
                   <div className="h-40 bg-gray-50 dark:bg-gray-700/40 rounded-3xl mb-5 flex items-center justify-center relative overflow-hidden group-hover:bg-white dark:group-hover:bg-gray-700 transition-colors duration-300">
                      <img 
                        src={p.image} 
                        className="w-full h-full object-contain p-6 transform group-hover:scale-110 transition-transform duration-500" 
                        alt={p.name} 
                      />
                      <div className="absolute top-3 left-3">
                         <div className="bg-[#E11145] text-white text-[9px] font-black px-2.5 py-1 rounded-xl shadow-lg border border-white/20">
                           -{p.discountPercent}%
                         </div>
                      </div>
                   </div>
                   
                   <div className="px-1 mb-6">
                      <p className="text-[9px] font-black text-[#E11145] uppercase tracking-widest mb-1.5 opacity-80">{p.brand}</p>
                      <h4 className="text-[14px] font-black text-gray-900 dark:text-white line-clamp-2 leading-tight tracking-tight min-h-[2.5rem] group-hover:text-[#E11145] transition-colors">{p.name}</h4>
                      <div className="mt-3 flex flex-col">
                        <span className="text-[10px] text-gray-300 dark:text-gray-600 font-bold line-through mb-0.5">{formatPrice(p.originalPrice)}</span>
                        <span className="text-xl font-price font-black text-[#E11145] tracking-tighter leading-none">{formatPrice(p.salePrice)}</span>
                      </div>
                   </div>

                   <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(p, 1); }}
                    className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all hover:bg-[#E11145] hover:text-white dark:hover:bg-[#E11145] flex items-center justify-center gap-2"
                   >
                     <ShoppingCart size={16} strokeWidth={2.5} /> Chốt deal
                   </button>
                </div>
              ))}
           </div>
        </section>

        {/* Sản phẩm khác Section */}
        <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
           <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-100 dark:border-blue-900/30">
                    <Filter size={24} />
                 </div>
                 <div>
                    <h2 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Sản phẩm khác</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Danh sách deal của shop</p>
                 </div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-xl border border-gray-100 dark:border-gray-700">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sắp xếp</span>
                <ChevronDown size={14} className="text-gray-400" />
              </div>
           </div>

           <div className="grid grid-cols-2 gap-5">
              {storeProducts.map(p => (
                <div key={p.id} className="transition-transform duration-300 hover:-translate-y-1">
                  <ProductCard product={p} />
                </div>
              ))}
           </div>

           {/* Load More Stylized */}
           <div className="mt-12 flex justify-center">
              <button className="px-10 py-5 bg-white dark:bg-gray-800 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl text-gray-400 font-black text-[10px] uppercase tracking-widest hover:border-[#E11145] hover:text-[#E11145] transition-all flex items-center gap-3 active:scale-95">
                Xem thêm deal <ChevronDown size={16} />
              </button>
           </div>
        </section>
      </div>
    </div>
  );
};
