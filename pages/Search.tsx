
import React, { useMemo, useState, useEffect } from 'react';
import { Search as SearchIcon, X, SlidersHorizontal, Star, Zap, MapPin, ChevronRight, History, Check, Sparkles } from 'lucide-react';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';
import { SkeletonProductCard } from '../components/SkeletonCard';
import { categories } from '../mockData';

const PriceRangeSlider: React.FC = () => {
  const { priceRange, setPriceRange, maxAvailablePrice } = useApp();
  
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), priceRange[1] - 10000);
    setPriceRange([value, priceRange[1]]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), priceRange[0] + 10000);
    setPriceRange([priceRange[0], value]);
  };

  const formatVND = (val: number) => new Intl.NumberFormat('vi-VN').format(val) + 'đ';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center px-1">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Từ</span>
          <span className="text-sm font-black text-[#E11145] font-price">{formatVND(priceRange[0])}</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Đến</span>
          <span className="text-sm font-black text-[#E11145] font-price">{formatVND(priceRange[1])}</span>
        </div>
      </div>

      <div className="relative h-6 flex items-center">
        <div className="absolute w-full h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full" />
        <div 
          className="absolute h-1.5 bg-gradient-to-r from-[#E11145] to-[#8A1F96] rounded-full"
          style={{ 
            left: `${(priceRange[0] / maxAvailablePrice) * 100}%`, 
            right: `${100 - (priceRange[1] / maxAvailablePrice) * 100}%` 
          }}
        />
        <input 
          type="range"
          min="0"
          max={maxAvailablePrice}
          step="5000"
          value={priceRange[0]}
          onChange={handleMinChange}
          className="absolute w-full appearance-none bg-transparent pointer-events-none z-10 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#E11145] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg"
        />
        <input 
          type="range"
          min="0"
          max={maxAvailablePrice}
          step="5000"
          value={priceRange[1]}
          onChange={handleMaxChange}
          className="absolute w-full appearance-none bg-transparent pointer-events-none z-10 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#8A1F96] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg"
        />
      </div>
      
      <div className="flex justify-between text-[8px] font-black text-gray-300 uppercase tracking-widest">
         <span>0đ</span>
         <span>{formatVND(maxAvailablePrice)}</span>
      </div>
    </div>
  );
};

export const SearchPage: React.FC = () => {
  const { products, stores, searchQuery, setSearchQuery, setSelectedStore, setCurrentPage, priceRange, setPriceRange, maxAvailablePrice } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  useEffect(() => {
    if (searchQuery || selectedCategory || selectedBrand || priceRange[0] > 0 || priceRange[1] < maxAvailablePrice) {
      setIsSearching(true);
      const timer = setTimeout(() => setIsSearching(false), 800);
      return () => clearTimeout(timer);
    }
  }, [searchQuery, selectedCategory, selectedBrand, priceRange, maxAvailablePrice]);

  const brands = useMemo(() => {
    return Array.from(new Set(products.map(p => p.brand)));
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = products;
    if (searchQuery) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory) {
      list = list.filter(p => p.category === selectedCategory);
    }
    if (selectedBrand) {
      list = list.filter(p => p.brand === selectedBrand);
    }
    
    // Áp dụng lọc giá
    list = list.filter(p => p.salePrice >= priceRange[0] && p.salePrice <= priceRange[1]);
    
    return list;
  }, [products, searchQuery, selectedCategory, selectedBrand, priceRange]);

  const suggestions = [
    "Sữa Vinamilk", "Dầu ăn Simply", "Coca Cola", "Gạo ST25", "Nước tương"
  ];

  const recentSearches = [
    "Mì Hảo Hảo", "Nước rửa chén", "Gạo thơm"
  ];

  const handleStoreClick = (storeId: number) => {
    const store = stores.find(s => s.id === storeId);
    if (store) {
      setSelectedStore(store);
      setCurrentPage('store-detail');
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedBrand(null);
    setPriceRange([0, maxAvailablePrice]);
  };

  return (
    <div className="pb-24 dark:bg-gray-900 transition-colors min-h-screen">
      <div className="p-6">
        {/* Initial view when no search or category is active */}
        {!searchQuery && !selectedCategory && !selectedBrand && priceRange[0] === 0 && priceRange[1] === maxAvailablePrice && (
          <div className="animate-fade-in space-y-10">
            {/* Top Brands - Horizontally Scrollable with Refined Premium UI */}
            <section>
              <div className="flex items-center justify-between mb-6 px-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-header font-black text-gray-900 dark:text-gray-100 uppercase tracking-tighter">Đối tác Mall</h2>
                  <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 p-1 rounded-md">
                    <Check size={12} strokeWidth={4} />
                  </div>
                </div>
                <button 
                  onClick={() => setCurrentPage('favorite-stores')}
                  className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest hover:text-[#E11145] transition-colors"
                >
                  Xem tất cả
                </button>
              </div>
              
              <div className="flex gap-5 overflow-x-auto no-scrollbar pb-8 -mx-6 px-6">
                {stores.map(store => (
                  <button 
                    key={store.id} 
                    onClick={() => handleStoreClick(store.id)}
                    className="flex flex-col items-center gap-3 min-w-[90px] group transition-all"
                  >
                    <div className="relative w-20 h-20">
                      {/* Decorative outer ring */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#E11145] to-[#8A1F96] rounded-[30px] opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500" />
                      
                      <div className="relative w-full h-full bg-white dark:bg-gray-800 rounded-[28px] flex items-center justify-center p-3 shadow-soft border border-gray-100 dark:border-gray-700 group-hover:border-[#E11145]/30 group-hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                        <img src={store.logo} className="w-full h-full object-contain relative z-10 filter group-hover:brightness-105" alt={store.name} />
                        
                        {/* Premium overlay effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        
                        {/* Mall Badge */}
                        <div className="absolute -bottom-1 -right-1 bg-[#1A1A1A] text-white p-1 rounded-tl-xl rounded-br-[28px] opacity-0 group-hover:opacity-100 transition-all scale-50 group-hover:scale-100 border-t border-l border-white/20">
                           <Star size={8} fill="currentColor" />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-0.5">
                      <span className="text-[11px] font-black uppercase tracking-tighter text-gray-800 dark:text-gray-200 text-center leading-none group-hover:text-[#E11145] transition-colors">
                        {store.name.split(' ')[0]}
                      </span>
                      <span className="text-[8px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.1em]">Official</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Popular Brands Tags */}
            <section>
              <h2 className="text-xl font-header font-black text-gray-900 dark:text-gray-100 mb-5 uppercase tracking-tighter">Lọc nhanh theo hãng</h2>
              <div className="flex flex-wrap gap-2.5">
                {brands.slice(0, 8).map(b => (
                  <button 
                    key={b} 
                    onClick={() => setSelectedBrand(b)}
                    className="px-5 py-3 bg-white dark:bg-gray-800 hover:bg-pink-50 dark:hover:bg-pink-900/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-gray-400 hover:text-[#E11145] border border-gray-100 dark:border-gray-700 hover:border-pink-200 transition-all active:scale-95 shadow-sm"
                  >
                    {b}
                  </button>
                ))}
              </div>
            </section>

            {/* Popular Searches */}
            <section>
              <h2 className="text-xl font-header font-black text-gray-900 dark:text-gray-100 mb-5 uppercase tracking-tighter">Gợi ý xu hướng</h2>
              <div className="flex flex-wrap gap-2.5">
                {suggestions.map(s => (
                  <button 
                    key={s} 
                    onClick={() => setSearchQuery(s)}
                    className="px-5 py-3 bg-white dark:bg-gray-800 rounded-full text-xs font-bold text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-700 shadow-sm hover:border-[#FF6B35] hover:text-[#FF6B35] transition-all active:scale-95"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </section>

            {/* Recent Searches */}
            <section>
              <div className="flex justify-between items-center mb-5 px-1">
                <h2 className="text-xl font-header font-black text-gray-900 dark:text-gray-100 uppercase tracking-tighter">Vừa tìm kiếm</h2>
                <button className="text-[10px] text-gray-400 dark:text-gray-600 font-black uppercase tracking-widest hover:text-[#E11145] transition-colors">Xóa sạch</button>
              </div>
              <div className="space-y-3">
                {recentSearches.map(item => (
                  <button 
                    key={item} 
                    onClick={() => setSearchQuery(item)}
                    className="w-full flex items-center gap-4 py-4 px-5 bg-white dark:bg-gray-800 rounded-[28px] border border-gray-50 dark:border-gray-700 hover:shadow-md transition-all group active:scale-[0.99]"
                  >
                    <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-400 group-hover:text-blue-500 transition-colors">
                      <History size={16} />
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-300 font-bold flex-1 text-left">{item}</span>
                    <X size={16} className="text-gray-300 dark:text-gray-600 hover:text-red-500 transition-colors" onClick={(e) => { e.stopPropagation(); }} />
                  </button>
                ))}
              </div>
            </section>

            {/* Category Picker */}
            <section>
              <h2 className="text-xl font-header font-black text-gray-900 dark:text-gray-100 mb-6 uppercase tracking-tighter">Danh mục hot</h2>
              <div className="grid grid-cols-4 gap-4">
                {categories.map(cat => (
                  <button 
                    key={cat.id} 
                    onClick={() => setSelectedCategory(cat.id)}
                    className="flex flex-col items-center gap-3 group"
                  >
                    <div className="w-18 h-18 bg-white dark:bg-gray-800 rounded-[28px] flex items-center justify-center text-2xl shadow-sm border border-gray-100 dark:border-gray-700 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                      {cat.icon}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-tighter text-gray-500 dark:text-gray-400 whitespace-nowrap group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{cat.name}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Results view */}
        {(searchQuery || selectedCategory || selectedBrand || priceRange[0] > 0 || priceRange[1] < maxAvailablePrice) && (
          <div className="space-y-6 animate-fade-in mt-4">
             <div className="flex items-center justify-between mb-2">
                <div>
                   <h2 className="text-2xl font-header font-black text-gray-900 dark:text-gray-100 uppercase tracking-tighter">
                     {selectedBrand ? `Hãng: ${selectedBrand}` : (selectedCategory ? categories.find(c => c.id === selectedCategory)?.name : 'Tìm deal hời')}
                   </h2>
                   <p className="text-xs text-gray-400 dark:text-gray-500 font-bold mt-1">
                     {isSearching ? 'Đang lọc deals...' : `Có ${filteredProducts.length} sản phẩm dành cho bạn`}
                   </p>
                </div>
                <div className="flex gap-2">
                   <button 
                    onClick={handleClearFilters}
                    className="p-4 bg-gray-100 dark:bg-gray-700 rounded-2xl text-gray-500 dark:text-gray-400 active:scale-90 transition-all hover:bg-gray-200"
                   >
                     <X size={20} />
                   </button>
                   <button 
                    onClick={() => setShowFilterMenu(true)}
                    className="flex items-center gap-2 text-[10px] font-black text-[#E11145] bg-pink-50 dark:bg-pink-900/20 px-5 py-3 rounded-2xl uppercase tracking-[0.2em] active:scale-95 transition-all shadow-sm border border-pink-100 dark:border-pink-900/30"
                   >
                      <SlidersHorizontal size={14} /> Bộ lọc
                   </button>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-5">
               {isSearching ? (
                 Array.from({ length: 6 }).map((_, idx) => (
                   <SkeletonProductCard key={idx} />
                 ))
               ) : (
                 filteredProducts.map(p => (
                   <ProductCard key={p.id} product={p} />
                 ))
               )}
             </div>

             {!isSearching && filteredProducts.length === 0 && (
               <div className="flex flex-col items-center justify-center py-24 text-center px-12">
                  <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center text-5xl mb-8 shadow-inner border border-gray-100 dark:border-gray-700 grayscale opacity-40">🔍</div>
                  <h3 className="font-header font-black text-gray-900 dark:text-gray-100 mb-3 uppercase tracking-tighter text-lg">Chưa tìm thấy deal khớp</h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-bold mb-10 leading-relaxed">Đừng buồn! Hãy thử đổi từ khóa khác hoặc xóa bộ lọc để khám phá hàng ngàn deal FMCG đang chờ.</p>
                  <button 
                    onClick={handleClearFilters}
                    className="w-full max-w-[240px] bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-5 rounded-[28px] text-[10px] font-black uppercase tracking-widest shadow-xl shadow-pink-200 dark:shadow-none active:scale-95 transition-all"
                  >
                    Xem tất cả deal hot
                  </button>
               </div>
             )}
          </div>
        )}
      </div>

      {/* Filter Drawer */}
      {showFilterMenu && (
        <div className="fixed inset-0 z-[100] flex items-end animate-fade-in">
           <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowFilterMenu(false)} />
           <div className="relative bg-white dark:bg-gray-800 w-full rounded-t-[44px] p-8 shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">
              <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-8" />
              
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Bộ lọc nâng cao</h3>
                <button 
                  onClick={handleClearFilters}
                  className="text-[10px] font-black text-[#E11145] uppercase tracking-widest"
                >
                  Đặt lại
                </button>
              </div>

              {/* Price Filter */}
              <div className="mb-10">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Khoảng giá</h4>
                <PriceRangeSlider />
              </div>

              {/* Brand Filter */}
              <div className="mb-10">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Thương hiệu</h4>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                      onClick={() => setSelectedBrand(null)}
                      className={`p-5 rounded-[28px] border-2 text-left transition-all ${selectedBrand === null ? 'border-[#E11145] bg-pink-50 dark:bg-pink-900/10 text-[#E11145]' : 'border-gray-50 dark:border-gray-700 text-gray-400 hover:border-gray-200'}`}
                  >
                      <span className="text-[11px] font-black uppercase tracking-tight">Tất cả Brand</span>
                  </button>
                  {brands.map(brand => (
                    <button 
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`p-5 rounded-[28px] border-2 flex items-center justify-between transition-all ${selectedBrand === brand ? 'border-[#E11145] bg-pink-50 dark:bg-pink-900/10 text-[#E11145]' : 'border-gray-50 dark:border-gray-700 text-gray-400 hover:border-gray-200'}`}
                    >
                        <span className="text-[11px] font-black uppercase tracking-tight truncate pr-2">{brand === 'all' ? 'Khác' : brand}</span>
                        {selectedBrand === brand && <div className="bg-[#E11145] rounded-full p-1 text-white"><Check size={14} strokeWidth={4} /></div>}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => setShowFilterMenu(false)}
                className="w-full bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-5 rounded-[28px] text-[11px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
              >
                Áp dụng bộ lọc
              </button>
           </div>
        </div>
      )}
    </div>
  );
};
