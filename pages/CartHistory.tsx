
import React, { useState } from 'react';
import { ChevronLeft, Trash2, RotateCcw, Calendar, ShoppingBag, ChevronRight, X, Info } from 'lucide-react';
import { useApp } from '../AppContext';
import { CartHistoryItem } from '../types';

export const CartHistory: React.FC = () => {
  const { cartHistory, restoreCartFromHistory, deleteCartHistory, setCurrentPage } = useApp();
  const [activeTab, setActiveTab] = useState<'saved' | 'converted_to_order' | 'expired'>('saved');
  const [selectedItem, setSelectedItem] = useState<CartHistoryItem | null>(null);

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const filteredHistory = cartHistory.filter(h => h.status === activeTab);

  return (
    <div className="pb-24 dark:bg-gray-900 min-h-screen">
      <div className="bg-white dark:bg-gray-800 p-4 sticky top-0 z-10 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-4 mb-4">
           {/* Fix: Changed 'cart' to 'shopping' as 'cart' is not a valid Page type */}
           <button onClick={() => setCurrentPage('shopping')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl dark:text-white"><ChevronLeft /></button>
           <h1 className="text-xl font-header font-bold dark:text-white">📋 Lịch sử giỏ hàng</h1>
        </div>
        <div className="flex bg-gray-50 dark:bg-gray-700 p-1 rounded-xl">
           {(['saved', 'converted_to_order', 'expired'] as const).map(tab => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === tab ? 'bg-white dark:bg-gray-600 text-[#FF6B35] shadow-sm' : 'text-gray-400 dark:text-gray-500'}`}
             >
               {tab === 'saved' ? 'Đã lưu' : tab === 'converted_to_order' ? 'Đã mua' : 'Hết hạn'}
             </button>
           ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {filteredHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
             <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center text-4xl mb-4">📋</div>
             <p className="text-sm text-gray-400">Không tìm thấy giỏ hàng nào trong mục này.</p>
          </div>
        ) : (
          filteredHistory.map(history => (
            <div 
              key={history.id} 
              className="bg-white dark:bg-gray-800 rounded-[24px] p-5 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex justify-between items-start mb-4">
                 <div>
                    <h3 className="font-bold text-gray-800 dark:text-white text-sm">
                      Giỏ hàng {new Date(history.savedAt).toLocaleDateString('vi-VN')}
                    </h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {new Date(history.savedAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                 </div>
                 {history.status === 'saved' && (
                    <div className="text-[9px] font-bold text-orange-500 bg-orange-50 dark:bg-orange-900/20 px-2 py-0.5 rounded-full">
                       Hạn 7 ngày
                    </div>
                 )}
              </div>

              <div className="flex items-center gap-3 mb-4">
                 <div className="flex -space-x-3">
                    {history.items.slice(0, 3).map(it => (
                      <div key={it.id} className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-xl shadow-sm">
                        {it.product.image}
                      </div>
                    ))}
                 </div>
                 <div className="text-[10px] text-gray-500 font-bold">
                    {history.items.length} SP • {formatPrice(history.total)}
                 </div>
              </div>

              <div className="flex gap-2">
                 <button 
                  onClick={() => setSelectedItem(history)}
                  className="flex-1 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-wider"
                 >
                   Chi tiết
                 </button>
                 {history.status !== 'expired' && (
                   <button 
                    onClick={() => { if(confirm("Khôi phục giỏ hàng này?")) restoreCartFromHistory(history.id); }}
                    className="flex-1 bg-orange-50 dark:bg-orange-900/20 text-[#FF6B35] py-3 rounded-2xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                   >
                     <RotateCcw size={14} /> Khôi phục
                   </button>
                 )}
                 <button 
                  onClick={() => { if(confirm("Xóa lịch sử này?")) deleteCartHistory(history.id); }}
                  className="p-3 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-2xl"
                 >
                    <Trash2 size={16} />
                 </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end">
           <div className="bg-white dark:bg-gray-800 w-full rounded-t-[32px] max-h-[90vh] overflow-y-auto p-6 animate-slide-up">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-xl font-header font-bold text-gray-800 dark:text-white">Chi tiết giỏ hàng</h2>
                 <button onClick={() => setSelectedItem(null)} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full dark:text-white"><X size={20} /></button>
              </div>

              <div className="space-y-4 mb-8">
                 {selectedItem.items.map(it => (
                    <div key={it.id} className="flex gap-4">
                       <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-xl flex items-center justify-center text-2xl">{it.product.image}</div>
                       <div className="flex-1">
                          <h4 className="text-sm font-bold text-gray-800 dark:text-white">{it.product.name}</h4>
                          <p className="text-xs text-gray-400">{formatPrice(it.product.salePrice)} x {it.quantity}</p>
                       </div>
                       <div className="text-sm font-bold text-gray-800 dark:text-white">{formatPrice(it.product.salePrice * it.quantity)}</div>
                    </div>
                 ))}
              </div>

              <div className="border-t border-dashed border-gray-100 dark:border-gray-700 pt-4 space-y-2">
                 <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Tạm tính</span>
                    <span className="font-bold text-gray-800 dark:text-white">{formatPrice(selectedItem.subtotal)}</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Giảm giá deal</span>
                    <span className="font-bold text-green-500">-{formatPrice(selectedItem.discount)}</span>
                 </div>
                 {selectedItem.pointsUsed > 0 && (
                    <div className="flex justify-between text-sm">
                       <span className="text-gray-400">Điểm đã dùng ({selectedItem.pointsUsed}đ)</span>
                       <span className="font-bold text-green-500">-{formatPrice(selectedItem.pointsDiscount)}</span>
                    </div>
                 )}
                 <div className="flex justify-between items-center pt-2">
                    <span className="font-bold text-gray-800 dark:text-white uppercase text-xs">Tổng cộng</span>
                    <span className="text-2xl font-bold text-[#FF6B35]">{formatPrice(selectedItem.total)}</span>
                 </div>
              </div>

              <div className="mt-8 flex gap-3">
                 <button 
                  onClick={() => setSelectedItem(null)}
                  className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 py-4 rounded-2xl font-bold"
                 >
                   Đóng
                 </button>
                 <button 
                  onClick={() => { restoreCartFromHistory(selectedItem.id); setSelectedItem(null); }}
                  className="flex-1 bg-[#FF6B35] text-white py-4 rounded-2xl font-bold"
                 >
                   Khôi phục
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
