
import React, { useMemo, useState } from 'react';
import { Trash2, MapPin, Plus, Minus, CreditCard, Gift, TrendingUp, Star, Save, Zap, CheckCircle2, ListChecks, Sparkles, ArrowRight, Info, Phone, Mail, AlertTriangle } from 'lucide-react';
import { useApp } from '../AppContext';
import { CartItem } from '../types';

export const Cart: React.FC = () => {
  const { cart, setCurrentPage, updateCartQuantity, removeFromCart, saveCartToHistory, user, setCheckoutData, addShoppingPlan, updateUserInfo, isLoggedIn } = useApp();
  const [error, setError] = useState<string | null>(null);

  const groupedByStore = useMemo(() => {
    const groups: { [key: string]: CartItem[] } = {};
    cart.items.forEach(item => {
      const storeName = item.product.store.name;
      if (!groups[storeName]) groups[storeName] = [];
      groups[storeName].push(item);
    });
    return groups;
  }, [cart.items]);

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN').format(p) + 'đ';

  const freeShipThreshold = 200000;
  const progress = Math.min((cart.subtotal / freeShipThreshold) * 100, 100);
  const isFreeShip = cart.subtotal >= freeShipThreshold;
  const totalSavings = cart.discount + cart.pointsDiscount;

  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center py-24 animate-fade-in">
        <div className="w-44 h-44 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center text-8xl mb-10 shadow-inner border-8 border-white dark:border-gray-800">🧺</div>
        <h2 className="text-2xl font-header font-black text-gray-800 dark:text-gray-100 mb-4 uppercase tracking-tighter">Giỏ hàng trống!</h2>
        <p className="text-gray-400 dark:text-gray-500 text-sm mb-12 px-8 font-medium leading-relaxed">Hãy quay lại kệ hàng để tìm những deal FMCG hời nhất dành riêng cho bạn.</p>
        <button 
          onClick={() => setCurrentPage('home')}
          className="w-full max-w-xs bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-5 rounded-[28px] font-black uppercase tracking-widest shadow-xl shadow-pink-200 dark:shadow-none flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          ĐI SĂN DEAL NGAY <ArrowRight size={20} />
        </button>
      </div>
    );
  }

  const validateAndProceed = () => {
    if (!isLoggedIn) {
      setCurrentPage('login');
      return;
    }

    setError(null);
    if (!user.phone || user.phone.length < 10) {
      setError("Số điện thoại không hợp lệ (ít nhất 10 số).");
      return;
    }
    if (!user.email || !user.email.includes('@') || !user.email.includes('.')) {
      setError("Vui lòng nhập email hợp lệ để nhận xác nhận AI.");
      return;
    }
    setCheckoutData({ phone: user.phone, email: user.email });
    setCurrentPage('checkout-time');
  };

  const handleSaveAsPlan = () => {
    if (!isLoggedIn) {
      setCurrentPage('login');
      return;
    }
    const title = prompt("Nhập tên kế hoạch mua sắm (ví dụ: Đi chợ Tết, Sinh nhật...):");
    if (title) {
      addShoppingPlan(title, cart.items);
      saveCartToHistory('saved');
      setCurrentPage('shopping-plans');
    }
  };

  return (
    <div className="animate-fade-in pb-32">
      <div className="space-y-6">
        {/* Dynamic Savings Header */}
        <div className="mx-6 bg-gradient-to-br from-[#1A1A1A] to-[#434343] rounded-[44px] p-8 text-white shadow-2xl relative overflow-hidden border border-white/10">
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex justify-between items-start">
               <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="bg-yellow-400 p-1 rounded-lg">
                      <Zap size={14} fill="currentColor" className="text-black" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-400">Siêu tiết kiệm</span>
                  </div>
                  <p className="text-xs opacity-60 font-bold uppercase tracking-widest">Tiết kiệm từ giỏ hàng</p>
                  <div className="text-4xl font-price font-black tracking-tighter mt-1 drop-shadow-lg">{formatPrice(totalSavings)}</div>
               </div>
               <div className="bg-white/10 backdrop-blur-xl px-4 py-3 rounded-[24px] border border-white/20 flex flex-col items-center shadow-2xl">
                  <Sparkles size={20} className="text-yellow-400 mb-1 animate-pulse" />
                  <span className="text-[9px] font-black uppercase tracking-tighter text-white/90">Hạng {user.membershipTier}</span>
               </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        </div>

        {/* Freeship Progress */}
        <div className="mx-6 bg-white dark:bg-gray-800 rounded-[32px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
           <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                 <div className={`p-3 rounded-xl transition-colors duration-500 ${isFreeShip ? 'bg-green-50 text-green-600' : 'bg-pink-50 text-[#E11145]'}`}>
                   {isFreeShip ? <CheckCircle2 size={22} strokeWidth={2.5} /> : <Gift size={22} strokeWidth={2.5} />}
                 </div>
                 <div className="flex flex-col">
                    <h4 className="text-[13px] font-black text-gray-800 dark:text-gray-100 uppercase tracking-tight">Hỗ trợ vận chuyển</h4>
                    <p className={`text-[10px] font-bold mt-0.5 ${isFreeShip ? 'text-green-600' : 'text-gray-400'}`}>
                      {isFreeShip ? 'Đã đạt Freeship!' : `Thêm ${formatPrice(freeShipThreshold - cart.subtotal)} để được Freeship`}
                    </p>
                 </div>
              </div>
           </div>
           <div className="relative h-4 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
              <div 
                className={`h-full transition-all duration-1000 rounded-full ${isFreeShip ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'bg-gradient-to-r from-[#E11145] to-[#FF6B35]'}`} 
                style={{ width: `${progress}%` }} 
              />
           </div>
        </div>

        {/* Store Groups */}
        {(Object.entries(groupedByStore) as [string, CartItem[]][]).map(([storeName, items]) => (
          <div key={storeName} className="mx-6 bg-white dark:bg-gray-800 rounded-[32px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-50 dark:border-gray-700">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-pink-50 dark:bg-pink-900/20 rounded-xl flex items-center justify-center text-[#E11145]">
                    <MapPin size={20} />
                 </div>
                 <h4 className="font-black text-gray-800 dark:text-gray-100 text-sm">{storeName}</h4>
               </div>
               <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest">{items.length} món</span>
            </div>
            
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 dark:border-gray-600 overflow-hidden relative group">
                    <img 
                      src={item.product.image} 
                      className="w-full h-full object-contain p-2 transform group-hover:scale-110 transition-transform duration-300" 
                      alt={item.product.name} 
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                    <div className="flex justify-between items-start">
                        <h3 className="text-xs font-black text-gray-800 dark:text-white line-clamp-2 leading-tight pr-2">{item.product.name}</h3>
                        <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 p-1 shrink-0"><Trash2 size={16} /></button>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                       <div className="flex items-center bg-gray-50 dark:bg-gray-700 p-1 rounded-full border border-gray-100 dark:border-gray-600">
                          <button onClick={() => updateCartQuantity(item.id, -1)} className="w-7 h-7 bg-white dark:bg-gray-600 rounded-full flex items-center justify-center shadow-sm text-gray-800 dark:text-white active:scale-90"><Minus size={12} strokeWidth={3} /></button>
                          <span className="w-8 text-center text-xs font-black dark:text-white font-price">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, 1)} className="w-7 h-7 bg-white dark:bg-gray-600 rounded-full flex items-center justify-center shadow-sm text-gray-800 dark:text-white active:scale-90"><Plus size={12} strokeWidth={3} /></button>
                       </div>
                       <div className="text-right">
                          <span className="text-[15px] font-black text-[#E11145] font-price tracking-tighter leading-none">{formatPrice(item.product.salePrice * item.quantity)}</span>
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Contact Information Section - Chỉ hiện khi đã đăng nhập */}
        {isLoggedIn && (
          <div className="mx-6 bg-white dark:bg-gray-800 rounded-[32px] p-8 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600">
                  <Info size={20} />
               </div>
               <h3 className="font-header font-black text-gray-800 dark:text-white text-base uppercase tracking-tighter">Xác nhận liên hệ</h3>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-4">Số điện thoại lấy hàng</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                  <input 
                      type="tel"
                      value={user.phone}
                      onChange={(e) => updateUserInfo({ phone: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-gray-700 border-2 border-gray-50 dark:border-gray-600 focus:border-blue-200 rounded-[24px] p-4 pl-12 text-sm font-bold outline-none transition-all shadow-inner"
                      placeholder="Nhập SĐT..."
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-4">Email nhận xác nhận AI</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                  <input 
                      type="email"
                      value={user.email}
                      onChange={(e) => updateUserInfo({ email: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-gray-700 border-2 border-gray-50 dark:border-gray-600 focus:border-blue-200 rounded-[24px] p-4 pl-12 text-sm font-bold outline-none transition-all shadow-inner"
                      placeholder="Nhập email..."
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-2xl flex items-center gap-3 border border-red-100 dark:border-red-900/20 animate-fade-in">
                   <AlertTriangle size={16} className="text-red-500" />
                   <p className="text-[10px] font-bold text-red-600 uppercase tracking-tighter leading-tight">{error}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Payment Summary */}
        <div className="mx-6 bg-white dark:bg-gray-800 rounded-[44px] p-8 shadow-sm border border-gray-100 dark:border-gray-700 space-y-4 mb-32">
           <div className="space-y-3 pb-6 border-b border-dashed border-gray-100 dark:border-gray-700">
              <div className="flex justify-between items-center text-[11px] font-bold text-gray-400 uppercase">
                 <span>Tạm tính ({cart.items.length} món)</span>
                 <span className="text-gray-800 dark:text-white font-price">{formatPrice(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-bold text-[#E11145] uppercase">
                 <span>Deal giảm giá</span>
                 <span className="bg-pink-50 dark:bg-pink-900/20 px-3 py-1 rounded-full">-{formatPrice(cart.discount)}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-bold text-blue-500 uppercase">
                 <span>Vận chuyển</span>
                 <span>{isFreeShip ? 'MIỄN PHÍ' : formatPrice(25000)}</span>
              </div>
           </div>
           <div className="flex justify-between items-center">
              <span className="font-header font-black text-gray-800 dark:text-white text-base uppercase tracking-tighter leading-none">Cần thanh toán</span>
              <span className="text-3xl font-price font-black text-[#E11145] tracking-tighter">
                {formatPrice(cart.total + (isFreeShip ? 0 : 25000))}
              </span>
           </div>
        </div>
      </div>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-2xl border-t border-gray-100 dark:border-gray-700 flex gap-4 z-50 shadow-[0_-15px_50px_rgba(0,0,0,0.15)] max-w-md mx-auto">
        <button 
          onClick={handleSaveAsPlan}
          className="w-16 h-16 bg-gray-100 dark:bg-gray-700 text-gray-500 rounded-3xl flex flex-col items-center justify-center active:scale-90 transition-all border border-gray-200 dark:border-gray-600 shrink-0"
        >
          <ListChecks size={22} />
          <span className="text-[7px] font-black uppercase mt-1">Lưu sau</span>
        </button>
        
        <button 
          onClick={validateAndProceed}
          className="flex-1 bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white h-16 rounded-[28px] font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl active:scale-[0.98] transition-all"
        >
          <CreditCard size={20} strokeWidth={2.5} />
          {isLoggedIn ? 'TIẾP TỤC CHỌN GIỜ' : 'ĐĂNG NHẬP ĐỂ ĐẶT DEAL'}
        </button>
      </div>
    </div>
  );
};
