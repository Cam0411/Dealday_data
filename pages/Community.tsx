
import React from 'react';
import { Heart, MessageCircle, Share2, PlusCircle, Bookmark, TrendingUp, BarChart2, Eye, ExternalLink } from 'lucide-react';
import { useApp } from '../AppContext';

export const Community: React.FC = () => {
  const { communityPosts, products, setSelectedProduct, setSelectedPost, setCurrentPage } = useApp();

  return (
    <div className="pb-24 dark:bg-gray-900 transition-colors">
      <div className="bg-white dark:bg-gray-800 p-4 pt-12 sticky top-0 z-10 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
        <h1 className="text-xl font-header font-bold dark:text-white">🤝 Họp chợ Deals</h1>
        <button className="bg-gradient-to-r from-[#E11145] to-[#8A1F96] text-white p-2.5 rounded-xl flex items-center gap-2 text-xs font-bold shadow-lg shadow-pink-100 dark:shadow-none active:scale-95 transition-all">
           <PlusCircle size={16} /> Đăng deal
        </button>
      </div>

      <div className="p-4 space-y-5">
        {/* Community Banner - Gamified */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#434343] rounded-[32px] p-5 text-white flex items-center gap-4 relative overflow-hidden group">
           <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
           <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 rounded-[20px] text-2xl shadow-xl animate-bounce">🏆</div>
           <div className="relative z-10">
              <h3 className="font-header font-bold text-base leading-tight">Top Săn Deal Tuần</h3>
              <p className="text-[11px] opacity-70 mt-1">Chia sẻ deals hay để nhận tới 500 điểm thưởng!</p>
              <button className="mt-3 bg-white text-black text-[10px] font-black uppercase px-4 py-1.5 rounded-full tracking-tighter">Xem BXH</button>
           </div>
           <TrendingUp size={60} className="absolute -right-4 -bottom-4 opacity-10 text-white" />
        </div>

        {communityPosts.map(post => (
          <div key={post.id} className="bg-white dark:bg-gray-800 rounded-[32px] overflow-hidden shadow-[0_8px_20px_-10px_rgba(0,0,0,0.1)] border border-gray-50 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
            {/* Header */}
            <div className="p-5 flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-[18px] flex items-center justify-center text-2xl shadow-inner border border-white dark:border-gray-600">
                 {post.avatar}
              </div>
              <div className="flex-1">
                 <h4 className="text-sm font-black text-gray-800 dark:text-gray-100">{post.author}</h4>
                 <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-tighter">{post.time}</span>
                    <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                    <span className="text-[10px] text-[#E11145] font-black uppercase tracking-tighter">PRO REVIEWER</span>
                 </div>
              </div>
              <button className="text-gray-300 dark:text-gray-600 hover:text-[#E11145] p-2"><Bookmark size={22} /></button>
            </div>

            {/* Content */}
            <div className="px-5 pb-3">
               <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                 {post.content}
               </p>
            </div>

            {/* Media */}
            {post.image && (
              <div className="px-5 mb-4">
                <div className="relative h-56 rounded-[24px] overflow-hidden shadow-md group">
                   <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Deal" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                   <button 
                    onClick={() => { setSelectedPost(post); setCurrentPage('post-detail'); }}
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2.5 rounded-2xl text-[#E11145] shadow-xl active:scale-90 transition-all flex items-center gap-2"
                   >
                     <BarChart2 size={18} />
                     <span className="text-[10px] font-black uppercase tracking-tighter">Xem chỉ số</span>
                   </button>
                </div>
              </div>
            )}

            {/* Deal Link Tag */}
            {post.dealTag && (
              <div className="px-5 mb-4">
                <div 
                  className="bg-pink-50/50 dark:bg-pink-900/10 border border-pink-100/50 dark:border-pink-900/30 p-3.5 rounded-[22px] flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all"
                  onClick={() => {
                    const prod = products.find(p => p.name.includes(post.dealTag!));
                    if (prod) { setSelectedProduct(prod); setCurrentPage('product-detail'); }
                  }}
                >
                  <div className="flex items-center gap-3">
                     <div className="w-11 h-11 bg-white dark:bg-gray-700 rounded-[14px] flex items-center justify-center text-xl shadow-sm border dark:border-gray-600">🏷️</div>
                     <div>
                        <p className="text-[9px] text-[#E11145] font-black uppercase tracking-widest">ĐANG CÓ DEAL</p>
                        <h5 className="text-xs font-black text-gray-800 dark:text-gray-200">{post.dealTag}</h5>
                     </div>
                  </div>
                  <div className="bg-[#E11145] text-white p-2 rounded-xl group-hover:translate-x-1 transition-transform shadow-lg">
                     <ExternalLink size={14} />
                  </div>
                </div>
              </div>
            )}

            {/* Footer Interaction */}
            <div className="px-5 pb-5 flex items-center justify-between">
               <div className="flex items-center gap-5">
                  <button className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 hover:text-red-500 transition-colors">
                     <Heart size={20} className="hover:fill-red-500" />
                     <span className="text-[11px] font-black">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 hover:text-blue-500 transition-colors">
                     <MessageCircle size={20} />
                     <span className="text-[11px] font-black">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 hover:text-green-500 transition-colors">
                     <Share2 size={20} />
                     <span className="text-[11px] font-black">{post.shares}</span>
                  </button>
               </div>
               <div className="flex items-center gap-1.5 text-gray-300 font-bold uppercase tracking-tighter text-[9px]">
                  <Eye size={14} />
                  {post.views.toLocaleString()} LƯỢT XEM
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
