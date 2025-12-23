
import React from 'react';
import { ShoppingCart, Star, Zap, Heart, Plus } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../AppContext';

interface ProductCardProps {
  product: Product;
  horizontal?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, horizontal }) => {
  const { setSelectedProduct, setCurrentPage, addToCart, wishlist, toggleWishlist } = useApp();
  const isSaved = wishlist.includes(product.id);

  const handleOpenDetail = () => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const renderImage = (className: string) => {
    if (product.image.startsWith('http')) {
      return (
        <img 
          src={product.image} 
          alt={product.name} 
          loading="lazy"
          decoding="async"
          width="200"
          height="200"
          className={`${className} object-contain transition-opacity duration-500`}
          onLoad={(e) => (e.currentTarget.style.opacity = '1')}
          style={{ opacity: 0 }}
        />
      );
    }
    return <span className={className}>{product.image}</span>;
  };

  if (horizontal) {
    return (
      <div 
        className="bg-white dark:bg-gray-800 rounded-[32px] p-4 flex gap-4 shadow-soft border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all active:scale-[0.98] relative overflow-hidden group cursor-pointer h-[136px]"
        onClick={handleOpenDetail}
      >
        <div className="absolute top-0 left-0 z-20">
           <div className="bg-gradient-to-br from-[#FF0055] to-[#FF4D00] text-white px-3 py-1 rounded-br-[20px] text-[10px] font-black shadow-lg border-r border-b border-white/20 uppercase tracking-tighter">
             -{product.discountPercent}%
           </div>
        </div>

        <div className="w-28 h-28 bg-gray-50 dark:bg-gray-700 rounded-[24px] flex items-center justify-center shrink-0 overflow-hidden border border-gray-100 dark:border-gray-600 transition-transform group-hover:scale-105">
          {renderImage("w-full h-full p-3")}
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
           <div>
              <p className="text-[9px] text-[#E11145] font-black uppercase tracking-widest mb-1 opacity-70">{product.brand}</p>
              <h3 className="text-sm font-black text-gray-900 dark:text-gray-100 line-clamp-2 leading-tight pr-4">{product.name}</h3>
              <div className="flex items-center gap-1 mt-1.5">
                 <Star size={12} fill="#FACC15" className="text-yellow-400" />
                 <span className="text-[10px] font-bold text-gray-500">{product.rating}</span>
              </div>
           </div>
           <div className="flex items-end justify-between">
              <div>
                <span className="text-xs text-gray-300 dark:text-gray-600 line-through font-bold tracking-tighter block">{formatPrice(product.originalPrice)}</span>
                <span className="text-base font-black text-[#E11145] font-price tracking-tighter leading-none">{formatPrice(product.salePrice)}</span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
                className="bg-gray-900 dark:bg-white p-3 rounded-2xl text-white dark:text-gray-900 shadow-xl active:scale-90 transition-all hover:bg-[#E11145] dark:hover:bg-[#E11145] hover:text-white"
              >
                <Plus size={20} strokeWidth={3} />
              </button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="product-card-hover bg-white dark:bg-gray-800 rounded-[40px] overflow-hidden flex flex-col relative group shadow-soft border border-gray-100 dark:border-gray-700 cursor-pointer"
      onClick={handleOpenDetail}
    >
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <button 
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          className={`p-3 rounded-2xl shadow-lg transition-all active:scale-90 ${isSaved ? 'bg-red-50 dark:bg-red-900/20 text-red-500 border border-red-100 dark:border-red-900/30' : 'bg-white/90 dark:bg-gray-700/90 glass-effect text-gray-400 border border-white/20'}`}
        >
          <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>
      
      {product.isHotDeal && (
        <div className="absolute top-4 left-4 z-10">
           <div className="bg-[#E11145] text-white p-2.5 rounded-2xl shadow-xl flex items-center border border-white/20 animate-pulse">
              <Zap size={14} fill="currentColor" />
           </div>
        </div>
      )}

      {/* Fixed aspect ratio wrapper to prevent layout shift */}
      <div className="aspect-square bg-gray-50 dark:bg-gray-700/40 flex items-center justify-center relative overflow-hidden">
        <div className="w-full h-full p-8 group-hover:scale-110 transition-transform duration-700 drop-shadow-2xl flex items-center justify-center">
          {renderImage("w-full h-full")}
        </div>
        <div className="absolute bottom-4 left-4">
           <div className="bg-gradient-to-br from-[#FF0055] to-[#FF4D00] text-white px-3 py-1 rounded-xl text-[10px] font-black shadow-lg border border-white/30 transform -rotate-3 group-hover:rotate-0 transition-transform">
             -{product.discountPercent}%
           </div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="text-[9px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-[0.2em] mb-2">{product.brand}</div>
        <h3 className="text-[15px] font-black text-gray-800 dark:text-white line-clamp-2 mb-3 min-h-[44px] leading-tight tracking-tight group-hover:text-[#E11145] transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1.5 mb-5 bg-gray-50 dark:bg-gray-700/50 w-max px-3 py-1 rounded-full">
          <Star size={12} fill="#FACC15" className="text-yellow-400" />
          <span className="text-[11px] font-black text-gray-700 dark:text-gray-300">{product.rating}</span>
          <span className="text-[10px] text-gray-400 font-bold ml-1 opacity-60">({product.reviewCount})</span>
        </div>

        <div className="mt-auto">
          <div className="text-[11px] text-gray-300 dark:text-gray-600 line-through mb-1 font-bold uppercase tracking-tighter">{formatPrice(product.originalPrice)}</div>
          <div className="flex items-center justify-between">
            <div className="text-[20px] font-black text-[#E11145] font-price tracking-tighter">{formatPrice(product.salePrice)}</div>
            <button 
              className="p-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-[20px] shadow-xl active:scale-90 transition-all hover:bg-[#E11145] dark:hover:bg-[#E11145] hover:text-white border-2 border-transparent"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, 1);
              }}
            >
              <ShoppingCart size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
