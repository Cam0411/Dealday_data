
import React, { useState, useMemo } from 'react';
import { ChevronLeft, MapPin, Star, ShoppingCart, X, Navigation, Filter, Crosshair, Search, RefreshCw } from 'lucide-react';
import { useApp } from '../AppContext';
import { Product } from '../types';
import { categories } from '../mockData';

export const ExploreMap: React.FC = () => {
  const { setCurrentPage, products, setSelectedProduct, addToCart } = useApp();
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeCat, setActiveCat] = useState<string>('all');
  const [showSearchArea, setShowSearchArea] = useState(false);

  // Markers phân bổ rõ rệt quanh trung tâm Quận 1
  const allMarkers = useMemo(() => [
    { top: '35%', left: '45%', productId: 1 },
    { top: '50%', left: '70%', productId: 5 },
    { top: '65%', left: '30%', productId: 10 },
    { top: '25%', left: '80%', productId: 14 },
    { top: '80%', left: '60%', productId: 20 },
    { top: '45%', left: '20%', productId: 25 },
    { top: '58%', left: '55%', productId: 3 },
    { top: '38%', left: '28%', productId: 7 },
    { top: '72%', left: '82%', productId: 12 },
    { top: '18%', left: '48%', productId: 18 },
  ], []);

  const filteredMarkers = useMemo(() => {
    if (activeCat === 'all') return allMarkers;
    return allMarkers.filter(m => {
      const p = products.find(prod => prod.id === m.productId);
      return p?.category === activeCat;
    });
  }, [activeCat, allMarkers, products]);

  const formatPrice = (p: number) => {
    if (p >= 1000000) return (p / 1000000).toFixed(1) + 'tr';
    if (p >= 1000) return (p / 1000) + 'k';
    return p + 'đ';
  };

  const handleMarkerClick = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (product) setActiveProduct(product);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-white dark:bg-gray-900 flex flex-col overflow-hidden animate-fade-in">
      
      {/* FIXED HEADER OVERLAY - Không di chuyển khi lướt map */}
      <div className="fixed top-0 left-0 right-0 z-50 p-4 pt-10 pointer-events-none">
        <div className="max-w-md mx-auto space-y-3">
          <div className="flex items-center gap-3 pointer-events-auto">
            <button 
              onClick={() => setCurrentPage('products')}
              className="p-3.5 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl text-gray-800 dark:text-white active:scale-90 transition-all border border-gray-100 dark:border-gray-700"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex-1 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-1 flex items-center border border-gray-100 dark:border-gray-700">
               <div className="flex-1 flex items-center gap-2 px-3 py-2 border-r border-gray-50 dark:border-gray-700">
                  <Search size={18} className="text-[#E11145]" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter leading-none">Vị trí</span>
                    <span className="text-xs font-bold text-gray-800 dark:text-white truncate">Quận 1, TP.HCM</span>
                  </div>
               </div>
               <button className="p-3 text-gray-400">
                  <Filter size={18} />
               </button>
            </div>
          </div>

          {/* Categories Scroller - Fixed pointer events */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 pointer-events-auto">
            <button 
              onClick={() => setActiveCat('all')}
              className={`px-5 py-2.5 rounded-2xl text-[11px] font-bold whitespace-nowrap shadow-xl border transition-all ${activeCat === 'all' ? 'bg-[#1A1A1A] text-white border-transparent' : 'bg-white dark:bg-gray-800 text-gray-500 border-gray-100 dark:border-gray-700'}`}
            >
              Tất cả Deal
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`px-5 py-2.5 rounded-2xl text-[11px] font-bold whitespace-nowrap shadow-xl border flex items-center gap-2 transition-all ${activeCat === cat.id ? 'bg-[#1A1A1A] text-white border-transparent' : 'bg-white dark:bg-gray-800 text-gray-500 border-gray-100 dark:border-gray-700'}`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>

          {/* "Search this area" Button - Tự động hiện khi người dùng lướt map (giả lập) */}
          <div className="flex justify-center pt-2">
            <button 
              className="bg-white dark:bg-gray-800 px-6 py-2.5 rounded-full shadow-2xl border border-gray-100 dark:border-gray-700 text-xs font-bold text-gray-800 dark:text-white flex items-center gap-2 pointer-events-auto animate-bounce hover:bg-gray-50 transition-colors"
              onClick={() => setShowSearchArea(false)}
            >
              <RefreshCw size={14} className="text-[#E11145]" />
              Tìm ở khu vực này
            </button>
          </div>
        </div>
      </div>

      {/* MAP ENGINE */}
      <div className="relative flex-1 bg-gray-100">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.532654986446!2d106.68944167427152!3d10.770455559305399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f3db3797ec9%3A0x9bcf4447d9784c4e!2zTmd1eeG7hW4gVsSDbiBUcsOhbmcsIELhur9uIFRow6BuaCwgUXXhuq1uIDEsIFRow6BuaCBwaOG7kSBI4buTIENow60gTWluaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1766058073559!5m2!1svi!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale-[20%] opacity-90"
        ></iframe>

        {/* CUSTOM PINS - FIXED TO MAP COORDINATES SIMULATION */}
        {filteredMarkers.map((marker, idx) => {
          const product = products.find(p => p.id === marker.productId);
          if (!product) return null;
          const isActive = activeProduct?.id === product.id;

          return (
            <div 
              key={idx}
              style={{ top: marker.top, left: marker.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer transition-all duration-300 ${isActive ? 'z-40 scale-125' : 'z-30'}`}
              onClick={() => handleMarkerClick(product.id)}
            >
               {/* Airbnb Style Price Tag */}
               <div className={`
                 relative px-3 py-1.5 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-all duration-300 border
                 ${isActive 
                   ? 'bg-[#E11145] text-white border-white' 
                   : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-gray-100 dark:border-gray-700 hover:scale-110'}
               `}>
                 <span className="font-price font-extrabold text-[13px] tracking-tight">
                    {formatPrice(product.salePrice)}
                 </span>
                 
                 {/* Pin Indicator Tail */}
                 <div className={`
                   absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-r border-b
                   ${isActive ? 'bg-[#E11145] border-white' : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700'}
                 `} />
               </div>

               {/* Active Indicator Ring */}
               {isActive && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-pink-500/10 rounded-full animate-ping pointer-events-none" />
               )}
            </div>
          );
        })}

        {/* User Current Location Pin */}
        <div className="absolute top-[55%] left-[52%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
           <div className="relative flex items-center justify-center">
              <div className="absolute w-12 h-12 bg-blue-500/20 rounded-full animate-pulse" />
              <div className="w-5 h-5 bg-blue-600 rounded-full border-2 border-white shadow-2xl" />
           </div>
        </div>

        {/* Map Control Buttons */}
        <div className="fixed right-4 bottom-40 flex flex-col gap-3 z-50">
           <button className="p-4 bg-white dark:bg-gray-800 shadow-2xl rounded-2xl text-gray-700 dark:text-white active:scale-90 transition-all border border-gray-100 dark:border-gray-700 hover:bg-gray-50">
              <Crosshair size={22} />
           </button>
           <button className="p-4 bg-[#E11145] shadow-2xl rounded-2xl text-white active:scale-90 transition-all border border-white/20">
              <Navigation size={22} />
           </button>
        </div>
      </div>

      {/* PRODUCT SLIDE CARD (AIRBNB STYLE) */}
      {activeProduct && (
        <div className="fixed bottom-10 left-0 right-0 z-[60] px-4 animate-fade-in">
           <div 
             className="max-w-md mx-auto bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-[32px] p-4 flex gap-4 shadow-[0_30px_70px_rgba(0,0,0,0.4)] border border-white/50 dark:border-gray-700 relative overflow-hidden group"
             onClick={() => {
               setSelectedProduct(activeProduct);
               setCurrentPage('product-detail');
             }}
           >
              <button 
                onClick={(e) => { e.stopPropagation(); setActiveProduct(null); }}
                className="absolute top-3 right-3 p-2 bg-gray-100/80 dark:bg-gray-700/80 rounded-full text-gray-500 hover:text-red-500 transition-colors z-10"
              >
                <X size={16} />
              </button>

              <div className="w-32 h-32 bg-gray-50 dark:bg-gray-700 rounded-[24px] flex items-center justify-center shrink-0 overflow-hidden shadow-inner border border-gray-100 dark:border-gray-600">
                {activeProduct.image.startsWith('http') ? (
                  <img src={activeProduct.image} className="w-full h-full object-contain p-3 group-hover:scale-110 transition-transform duration-700" />
                ) : (
                  <span className="text-6xl">{activeProduct.image}</span>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between py-1 pr-6">
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="bg-pink-50 dark:bg-pink-900/30 text-[#E11145] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">-{activeProduct.discountPercent}% OFF</span>
                    <span className="text-[10px] text-gray-400 font-bold">• {activeProduct.store.name}</span>
                  </div>
                  <h3 className="text-base font-bold text-gray-800 dark:text-white leading-tight mb-2 line-clamp-2">{activeProduct.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star size={14} fill="#FACC15" className="text-yellow-400" />
                    <span className="text-xs font-bold text-gray-800 dark:text-gray-300">{activeProduct.rating}</span>
                    <span className="text-[10px] text-gray-400 ml-1">({activeProduct.reviewCount})</span>
                  </div>
                </div>
                
                <div className="flex items-end justify-between">
                   <div className="flex flex-col">
                     <span className="text-xs text-gray-400 line-through mb-[-2px]">{new Intl.NumberFormat('vi-VN').format(activeProduct.originalPrice)}đ</span>
                     <span className="text-2xl font-black text-[#E11145] font-price tracking-tighter">
                        {new Intl.NumberFormat('vi-VN').format(activeProduct.salePrice)}đ
                     </span>
                   </div>
                   <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(activeProduct, 1); }}
                    className="bg-gradient-to-br from-[#E11145] to-[#8A1F96] text-white p-3 rounded-2xl shadow-xl active:scale-90 transition-all"
                   >
                     <ShoppingCart size={20} />
                   </button>
                </div>
              </div>
           </div>
        </div>
      )}

      {/* EMPTY HINT OVERLAY */}
      {!activeProduct && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 px-6 py-3.5 bg-gray-900/90 backdrop-blur-md text-white text-[11px] font-bold rounded-full shadow-2xl z-40 flex items-center gap-3 pointer-events-none border border-white/10 animate-pulse">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
          CHỌN MỘT MỨC GIÁ ĐỂ XEM DEAL
        </div>
      )}
    </div>
  );
};
