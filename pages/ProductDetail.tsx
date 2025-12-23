
import React, { useState, useMemo } from 'react';
import { ChevronLeft, Star, Heart, Share2, MapPin, Clock, ShieldCheck, ChevronRight, Plus, Minus, ShoppingCart, Zap, ChevronDown, MessageSquare, Info, LayoutGrid } from 'lucide-react';
import { useApp } from '../AppContext';
import { ProductCard } from '../components/ProductCard';

interface AccordionItemProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, icon: Icon, children, isOpen, onToggle }) => (
  <div className="border-b border-gray-100 dark:border-gray-800 last:border-0">
    <button 
      onClick={onToggle}
      className="w-full py-5 flex items-center justify-between group transition-all"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl transition-colors ${isOpen ? 'bg-[#E11145] text-white' : 'bg-gray-50 dark:bg-gray-800 text-gray-400 group-hover:text-[#E11145]'}`}>
          <Icon size={18} />
        </div>
        <span className={`text-sm font-black uppercase tracking-tight ${isOpen ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>{title}</span>
      </div>
      <ChevronDown size={20} className={`text-gray-300 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#E11145]' : ''}`} />
    </button>
    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[1000px] opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
      {children}
    </div>
  </div>
);

export const ProductDetail: React.FC = () => {
  // Fix: Added setSelectedStore to the destructured values from useApp to resolve the 'Cannot find name' error
  const { selectedProduct, setCurrentPage, addToCart, products, setSelectedStore } = useApp();
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>('desc');

  const similarProducts = useMemo(() => {
    if (!selectedProduct) return [];
    return products
      .filter(p => p.category === selectedProduct.category && p.id !== selectedProduct.id)
      .slice(0, 4);
  }, [selectedProduct, products]);

  if (!selectedProduct) return null;

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const renderImage = () => {
    if (selectedProduct.image.startsWith('http')) {
      return <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-contain p-8 transform hover:scale-105 transition-transform duration-700" />;
    }
    return <span>{selectedProduct.image}</span>;
  };

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen pb-32 transition-colors animate-fade-in">
      {/* Header Actions */}
      <div className="fixed top-0 left-0 right-0 p-4 flex justify-between items-center z-50 pointer-events-none">
        <button 
          className="p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-xl rounded-2xl text-gray-800 dark:text-white pointer-events-auto active:scale-90 transition-all border border-gray-100 dark:border-gray-700"
          onClick={() => setCurrentPage('home')}
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2 pointer-events-auto">
          <button className="p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-xl rounded-2xl text-gray-800 dark:text-white border border-gray-100 dark:border-gray-700">
            <Share2 size={20} />
          </button>
          <button className="p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-xl rounded-2xl text-gray-800 dark:text-white border border-gray-100 dark:border-gray-700">
            <Heart size={20} />
          </button>
        </div>
      </div>

      {/* Main Image */}
      <div className="h-[420px] bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 flex items-center justify-center relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E11145] rounded-full blur-[120px]" />
         </div>
         {renderImage()}
         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
            {[1, 2, 3].map(i => (
               <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === 1 ? 'w-8 bg-[#E11145]' : 'w-2 bg-gray-200 dark:bg-gray-700'}`} />
            ))}
         </div>
      </div>

      <div className="px-6 -mt-10 relative z-10">
        <div className="bg-white dark:bg-gray-800 rounded-[44px] p-8 shadow-2xl border border-gray-50 dark:border-gray-700">
           <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="bg-pink-50 dark:bg-pink-900/20 text-[#E11145] text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest border border-pink-100/50 dark:border-pink-900/30">
                  {selectedProduct.brand}
                </span>
                <span className="bg-green-50 dark:bg-green-900/20 text-[#4CAF50] text-[10px] font-black px-3 py-1.5 rounded-xl uppercase border border-green-100/50 dark:border-green-900/30">
                  FREESHIP
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1 rounded-xl">
                 <Star size={14} fill="#FACC15" className="text-yellow-400" />
                 <span className="text-xs font-black text-gray-800 dark:text-gray-200">{selectedProduct.rating}</span>
              </div>
           </div>

           <h1 className="text-2xl font-header font-black text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
             {selectedProduct.name}
           </h1>

           <div className="flex items-center justify-between mb-10 bg-gray-50 dark:bg-gray-900/50 p-6 rounded-3xl border border-gray-100 dark:border-gray-700">
              <div>
                 <div className="text-xs text-gray-400 dark:text-gray-500 line-through font-bold mb-1">{formatPrice(selectedProduct.originalPrice)}</div>
                 <div className="text-4xl font-price font-black text-[#E11145] tracking-tighter">{formatPrice(selectedProduct.salePrice)}</div>
              </div>
              <div className="bg-[#E11145] text-white px-5 py-3 rounded-2xl shadow-xl flex flex-col items-center border border-white/10">
                 <span className="text-[10px] font-black uppercase tracking-tighter opacity-80">TIẾT KIỆM</span>
                 <span className="text-sm font-black font-price">{formatPrice(selectedProduct.originalPrice - selectedProduct.salePrice)}</span>
              </div>
           </div>

           {/* Store & Expiry Info Grid */}
           <div className="grid grid-cols-1 gap-5 mb-10">
              <div 
                onClick={() => { setSelectedStore(selectedProduct.store); setCurrentPage('store-detail'); }}
                className="flex items-center gap-4 group cursor-pointer"
              >
                 <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl text-[#2196F3] group-hover:bg-[#2196F3] group-hover:text-white transition-all shadow-sm">
                    <MapPin size={24} />
                 </div>
                 <div className="flex-1">
                    <h4 className="font-black text-gray-900 dark:text-white text-sm">{selectedProduct.store.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">{selectedProduct.store.address}</p>
                 </div>
                 <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
              </div>
              
              <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-900/30 px-5 py-4 rounded-[28px] border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-4">
                  <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-2xl text-[#FF5252]">
                      <Clock size={20} />
                  </div>
                  <div>
                      <h4 className="font-black text-gray-900 dark:text-white text-xs">Thời hạn deal</h4>
                      <p className="text-[11px] font-black mt-0.5 text-[#FF5252]">CÒN 02 NGÀY 05 GIỜ</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 border-l border-gray-200 dark:border-gray-700 pl-5">
                  <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-2xl text-[#4CAF50]">
                      <ShieldCheck size={20} />
                  </div>
                  <div>
                      <h4 className="font-black text-gray-900 dark:text-white text-xs">Trong kho</h4>
                      <p className={`text-[11px] font-black mt-0.5 ${selectedProduct.stock < 10 ? 'text-[#FF5252]' : 'text-[#4CAF50]'}`}>
                        {selectedProduct.stock < 10 ? `CHỈ CÒN ${selectedProduct.stock}` : `SẴN HÀNG`}
                      </p>
                  </div>
                </div>
              </div>
           </div>

           {/* Enhanced Details Section with Accordions */}
           <div className="mt-6 border-t border-gray-100 dark:border-gray-800 pt-2">
              <AccordionItem 
                title="Mô tả sản phẩm" 
                icon={Info} 
                isOpen={openSection === 'desc'} 
                onToggle={() => toggleSection('desc')}
              >
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                    {selectedProduct.description || "Sản phẩm FMCG chất lượng cao, được tuyển chọn kỹ lưỡng từ các thương hiệu hàng đầu. Deal tốt nhất dành cho khách hàng của DealDay."}
                  </p>
                  <ul className="grid grid-cols-1 gap-2">
                    {[
                      { l: 'Thương hiệu', v: selectedProduct.brand },
                      { l: 'Danh mục', v: selectedProduct.category },
                      { l: 'Hạn sử dụng', v: selectedProduct.expiryDate || 'Tháng 12/2025' },
                      { l: 'Xuất xứ', v: 'Việt Nam' }
                    ].map(item => (
                      <li key={item.l} className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-gray-800 last:border-0">
                         <span className="text-xs text-gray-400 font-bold uppercase tracking-tighter">{item.l}</span>
                         <span className="text-xs font-black text-gray-800 dark:text-gray-200">{item.v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AccordionItem>

              <AccordionItem 
                title={`Đánh giá (${selectedProduct.reviewCount})`} 
                icon={MessageSquare} 
                isOpen={openSection === 'review'} 
                onToggle={() => toggleSection('review')}
              >
                <div className="space-y-6">
                   <div className="flex items-center gap-6 bg-gray-50 dark:bg-gray-900/50 p-5 rounded-3xl">
                      <div className="text-center">
                         <div className="text-3xl font-black text-gray-900 dark:text-white font-price">{selectedProduct.rating}</div>
                         <div className="flex gap-0.5 mt-1 justify-center">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={8} fill={i <= Math.floor(selectedProduct.rating) ? "#FACC15" : "none"} className={i <= Math.floor(selectedProduct.rating) ? "text-yellow-400" : "text-gray-300"} />)}
                         </div>
                      </div>
                      <div className="flex-1 space-y-1.5">
                         {[5, 4, 3, 2, 1].map(stars => (
                           <div key={stars} className="flex items-center gap-3">
                              <span className="text-[10px] font-bold text-gray-400 w-2">{stars}</span>
                              <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                 <div className="bg-yellow-400 h-full" style={{ width: `${stars === 5 ? '80' : stars === 4 ? '15' : '5'}%` }} />
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>

                   {/* Sample Reviews */}
                   <div className="space-y-4">
                      {selectedProduct.reviews?.map((review) => (
                        <div key={review.id} className="p-4 border border-gray-50 dark:border-gray-800 rounded-3xl">
                           <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2">
                                 <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-xs font-black">
                                    {review.userName[0]}
                                 </div>
                                 <div>
                                    <h5 className="text-xs font-black text-gray-800 dark:text-white">{review.userName}</h5>
                                    <div className="flex gap-0.5">
                                       {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={8} fill={i < review.rating ? "#FACC15" : "none"} className={i < review.rating ? "text-yellow-400" : "text-gray-300"} />)}
                                    </div>
                                 </div>
                              </div>
                              <span className="text-[9px] text-gray-400 font-bold uppercase">{review.date}</span>
                           </div>
                           <p className="text-[11px] text-gray-500 leading-relaxed italic">"{review.comment}"</p>
                        </div>
                      )) || (
                        <div className="text-center py-6 text-xs text-gray-400 italic">Chưa có đánh giá chi tiết cho deal này</div>
                      )}
                   </div>
                </div>
              </AccordionItem>

              <AccordionItem 
                title="Deal hời tương tự" 
                icon={LayoutGrid} 
                isOpen={openSection === 'similar'} 
                onToggle={() => toggleSection('similar')}
              >
                <div className="grid grid-cols-2 gap-4">
                   {similarProducts.length > 0 ? (
                     similarProducts.map(p => (
                       <ProductCard key={p.id} product={p} />
                     ))
                   ) : (
                     <div className="col-span-2 text-center py-6 text-xs text-gray-400 italic">Không tìm thấy deal nào tương tự</div>
                   )}
                </div>
              </AccordionItem>
           </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/95 dark:bg-gray-800/95 backdrop-blur-2xl border-t border-gray-100 dark:border-gray-700 z-50 flex items-center gap-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="flex items-center bg-gray-100 dark:bg-gray-700 p-1.5 rounded-[24px]">
          <button 
            onClick={() => setQty(q => Math.max(1, q - 1))} 
            className="p-3 bg-white dark:bg-gray-600 text-gray-800 dark:text-white rounded-2xl shadow-sm hover:scale-105 transition-transform"
          >
            <Minus size={20} />
          </button>
          <span className="w-12 text-center font-black text-xl dark:text-white font-price">{qty}</span>
          <button 
            onClick={() => setQty(q => q + 1)} 
            className="p-3 bg-white dark:bg-gray-600 text-gray-800 dark:text-white rounded-2xl shadow-sm hover:scale-105 transition-transform"
          >
            <Plus size={20} />
          </button>
        </div>
        <button 
          className="flex-1 bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-4.5 rounded-[24px] font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-pink-200 dark:shadow-none active:scale-[0.98] transition-all"
          onClick={() => {
            addToCart(selectedProduct, qty);
            setCurrentPage('shopping');
          }}
        >
          <ShoppingCart size={22} strokeWidth={2.5} />
          CHỐT DEAL NGAY
        </button>
      </div>
    </div>
  );
};
