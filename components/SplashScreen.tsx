
import React, { useEffect, useState } from 'react';

export const SplashScreen: React.FC = () => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-gradient-to-b from-[#E11145] to-[#8A1F96] transition-opacity duration-500 ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="relative flex flex-col items-center animate-fade-in">
        {/* Logo Mockup */}
        <div className="flex items-center gap-3 mb-6">
        
         <img src="https://ik.imagekit.io/39wvgoqre/DEALDAY/Logo%20-%20white%20(1).png?updatedAt=1766121251859" />
        </div>
        
        <p className="text-white text-xl font-medium tracking-wide">
          <img src="https://ik.imagekit.io/39wvgoqre/DEALDAY/tagline%20(1).png?updatedAt=1766121252342" alt="" />
        </p>

        {/* Decorative curves from image */}
        <div className="absolute top-[-150px] right-[-100px] w-64 h-64 border border-white/10 rounded-full"></div>
        <div className="absolute top-[-180px] right-[-130px] w-80 h-80 border border-white/10 rounded-full"></div>
        <div className="absolute top-[-210px] right-[-160px] w-96 h-96 border border-white/10 rounded-full"></div>
        
        <div className="absolute bottom-[-100px] left-[-80px] w-72 h-72 border border-white/10 rounded-full"></div>
        <div className="absolute bottom-[-130px] left-[-110px] w-88 h-88 border border-white/10 rounded-full"></div>
      </div>
    </div>
  );
};
