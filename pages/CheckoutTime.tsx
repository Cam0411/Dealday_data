
import React, { useState } from 'react';
import { ChevronLeft, X, ChevronRight, Check, Clock, Calendar, Store, ArrowRight, Zap } from 'lucide-react';
import { useApp } from '../AppContext';

export const CheckoutTime: React.FC = () => {
  const { setCurrentPage, checkoutData, placeOrder, cart } = useApp();
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const [selectedSlot, setSelectedSlot] = useState("17:00 - 18:00");

  const timeSlots = [
    "08:00 - 09:00", "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00",
    "14:00 - 15:00", "15:00 - 16:00", "16:00 - 17:00", "17:00 - 18:00",
    "18:00 - 19:00", "19:00 - 20:00"
  ];

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return { day: d.getDate(), month: d.getMonth() + 1, label: i === 0 ? 'Hôm nay' : `Thứ ${d.getDay() === 0 ? 'CN' : d.getDay() + 1}` };
  });

  const handlePlaceOrder = () => {
    if (!checkoutData) {
      setCurrentPage('shopping');
      return;
    }
    const dateStr = `${selectedDay}/10/2025`; // Giả định tháng 10 cho demo
    placeOrder(checkoutData.phone, checkoutData.email, { date: dateStr, slot: selectedSlot });
  };

  const storeName = cart.items.length > 0 ? cart.items[0].product.store.name : "Cửa hàng DealDay";

  return (
    <div className="min-h-screen bg-[#FDFDFD] dark:bg-gray-900 flex flex-col p-6 pt-12 animate-fade-in transition-colors">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-10">
        <button 
          onClick={() => setCurrentPage('shopping')}
          className="p-3.5 bg-gray-50 dark:bg-gray-800 rounded-2xl text-gray-800 dark:text-white shadow-sm"
        >
          <ChevronLeft size={22} />
        </button>
        <div>
           <h1 className="text-xl font-header font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-none text-center">Xác nhận hẹn</h1>
           <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1.5 text-center">Bước cuối để nhận deal</p>
        </div>
        <button 
          onClick={() => setCurrentPage('shopping')}
          className="p-3.5 bg-gray-50 dark:bg-gray-800 rounded-2xl text-gray-800 dark:text-white shadow-sm"
        >
          <X size={22} />
        </button>
      </div>

      {/* Hero Store Info */}
      <div className="bg-gradient-to-br from-[#E11145] to-[#8A1F96] rounded-[44px] p-8 mb-8 relative overflow-hidden text-white shadow-2xl">
         <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mb-4 border border-white/30">
               <Store size={32} />
            </div>
            <h2 className="text-lg font-black font-header leading-tight mb-1 uppercase tracking-tighter">
              {storeName}
            </h2>
            <p className="text-[10px] opacity-70 font-bold uppercase tracking-widest">Địa điểm nhận hàng của bạn</p>
         </div>
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
         <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 bg-black/10 rounded-full blur-xl" />
      </div>

      {/* Date Selector */}
      <div className="mb-10">
         <div className="flex items-center gap-3 mb-6 px-2">
            <div className="w-8 h-8 bg-pink-50 dark:bg-pink-900/20 rounded-xl flex items-center justify-center text-[#E11145]">
               <Calendar size={18} />
            </div>
            <h3 className="font-header font-black text-gray-800 dark:text-white uppercase tracking-tighter text-sm">Chọn ngày đến lấy</h3>
         </div>

         <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6">
            {days.map(d => (
              <button 
                key={d.day}
                onClick={() => setSelectedDay(d.day)}
                className={`min-w-[80px] h-28 rounded-[32px] flex flex-col items-center justify-center gap-2 transition-all border-2 ${selectedDay === d.day ? 'bg-[#E11145] border-[#E11145] text-white shadow-xl scale-105' : 'bg-white dark:bg-gray-800 border-gray-50 dark:border-gray-700 text-gray-400'}`}
              >
                <span className="text-[10px] font-black uppercase tracking-tighter">{d.label}</span>
                <span className="text-2xl font-price font-black tracking-tighter">{d.day}</span>
                <span className="text-[9px] font-bold opacity-60 uppercase">T.{d.month}</span>
              </button>
            ))}
         </div>
      </div>

      {/* Time Slot Picker */}
      <div className="mb-12">
         <div className="flex items-center gap-3 mb-6 px-2">
            <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600">
               <Clock size={18} />
            </div>
            <h3 className="font-header font-black text-gray-800 dark:text-white uppercase tracking-tighter text-sm">Khung giờ dự kiến</h3>
         </div>

         <div className="grid grid-cols-2 gap-3">
            {timeSlots.map(slot => (
              <button 
                key={slot}
                onClick={() => setSelectedSlot(slot)}
                className={`py-4 rounded-[20px] text-xs font-black uppercase tracking-tighter transition-all border-2 flex items-center justify-center gap-2 ${selectedSlot === slot ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 text-blue-600 shadow-sm' : 'bg-white dark:bg-gray-800 border-gray-50 dark:border-gray-700 text-gray-400'}`}
              >
                 {selectedSlot === slot && <Zap size={12} fill="currentColor" />}
                 {slot}
              </button>
            ))}
         </div>
      </div>

      {/* Info Warning */}
      <div className="bg-orange-50 dark:bg-orange-900/10 p-5 rounded-3xl border border-orange-100 dark:border-orange-900/20 mb-10 flex gap-4">
         <div className="bg-white dark:bg-gray-800 w-10 h-10 rounded-xl flex items-center justify-center text-orange-500 shadow-sm shrink-0">
            <Check size={20} strokeWidth={3} />
         </div>
         <p className="text-[11px] text-orange-700 dark:text-orange-400 font-bold leading-relaxed">
           Đơn hàng sẽ được chuẩn bị sẵn tại quầy trước 15 phút. Hãy đưa mã QR trong mục "Đơn hàng" cho nhân viên tại quầy để lấy hàng.
         </p>
      </div>

      {/* Submit Button */}
      <div className="mt-auto">
         <button 
          onClick={handlePlaceOrder}
          className="w-full bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-6 rounded-[32px] font-black uppercase tracking-widest text-sm shadow-2xl shadow-pink-200 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-3"
         >
            XÁC NHẬN ĐẶT DEAL <ArrowRight size={20} />
         </button>
         <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest text-center mt-5">Thanh toán bằng tiền mặt hoặc thẻ tại quầy</p>
      </div>
    </div>
  );
};
