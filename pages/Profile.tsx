
import React, { useState } from 'react';
import { User, ShieldCheck, MapPin, CreditCard, Bell, LogOut, ChevronRight, Award, HelpCircle, Receipt, FileText, Moon, Sun, ChevronDown, TableProperties, ExternalLink } from 'lucide-react';
import { useApp } from '../AppContext';

export const Profile: React.FC = () => {
  const { setCurrentPage, user, theme, toggleTheme, logout } = useApp();
  const [isNotifExpanded, setIsNotifExpanded] = useState(false);
  
  const [notifSettings, setNotifSettings] = useState({
    expiring: true,
    priceDrops: true,
    nearby: false,
    orderStatus: true
  });

  const toggleSetting = (key: keyof typeof notifSettings) => {
    setNotifSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const accountItems = [
    { id: 'address', icon: MapPin, label: 'Địa chỉ của tôi', val: user.location.address },
    { id: 'payment', icon: CreditCard, label: 'Thanh toán', val: 'Tiền mặt' },
    { id: 'notification', icon: Bell, label: 'Cài đặt thông báo', expandable: true },
    { id: 'security', icon: ShieldCheck, label: 'Bảo mật & Tài khoản' },
  ];

  const tierColors = {
    BRONZE: 'text-amber-700',
    SILVER: 'text-gray-400',
    GOLD: 'text-yellow-500',
    PLATINUM: 'text-blue-400'
  };

  const tierIcons = {
    BRONZE: '🟤 Hạng Đồng',
    SILVER: '⚪ Hạng Bạc ⭐',
    GOLD: '🟡 Hạng Vàng ⭐⭐',
    PLATINUM: '💎 Hạng Kim Cương ⭐⭐⭐'
  };

  const getNextTier = () => {
    if (user.totalPointsEarned < 500) return { name: 'SILVER', goal: 500 };
    if (user.totalPointsEarned < 2000) return { name: 'GOLD', goal: 2000 };
    if (user.totalPointsEarned < 5000) return { name: 'PLATINUM', goal: 5000 };
    return null;
  };

  const nextTier = getNextTier();
  const progress = nextTier ? Math.min((user.totalPointsEarned / nextTier.goal) * 100, 100) : 100;

  return (
    <div className="pb-32 dark:bg-gray-900 min-h-screen animate-fade-in">
      <div className="bg-gradient-to-br from-[#E11145] to-[#8A1F96] p-8 pt-12 text-white flex flex-col items-center relative overflow-hidden">
         <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
         <div className="w-24 h-24 bg-white/20 rounded-full border-4 border-white/30 flex items-center justify-center text-5xl mb-4 shadow-xl z-10">
            👨‍💻
         </div>
         <h2 className="text-xl font-header font-bold z-10">{user.name}</h2>
         <p className="text-xs opacity-80 mb-6 z-10">{user.phone}</p>
         
         <div className="grid grid-cols-2 gap-3 w-full max-w-xs z-10">
            <div className="bg-white/10 backdrop-blur p-4 rounded-3xl border border-white/20 text-center cursor-pointer active:scale-95 transition-all" onClick={() => setCurrentPage('points-history')}>
               <div className="text-lg font-bold font-price">{user.points}</div>
               <div className="text-[10px] uppercase font-bold tracking-widest opacity-70">Điểm Deal</div>
            </div>
            <div className="bg-white/10 backdrop-blur p-4 rounded-3xl border border-white/20 text-center cursor-pointer active:scale-95 transition-all" onClick={() => setCurrentPage('shopping')}>
               <div className="text-lg font-bold font-price">15</div>
               <div className="text-[10px] uppercase font-bold tracking-widest opacity-70">Đơn hàng</div>
            </div>
         </div>
      </div>

      <div className="px-6 -mt-6 relative z-20">
         <div className="bg-white dark:bg-gray-800 rounded-[32px] shadow-xl p-6 mb-8 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
               <div className="flex items-center gap-2">
                  <Award className={tierColors[user.membershipTier]} />
                  <span className="font-header font-bold text-gray-800 dark:text-white">{tierIcons[user.membershipTier]}</span>
               </div>
               <button onClick={() => setCurrentPage('points-history')} className="text-[10px] font-bold text-[#E11145] hover:underline">Chi tiết hạng</button>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-700 h-2.5 rounded-full overflow-hidden mb-3">
               <div className="bg-gradient-to-r from-[#E11145] to-[#8A1F96] h-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
               <span>{user.totalPointsEarned}đ tích lũy</span>
               {nextTier && <span>Còn {nextTier.goal - user.totalPointsEarned}đ lên {nextTier.name}</span>}
            </div>
         </div>

         <div className="space-y-4 mb-8">
            <h3 className="font-header font-bold text-gray-800 dark:text-white text-sm pl-2">Giao diện</h3>
            <div className="bg-white dark:bg-gray-800 rounded-[32px] p-2 flex shadow-sm border border-gray-100 dark:border-gray-700">
               <button 
                onClick={() => theme === 'dark' && toggleTheme()}
                className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-2xl font-bold text-xs transition-all ${theme === 'light' ? 'bg-pink-50 text-[#E11145]' : 'text-gray-400'}`}
               >
                 <Sun size={18} /> Sáng
               </button>
               <button 
                onClick={() => theme === 'light' && toggleTheme()}
                className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-2xl font-bold text-xs transition-all ${theme === 'dark' ? 'bg-pink-900/20 text-[#E11145]' : 'text-gray-400'}`}
               >
                 <Moon size={18} /> Tối
               </button>
            </div>
         </div>

         <div className="space-y-4 mb-8">
            <h3 className="font-header font-bold text-gray-800 dark:text-white text-sm pl-2">Thiết lập tài khoản</h3>
            <div className="bg-white dark:bg-gray-800 rounded-[32px] overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700">
               {accountItems.map((item, idx) => (
                 <div key={item.id}>
                    <button 
                      onClick={() => item.id === 'notification' && setIsNotifExpanded(!isNotifExpanded)}
                      className={`w-full flex items-center gap-4 p-5 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${idx !== accountItems.length - 1 && !isNotifExpanded ? 'border-b border-gray-100 dark:border-gray-700' : ''}`}
                    >
                      <div className="w-10 h-10 bg-gray-50 dark:bg-gray-700 rounded-xl flex items-center justify-center text-gray-400 dark:text-gray-500">
                          <item.icon size={20} />
                      </div>
                      <div className="flex-1 text-left">
                          <p className="text-sm font-bold text-gray-800 dark:text-white">{item.label}</p>
                          {item.val && <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">{item.val}</p>}
                      </div>
                      {item.expandable ? (
                        <ChevronDown size={18} className={`text-gray-300 dark:text-gray-600 transition-transform ${isNotifExpanded ? 'rotate-180' : ''}`} />
                      ) : (
                        <ChevronRight size={18} className="text-gray-300 dark:text-gray-600" />
                      )}
                    </button>
                    
                    {item.id === 'notification' && isNotifExpanded && (
                      <div className="bg-gray-50/50 dark:bg-gray-900/20 px-5 pb-5 space-y-4 border-b border-gray-100 dark:border-gray-700">
                        {[
                          { key: 'expiring', label: 'Deal sắp hết hạn', desc: 'Nhắc nhở trước khi deal biến mất' },
                          { key: 'priceDrops', label: 'Giảm giá sâu', desc: 'Thông báo khi deal có giá cực tốt' },
                        ].map((setting) => (
                          <div key={setting.key} className="flex items-center justify-between">
                            <div className="flex-1 pr-4">
                              <p className="text-xs font-bold text-gray-700 dark:text-gray-200">{setting.label}</p>
                              <p className="text-[10px] text-gray-400">{setting.desc}</p>
                            </div>
                            <button 
                              onClick={() => toggleSetting(setting.key as keyof typeof notifSettings)}
                              className={`w-10 h-5 rounded-full relative transition-colors ${notifSettings[setting.key as keyof typeof notifSettings] ? 'bg-pink-500' : 'bg-gray-300 dark:bg-gray-600'}`}
                            >
                              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${notifSettings[setting.key as keyof typeof notifSettings] ? 'left-5.5' : 'left-0.5'}`}></div>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                 </div>
               ))}
            </div>
         </div>

         <button 
           onClick={logout}
           className="w-full bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 py-4 rounded-[24px] font-black uppercase tracking-widest text-[10px] border border-gray-200 dark:border-gray-700 active:scale-95 transition-all mb-12 flex items-center justify-center gap-2"
         >
            <LogOut size={16} /> Đăng xuất tài khoản
         </button>
      </div>
    </div>
  );
};
