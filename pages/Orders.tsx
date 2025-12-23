
import React, { useState } from 'react';
import { Package, Clock, CheckCircle2, QrCode, Receipt, XCircle } from 'lucide-react';
import { useApp } from '../AppContext';

export const Orders: React.FC = () => {
  const { orders, setCurrentPage, cancelOrder, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'processing' | 'completed'>('all');
  const [showCancelConfirm, setShowCancelConfirm] = useState<string | null>(null);

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const filteredOrders = orders.filter(o => {
    if (activeTab === 'all') return true;
    if (activeTab === 'processing') return o.status === 'ordered' || o.status === 'preparing';
    if (activeTab === 'completed') return o.status === 'ready' || o.status === 'completed';
    return true;
  });

  const getStatusInfo = (status: string) => {
    switch(status) {
      case 'ordered': return { label: 'Đã đặt hàng', icon: <Package size={16} />, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/10' };
      case 'preparing': return { label: 'Đang chuẩn bị', icon: <Clock size={16} />, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/10' };
      case 'ready': return { label: 'Sẵn sàng lấy', icon: <CheckCircle2 size={16} />, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/10' };
      case 'cancelled': return { label: 'Đã hủy', icon: <XCircle size={16} />, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/10' };
      default: return { label: 'Hoàn thành', icon: <CheckCircle2 size={16} />, color: 'text-gray-400', bg: 'bg-gray-50 dark:bg-gray-800' };
    }
  };

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 p-8 text-center animate-fade-in">
        <div className="w-32 h-32 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center text-6xl mb-6 shadow-inner border border-gray-100 dark:border-gray-700">📦</div>
        <h2 className="text-xl font-header font-black text-gray-800 dark:text-white mb-2 uppercase tracking-tighter">Chưa có đơn hàng nào</h2>
        <p className="text-gray-400 text-sm mb-8 font-medium">Săn ngay những deal hot để hưởng ưu đãi thành viên!</p>
        <button 
          onClick={() => setCurrentPage('products')} 
          className="bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white px-10 py-4 rounded-[24px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
        >
          Bắt đầu mua sắm
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24 animate-fade-in">
      <div className="p-4 pt-2">
        <div className="flex bg-gray-100 dark:bg-gray-900 p-1.5 rounded-[22px] mb-8 border border-gray-200/50 dark:border-gray-700/50">
           {(['all', 'processing', 'completed'] as const).map(tab => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all duration-300 ${activeTab === tab ? 'bg-white dark:bg-gray-800 text-[#E11145] shadow-lg' : 'text-gray-400'}`}
             >
               {tab === 'all' ? 'Tất cả' : tab === 'processing' ? 'Đang xử lý' : 'Đã lấy hàng'}
             </button>
           ))}
        </div>

        <div className="space-y-6">
          {filteredOrders.map(order => {
            const status = getStatusInfo(order.status);
            
            return (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-[36px] overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group hover:shadow-xl transition-all duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-6">
                     <div className="space-y-1">
                       <span className="text-[10px] font-black text-gray-300 dark:text-gray-500 uppercase tracking-widest">Đơn hàng #{order.id}</span>
                       <h3 className="text-[15px] font-black text-gray-800 dark:text-white line-clamp-1 leading-none">{order.items[0].product.store.name}</h3>
                     </div>
                     <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-2xl ${status.bg} ${status.color} text-[9px] font-black uppercase tracking-tighter shadow-sm border border-current/10`}>
                        {status.icon}
                        {status.label}
                     </div>
                  </div>

                  <div className="flex items-center gap-5 mb-6 bg-gray-50/50 dark:bg-gray-900/50 p-4 rounded-3xl border border-gray-100 dark:border-gray-700">
                     <div className="flex -space-x-5">
                        {order.items.slice(0, 3).map((it, i) => (
                          <div key={it.product.id} className="w-12 h-12 rounded-[18px] bg-white dark:bg-gray-800 border-4 border-gray-50 dark:border-gray-900 flex items-center justify-center text-xl shadow-sm overflow-hidden z-[10]" style={{ zIndex: 10 - i }}>
                            <img src={it.product.image} className="w-full h-full object-contain p-2" alt="Product" />
                          </div>
                        ))}
                     </div>
                     <div className="flex-1">
                        <div className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-0.5">Giá trị đơn hàng</div>
                        <div className="text-lg font-black text-[#E11145] font-price tracking-tighter">{formatPrice(order.totalAmount)}</div>
                     </div>
                  </div>

                  <div className="flex gap-3">
                     <button 
                        onClick={() => setCurrentPage('profile')}
                        className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white h-14 rounded-[20px] text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all"
                     >
                        <Receipt size={18} /> Biên lai
                     </button>
                     <button 
                        className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-[20px] flex items-center justify-center shadow-sm active:scale-90 transition-all border border-blue-100/30"
                     >
                        <QrCode size={24} />
                     </button>
                     {order.status === 'ordered' && (
                       <button 
                        onClick={() => setShowCancelConfirm(order.id)}
                        className="w-14 h-14 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-[20px] flex items-center justify-center shadow-sm active:scale-90 transition-all border border-red-100/30"
                       >
                         <XCircle size={24} />
                       </button>
                     )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showCancelConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-end">
           <div className="bg-white dark:bg-gray-800 w-full rounded-t-[44px] p-8 animate-slide-up shadow-2xl border-t border-white/10">
              <div className="w-14 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-10"></div>
              <div className="flex flex-col items-center text-center mb-8">
                <h2 className="text-2xl font-header font-black text-gray-800 dark:text-white mb-3 uppercase tracking-tighter">Hủy đơn hàng?</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed max-w-[280px]">Vui lòng thông báo cho cửa hàng nếu bạn đã thanh toán trước đó.</p>
              </div>
              <div className="flex flex-col gap-3">
                 <button 
                  onClick={() => { cancelOrder(showCancelConfirm!); setShowCancelConfirm(null); showToast("Đã hủy đơn hàng."); }}
                  className="w-full bg-[#E11145] text-white h-16 rounded-[28px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
                 >
                   XÁC NHẬN HỦY
                 </button>
                 <button 
                  onClick={() => setShowCancelConfirm(null)}
                  className="w-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white h-16 rounded-[28px] font-black uppercase tracking-widest active:scale-95 transition-all"
                 >
                   QUAY LẠI
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
