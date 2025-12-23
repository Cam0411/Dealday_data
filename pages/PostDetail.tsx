
import React, { useState } from 'react';
import { ChevronLeft, Heart, MessageCircle, Share2, Eye, Bookmark, TrendingUp, Users, Save, Layout } from 'lucide-react';
import { useApp } from '../AppContext';

export const PostDetail: React.FC = () => {
  const { selectedPost, setCurrentPage } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'views' | 'saves'>('overview');

  if (!selectedPost) return null;

  const analytics = selectedPost.analytics || {
    viewTrend: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    saveTrend: [0, 0, 0, 0, 0, 0],
    followerRatio: 50,
    interactionCount: 0,
    totalUsersUsed: 0
  };

  const stats = [
    { label: 'Lượt xem', val: selectedPost.views, icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Lượt tương tác', val: analytics.interactionCount, icon: MessageCircle, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Tổng người dùng deal', val: analytics.totalUsersUsed, icon: Users, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Tổng lượt lưu deal', val: selectedPost.saves, icon: Save, color: 'text-pink-500', bg: 'bg-pink-50' },
  ];

  return (
    <div className="min-h-screen dark:bg-gray-900 bg-[#FDFDFD] flex flex-col pb-10">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md px-4 pt-12 pb-4 flex items-center gap-4">
        <button 
          onClick={() => setCurrentPage('community')}
          className="p-2.5 bg-gray-50 dark:bg-gray-700 rounded-2xl text-gray-800 dark:text-white active:scale-90 transition-all border border-gray-100 dark:border-gray-600 shadow-sm"
        >
          <ChevronLeft size={22} />
        </button>
        <h1 className="text-lg font-black font-header text-gray-800 dark:text-white truncate">Thông tin chi tiết bài viết</h1>
      </div>

      <div className="p-5 space-y-8 animate-fade-in">
        {/* Post Hero Image */}
        <div className="relative rounded-[32px] overflow-hidden shadow-2xl h-64 group border-4 border-white dark:border-gray-800">
           {selectedPost.image ? (
             <img src={selectedPost.image} className="w-full h-full object-cover" />
           ) : (
             <div className="w-full h-full bg-gradient-to-br from-[#E11145] to-[#8A1F96] flex items-center justify-center text-6xl">
                {selectedPost.avatar}
             </div>
           )}
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
           <div className="absolute bottom-4 left-6 text-white">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-1">Đăng vào ngày</p>
              <p className="text-sm font-bold">{selectedPost.time}</p>
           </div>
        </div>

        {/* Engagement Icons Bar */}
        <div className="flex justify-between items-center px-4">
           {[
             { label: 'Xem', val: selectedPost.views, icon: Eye, color: 'text-blue-400' },
             { label: 'Thích', val: selectedPost.likes, icon: Heart, color: 'text-red-400' },
             { label: 'Bình luận', val: selectedPost.comments, icon: MessageCircle, color: 'text-blue-500' },
             { label: 'Chia sẻ', val: selectedPost.shares, icon: Share2, color: 'text-orange-400' },
             { label: 'Lưu', val: selectedPost.saves, icon: Bookmark, color: 'text-pink-500' }
           ].map(item => (
             <div key={item.label} className="flex flex-col items-center gap-1.5">
                <div className={`${item.color} p-2 rounded-xl bg-gray-50 dark:bg-gray-800 shadow-inner`}>
                   <item.icon size={20} fill={item.label === 'Thích' ? 'currentColor' : 'none'} />
                </div>
                <span className="text-[11px] font-black text-gray-800 dark:text-gray-400">
                   {item.val >= 1000 ? (item.val/1000).toFixed(1) + 'k' : item.val}
                </span>
             </div>
           ))}
        </div>

        {/* Tab Switcher */}
        <div className="bg-gray-100 dark:bg-gray-800 p-1.5 rounded-[22px] flex">
           {[
             { id: 'overview', label: 'Tổng quan' },
             { id: 'views', label: 'Lượt xem' },
             { id: 'saves', label: 'Lượt lưu deal' }
           ].map(tab => (
             <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2.5 rounded-[16px] text-[11px] font-black uppercase tracking-tighter transition-all duration-300 ${activeTab === tab.id ? 'bg-[#E11145] text-white shadow-lg' : 'text-gray-400'}`}
             >
               {tab.label}
             </button>
           ))}
        </div>

        {/* Content Section: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
             <div className="flex justify-between items-end">
                <h3 className="text-xl font-black text-gray-800 dark:text-white font-header">Tổng quan</h3>
                <span className="text-[9px] text-gray-400 font-bold uppercase">Cập nhật lúc 22:15, 20/02/2024</span>
             </div>
             <div className="grid grid-cols-2 gap-4">
                {stats.map(s => (
                  <div key={s.label} className="bg-white dark:bg-gray-800 p-5 rounded-[28px] shadow-sm border border-gray-100 dark:border-gray-700 hover:scale-105 transition-transform">
                     <div className={`${s.bg} ${s.color} w-9 h-9 rounded-xl flex items-center justify-center mb-4`}>
                        <s.icon size={20} />
                     </div>
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter mb-1">{s.label}</p>
                     <p className="text-xl font-black text-gray-800 dark:text-white font-price">{s.val.toLocaleString()}</p>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* Content Section: Views (Donut & Line Chart) */}
        {activeTab === 'views' && (
          <div className="space-y-8 animate-fade-in">
             {/* Donut Chart Simulation */}
             <div className="bg-white dark:bg-gray-800 p-6 rounded-[32px] border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col items-center">
                <h3 className="w-full text-left text-lg font-black text-gray-800 dark:text-white font-header mb-6">Lượt xem</h3>
                <div className="relative w-48 h-48 mb-8">
                   <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#E5E7EB" strokeWidth="12" />
                      <circle 
                        cx="50" cy="50" r="40" 
                        fill="transparent" 
                        stroke="#E11145" 
                        strokeWidth="12" 
                        strokeDasharray={`${analytics.followerRatio * 2.51} 251.2`} 
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                      <circle 
                        cx="50" cy="50" r="40" 
                        fill="transparent" 
                        stroke="#8A1F96" 
                        strokeWidth="12" 
                        strokeDasharray={`${(100 - analytics.followerRatio) * 2.51} 251.2`} 
                        strokeDashoffset={`-${analytics.followerRatio * 2.51}`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <p className="text-2xl font-black text-gray-800 dark:text-white font-price">{selectedPost.views.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Lượt xem</p>
                   </div>
                </div>
                <div className="grid grid-cols-2 w-full gap-4">
                   <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#E11145]"></div>
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-gray-800 dark:text-white">{analytics.followerRatio}%</span>
                        <span className="text-[9px] text-gray-400 font-bold uppercase">Người theo dõi</span>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#8A1F96]"></div>
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-gray-800 dark:text-white">{(100 - analytics.followerRatio).toFixed(1)}%</span>
                        <span className="text-[9px] text-gray-400 font-bold uppercase">Người chưa theo dõi</span>
                      </div>
                   </div>
                </div>
             </div>

             {/* Line Chart Simulation */}
             <div className="bg-white dark:bg-gray-800 p-6 rounded-[32px] border border-gray-100 dark:border-gray-700 shadow-sm">
                <h3 className="text-lg font-black text-gray-800 dark:text-white font-header mb-6">Lượt xem theo thời gian</h3>
                <div className="h-48 w-full flex items-end justify-between gap-1 px-2 relative pt-8 border-b border-gray-100 dark:border-gray-700">
                   {/* Grid lines */}
                   <div className="absolute top-8 left-0 right-0 border-t border-gray-50 dark:border-gray-800 text-[8px] text-gray-300 font-bold pt-1">2000</div>
                   <div className="absolute top-1/2 left-0 right-0 border-t border-gray-50 dark:border-gray-800 text-[8px] text-gray-300 font-bold pt-1">1000</div>
                   
                   {/* Points/Lines representation */}
                   <svg className="absolute inset-0 h-full w-full pointer-events-none" preserveAspectRatio="none">
                      <polyline
                        fill="none"
                        stroke="#E11145"
                        strokeWidth="3"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        points={analytics.viewTrend.map((v, i) => `${(i / (analytics.viewTrend.length-1)) * 100},${100 - (v / 2000) * 100}`).join(' ')}
                        className="transition-all duration-1000"
                        vectorEffect="non-scaling-stroke"
                      />
                   </svg>

                   {/* X-Axis labels */}
                   <div className="absolute -bottom-6 left-0 right-0 flex justify-between px-1">
                      {['4 giờ', '8 giờ', '12 giờ', '18 giờ', '24 giờ'].map(h => (
                        <span key={h} className="text-[9px] font-bold text-gray-400">{h}</span>
                      ))}
                   </div>
                </div>
                <div className="mt-12 flex items-center gap-6">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#E11145]"></div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Bài viết này</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                      <span className="text-[10px] text-gray-300 font-bold uppercase tracking-tighter">Trung bình bài viết khác</span>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Content Section: Saves (Bar Chart) */}
        {activeTab === 'saves' && (
          <div className="space-y-6 animate-fade-in">
             <div className="bg-white dark:bg-gray-800 p-6 rounded-[32px] border border-gray-100 dark:border-gray-700 shadow-sm">
                <h3 className="text-lg font-black text-gray-800 dark:text-white font-header mb-8">Lượt lưu deal</h3>
                <div className="h-48 w-full flex items-end justify-between px-2 gap-3">
                   {analytics.saveTrend.map((v, i) => (
                     <div key={i} className="flex-1 flex flex-col items-center group">
                        <div 
                          className="w-full bg-blue-500 rounded-t-xl group-hover:bg-[#E11145] transition-all duration-500 relative"
                          style={{ height: `${(v / 50) * 100}%` }}
                        >
                           <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-black text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">{v}</div>
                        </div>
                        <span className="text-[9px] font-bold text-gray-400 mt-3 rotate-45 origin-left">Ngày {i+1}</span>
                     </div>
                   ))}
                </div>
                <div className="mt-12 p-4 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl flex items-center gap-4">
                   <div className="w-10 h-10 bg-white dark:bg-gray-700 rounded-xl flex items-center justify-center text-blue-500 shadow-sm">
                      <TrendingUp size={20} />
                   </div>
                   <p className="text-[11px] text-blue-600 dark:text-blue-400 font-bold">Lượt lưu deal tăng 15% so với tuần trước. Bài viết đang rất lôi cuốn!</p>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* Floating Bottom Action */}
      <div className="fixed bottom-6 left-0 right-0 px-6 z-40">
         <button className="w-full bg-[#1A1A1A] dark:bg-white dark:text-black text-white py-4 rounded-3xl font-black uppercase tracking-widest text-sm shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3">
            <Layout size={20} />
            Quản lý bài viết
         </button>
      </div>
    </div>
  );
};
