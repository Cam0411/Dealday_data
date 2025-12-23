
import React from 'react';
import { ChevronLeft, Package, Clock, CheckCircle2, QrCode, Phone, XCircle, ChevronRight, ShoppingBag } from 'lucide-react';
import { useApp } from '../AppContext';
import { Order } from '../types';

export const OrderTracking: React.FC = () => {
  const { orders, setCurrentPage } = useApp();

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center dark:bg-gray-900">
        <div className="w-32 h-32 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-6xl mb-6">📦</div>
        <h2 className="text-xl font-header font-bold text-gray-800 dark:text-white mb-2">Bạn chưa có đơn hàng</h2>
        <p className="text-gray-400 dark:text-gray-500 text-sm mb-8">Hãy săn những deal FMCG hời nhất ngay bây giờ.</p>
        <button 
          onClick={() => setCurrentPage('home')}
          className="bg-[#FF6B35] text-white px-8 py-3 rounded-2xl font-bold"
        >
          Săn Deal Ngay
        </button>
      </div>
    );
  }

  const getStatusInfo = (status: string) => {
    switch(status) {
      case 'ordered': return { label: 'Đã đặt hàng', icon: <Package size={18} />, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' };
      case 'preparing': return { label: 'Đang chuẩn bị', icon: <Clock size={18} />, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' };
      case 'ready': return { label: 'Sẵn sàng lấy', icon: <CheckCircle2 size={18} />, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' };
      default: return { label: 'Hoàn thành', icon: <CheckCircle2 size={18} />, color: 'text-gray-400', bg: 'bg-gray-50 dark:bg-gray-700' };
    }
  };

  return (
    <div className="pb-24 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="bg-white dark:bg-gray-800 p-4 sticky top-0 z-10 flex items-center justify-between border-b border-gray-50 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <button onClick={() => setCurrentPage('profile')} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl dark:text-white"><ChevronLeft /></button>
          <h1 className="text-xl font-header font-bold dark:text-white">Lịch sử mua hàng</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {orders.map(order => {
          const status = getStatusInfo(order.status);
          return (
            <div key={order.id} className="bg-white dark:bg-gray-800 rounded-[32px] overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="p-5">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-xs font-bold text-gray-400 dark:text-gray-500 block mb-0.5">Mã đơn hàng</span>
                    <span className="font-header font-bold text-gray-800 dark:text-white text-lg">#{order.id}</span>
                  </div>
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${status.bg} ${status.color} text-[10px] font-bold uppercase tracking-wider`}>
                    {status.icon}
                    {status.label}
                  </div>
                </div>

                <div className="flex gap-4 mb-6">
                  {order.items.slice(0, 3).map(item => (
                    <div key={item.product.id} className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-xl flex items-center justify-center text-2xl relative">
                      {item.product.image}
                      {item.quantity > 1 && (
                        <span className="absolute -top-1 -right-1 bg-[#1A1A1A] dark:bg-white dark:text-black text-white text-[8px] px-1 rounded-full">{item.quantity}</span>
                      )}
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-xl flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500">
                      +{order.items.length - 3}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-2xl">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 block font-bold uppercase mb-1">Thời gian nhận</span>
                    <span className="text-xs font-bold text-gray-800 dark:text-white">{order.pickupTime.date === 'today' ? 'Hôm nay' : 'Ngày mai'}, {order.pickupTime.slot}</span>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-2xl">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 block font-bold uppercase mb-1">Tổng cộng</span>
                    <span className="text-xs font-bold text-[#FF6B35]">{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                   <button className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2">
                     <Phone size={14} /> Gọi shop
                   </button>
                   <button className="flex-1 bg-gradient-to-r from-[#FF6B35] to-[#F7931E] text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 shadow-md">
                     <QrCode size={14} /> Xem mã QR
                   </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
