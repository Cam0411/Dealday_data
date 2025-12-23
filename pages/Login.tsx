
import React, { useState } from 'react';
import { User, Phone, ArrowRight, Zap, Sparkles } from 'lucide-react';
import { useApp } from '../AppContext';

export const Login: React.FC = () => {
  const { login } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      login(name, phone);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E11145] to-[#8A1F96] flex flex-col items-center justify-center p-8 animate-fade-in relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-50px] right-[-50px] w-80 h-80 bg-white/10 rounded-full blur-3xl" />
      
      <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-[44px] shadow-2xl p-8 relative z-10 border border-white/20">
        <div className="flex flex-col items-center mb-8">
           <div className="w-20 h-20 bg-gradient-to-br from-[#E11145] to-[#FF6B35] rounded-3xl flex items-center justify-center text-white shadow-xl mb-4 transform -rotate-6">
              <Zap size={40} fill="currentColor" />
           </div>
           <h1 className="text-3xl font-black font-header text-gray-900 dark:text-white tracking-tighter uppercase leading-none">DealDay</h1>
           <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-2">Săn deal hời, đời thảnh thơi</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
           <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Họ và tên</label>
              <div className="relative group">
                 <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#E11145] transition-colors" size={20} />
                 <input 
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-700 border-2 border-gray-50 dark:border-gray-600 focus:border-pink-200 focus:bg-white rounded-[24px] py-4 pl-12 pr-6 outline-none text-sm font-bold text-gray-800 dark:text-white transition-all shadow-inner"
                    placeholder="Nguyễn Văn A"
                 />
              </div>
           </div>

           <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Số điện thoại</label>
              <div className="relative group">
                 <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#E11145] transition-colors" size={20} />
                 <input 
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-700 border-2 border-gray-50 dark:border-gray-600 focus:border-pink-200 focus:bg-white rounded-[24px] py-4 pl-12 pr-6 outline-none text-sm font-bold text-gray-800 dark:text-white transition-all shadow-inner"
                    placeholder="09xx xxx xxx"
                 />
              </div>
           </div>

           <button 
             type="submit"
             className="w-full bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white py-5 rounded-[28px] font-black uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all hover:shadow-pink-200 dark:hover:shadow-none"
           >
             Bắt đầu săn deal <ArrowRight size={20} />
           </button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700 flex flex-col items-center">
           <div className="flex items-center gap-2 bg-pink-50 dark:bg-pink-900/10 px-4 py-2 rounded-full mb-2">
              <Sparkles size={14} className="text-[#E11145]" />
              <span className="text-[10px] font-black text-[#E11145] uppercase tracking-tighter">Nhận 100 điểm thưởng ngay</span>
           </div>
           <p className="text-[9px] text-gray-300 font-bold uppercase tracking-widest text-center">Bằng cách đăng nhập, bạn đồng ý với Điều khoản của DealDay</p>
        </div>
      </div>
    </div>
  );
};
