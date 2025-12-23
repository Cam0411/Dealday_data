
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { AppProvider, useApp } from './AppContext';
import { Header, BottomNav } from './components/Navigation';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Shopping } from './pages/Shopping';
import { Products } from './pages/Products';
import { CartHistory } from './pages/CartHistory';
import { SearchPage } from './pages/Search';
import { Profile } from './pages/Profile';
import { Community } from './pages/Community';
import { Saved } from './pages/Saved';
import { PointsHistory } from './pages/PointsHistory';
import { ExploreMap } from './pages/ExploreMap';
import { PostDetail } from './pages/PostDetail';
import { FavoriteStores } from './pages/FavoriteStores';
import { ShoppingPlans } from './pages/ShoppingPlans';
import { StoreDetail } from './pages/StoreDetail';
import { CheckoutTime } from './pages/CheckoutTime';
import { Login } from './pages/Login';
import { SplashScreen } from './components/SplashScreen';
import { Mail, Check, Loader2 } from 'lucide-react';

const Toast: React.FC = () => {
  const { toast } = useApp();
  if (!toast || !toast.visible) return null;

  return (
    <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-[300] bg-gray-900/95 dark:bg-gray-100/95 text-white dark:text-gray-900 px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl animate-toast whitespace-nowrap border border-white/20">
       <div className="bg-green-500 rounded-full p-1">
          <Check size={14} className="text-white" />
       </div>
       <span className="text-[11px] font-black uppercase tracking-widest">{toast.message}</span>
    </div>
  );
};

const EmailConfirmationModal: React.FC = () => {
  const { lastSentEmail, lastRecipientEmail, setLastSentEmail } = useApp();
  if (!lastSentEmail) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-fade-in">
       <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-[40px] shadow-2xl border border-white/20 relative overflow-hidden flex flex-col max-h-[80vh]">
          <div className="bg-gradient-to-br from-[#E11145] to-[#8A1F96] p-8 text-white flex flex-col items-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
             <div className="relative w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-[#E11145] shadow-xl animate-bounce mb-4">
                <Mail size={40} />
             </div>
             <h2 className="text-xl font-header font-bold text-center">Đã gửi email!</h2>
             <p className="text-[10px] opacity-90 mt-1 uppercase tracking-widest font-bold text-center">
                Đã gửi đến: {lastRecipientEmail}
             </p>
          </div>

          <div className="p-6 flex-1 overflow-y-auto no-scrollbar">
             <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-4 border border-gray-100 dark:border-gray-700 italic text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                {lastSentEmail}
             </div>
          </div>

          <div className="p-6 pt-0">
             <button 
               onClick={() => setLastSentEmail(null)}
               className="w-full bg-[#1A1A1A] dark:bg-white dark:text-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg"
             >
               Tuyệt vời!
               <Check size={18} />
             </button>
          </div>
       </div>
    </div>
  );
};

const LoadingOverlay: React.FC = () => {
  const { isOrdering } = useApp();
  if (!isOrdering) return null;

  return (
    <div className="fixed inset-0 z-[250] bg-black/40 backdrop-blur-sm flex items-center justify-center">
       <div className="bg-white dark:bg-gray-800 p-8 rounded-[32px] shadow-2xl flex flex-col items-center">
          <Loader2 className="text-[#E11145] animate-spin mb-4" size={48} />
          <p className="font-header font-bold text-gray-800 dark:text-white">Đang xử lý đơn hàng...</p>
          <p className="text-xs text-gray-400 mt-2">Hệ thống đang đồng bộ dữ liệu</p>
       </div>
    </div>
  );
};

const MainLayout: React.FC = () => {
  const { currentPage, isLoggedIn } = useApp();
  const [loading, setLoading] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [currentPage]);

  const renderPage = () => {
    if (!isLoggedIn && (currentPage === 'profile' || currentPage === 'checkout-time' || currentPage === 'login')) {
      return <Login />;
    }
    
    switch(currentPage) {
      case 'home': return <Home />;
      case 'products': return <Products />;
      case 'shopping': return <Shopping />;
      case 'community': return <Community />;
      case 'profile': return <Profile />;
      case 'product-detail': return <ProductDetail />;
      case 'cart-history': return <CartHistory />;
      case 'search': return <SearchPage />;
      case 'saved': return <Saved />;
      case 'points-history': return <PointsHistory />;
      case 'explore-map': return <ExploreMap />;
      case 'post-detail': return <PostDetail />;
      case 'favorite-stores': return <FavoriteStores />;
      case 'shopping-plans': return <ShoppingPlans />;
      case 'store-detail': return <StoreDetail />;
      case 'checkout-time': return <CheckoutTime />;
      case 'login': return <Login />;
      default: return <Home />;
    }
  };

  // Header luôn xuất hiện trên các trang chính
  const showHeader = !['login', 'explore-map', 'checkout-time', 'product-detail', 'store-detail'].includes(currentPage);
  const showBottomNav = !['checkout-time', 'explore-map', 'login'].includes(currentPage);

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-900 h-screen relative shadow-[0_0_80px_rgba(0,0,0,0.08)] flex flex-col overflow-hidden transition-colors">
      <SplashScreen />
      <LoadingOverlay />
      <EmailConfirmationModal />
      <Toast />
      {!loading && (
        <>
          {/* Header FIXED */}
          {showHeader && (
            <div className="fixed top-0 w-full max-w-md z-50">
              <Header />
            </div>
          )}
          
          {/* Main Content với Padding để không bị che */}
          <main 
            ref={scrollContainerRef}
            className={`h-full overflow-y-auto no-scrollbar scroll-smooth 
              ${showHeader ? 'pt-[150px]' : ''} 
              ${showBottomNav ? 'pb-[90px]' : ''}
            `}
          >
            {renderPage()}
          </main>
          
          {/* Bottom Nav FIXED */}
          {showBottomNav && (
            <div className="fixed bottom-0 w-full max-w-md z-50 bg-white">
              <BottomNav />
            </div>
          )}
        </>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
};

export default App;
