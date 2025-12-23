
import React, { useState, useMemo } from 'react';
import { ChevronRight, Filter, LayoutGrid, List, Search, Map as MapIcon, X, Check, ChevronDown } from 'lucide-react';
import { useApp } from '../AppContext';
import { categories } from '../mockData';
import { ProductCard } from '../components/ProductCard';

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

export const Products: React.FC = () => {
  const { products, selectedCategory, setSelectedCategory, setCurrentPage, priceRange, setPriceRange, maxAvailablePrice } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [sortOption, setSortOption] = useState<'default' | 'priceAsc' | 'priceDesc' | 'discount'>('default');
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Lấy danh sách thương hiệu duy nhất từ sản phẩm
  const brands = useMemo(() => {
    const uniqueBrands = Array.from(new Set(products.map(p => p.brand)));
    return ['all', ...uniqueBrands];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];
    
    // Lọc theo danh mục
    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory);
    }
    
    // Lọc theo thương hiệu
    if (selectedBrand !== 'all') {
      list = list.filter(p => p.brand === selectedBrand);
    }

    // Áp dụng lọc giá
    list = list.filter(p => p.salePrice >= priceRange[0] && p.salePrice <= priceRange[1]);

    // Sắp xếp
    if (sortOption === 'priceAsc') {
      list.sort((a, b) => a.salePrice - b.salePrice);
    } else if (sortOption === 'priceDesc') {
      list.sort((a, b) => b.salePrice - a.salePrice);
    } else if (sortOption === 'discount') {
      list.sort((a, b) => b.discountPercent - a.discountPercent);
    }
    
    return list;
  }, [products, selectedCategory, selectedBrand, sortOption, priceRange]);

  const sortLabels = {
    default: 'Mặc định',
    priceAsc: 'Giá thấp đến cao',
    priceDesc: 'Giá cao đến thấp',
    discount: 'Ưu đãi tốt nhất'
  };

  const resetFilters = () => {
    setSelectedBrand('all');
    setSelectedCategory('all');
    setPriceRange([0, maxAvailablePrice]);
  };

  return (
    <div className="pb-24 dark:bg-gray-900 min-h-screen relative">
      <div className="bg-white dark:bg-gray-800 p-4 pt-12 sticky top-0 z-40 border-b border-gray-50 dark:border-gray-700">
         <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-header font-bold dark:text-white uppercase tracking-tighter">Kệ hàng</h1>
            <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-xl">
               <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 text-[#E11145] shadow-sm' : 'text-gray-400'}`}
               >
                 <LayoutGrid size={18} />
               </button>
               <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-[#E11145] shadow-sm' : 'text-gray-400'}`}
               >
                 <List size={18} />
               </button>
            </div>
         </div>

         {/* Categories Scroller */}
         <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 mb-2">
            <button 
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${selectedCategory === 'all' ? 'border-[#E11145] bg-pink-50 text-[#E11145] dark:bg-pink-900/20' : 'border-gray-50 text-gray-400 dark:border-gray-700 dark:text-gray-500'}`}
            >
              Tất cả
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border-2 flex items-center gap-2 ${selectedCategory === cat.id ? 'border-[#E11145] bg-pink-50 text-[#E11145] dark:bg-pink-900/20' : 'border-gray-50 text-gray-400 dark:border-gray-700 dark:text-gray-500'}`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
         </div>

         {/* Brands Scroller */}
         <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            <div className="flex items-center text-[10px] font-black text-gray-300 uppercase pr-2 border-r border-gray-100 dark:border-gray-700">Thương hiệu</div>
            {brands.map(brand => (
              <button 
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-4 py-1.5 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all ${selectedBrand === brand ? 'bg-[#E11145] text-white' : 'bg-gray-50 dark:bg-gray-700 text-gray-500'}`}
              >
                {brand === 'all' ? 'Tất cả Brand' : brand}
              </button>
            ))}
         </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-center mb-6">
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Danh sách deal</span>
              <span className="text-xs font-bold text-gray-800 dark:text-white">{filteredProducts.length} sản phẩm phù hợp</span>
           </div>
           <button 
            onClick={() => setShowFilterMenu(true)}
            className="flex items-center gap-2 text-[10px] font-black text-[#E11145] bg-pink-50 dark:bg-pink-900/20 px-4 py-2 rounded-xl uppercase tracking-widest active:scale-95 transition-all shadow-sm border border-pink-100 dark:border-pink-900/30"
           >
              <Filter size={14} /> Bộ lọc & Sắp xếp
           </button>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} product={p} horizontal />
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
             <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center text-4xl mb-4 grayscale opacity-50">📦</div>
             <p className="text-sm font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest">Không có deal nào phù hợp</p>
             <button 
              onClick={resetFilters}
              className="mt-4 text-[#E11145] text-xs font-black uppercase underline"
             >
               Xóa bộ lọc
             </button>
          </div>
        )}
      </div>

      {/* Filter & Sort Menu Drawer */}
      {showFilterMenu && (
        <div className="fixed inset-0 z-[100] flex items-end animate-fade-in">
           <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowFilterMenu(false)} />
           <div className="relative bg-white dark:bg-gray-800 w-full rounded-t-[44px] p-8 shadow-2xl animate-slide-up max-h-[85vh] overflow-y-auto">
              <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-6" />
              
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter">Bộ lọc nâng cao</h3>
                <button 
                  onClick={resetFilters}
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

              {/* Sort Options */}
              <div className="mb-10">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6">Sắp xếp theo</h4>
                <div className="space-y-3">
                  {(['default', 'priceAsc', 'priceDesc', 'discount'] as const).map(opt => (
                    <button 
                      key={opt}
                      onClick={() => setSortOption(opt)}
                      className={`w-full flex items-center justify-between p-5 rounded-3xl border-2 transition-all ${sortOption === opt ? 'border-[#E11145] bg-pink-50 dark:bg-pink-900/10 text-[#E11145]' : 'border-gray-50 dark:border-gray-700 text-gray-500'}`}
                    >
                        <span className="text-sm font-black uppercase tracking-tight">{sortLabels[opt]}</span>
                        {sortOption === opt && <Check size={20} />}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => setShowFilterMenu(false)}
                className="w-full py-5 bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white rounded-[28px] text-[11px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
              >
                Áp dụng
              </button>
           </div>
        </div>
      )}

      {/* Floating Map Button */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40">
        <button 
          onClick={() => setCurrentPage('explore-map')}
          className="bg-[#1A1A1A] hover:bg-black text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest shadow-2xl flex items-center gap-3 active:scale-95 transition-all"
        >
          <MapIcon size={20} />
          Xem Bản đồ
        </button>
      </div>
    </div>
  );
};
