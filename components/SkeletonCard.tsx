
import React from 'react';

interface SkeletonProductCardProps {
  horizontal?: boolean;
}

export const SkeletonProductCard: React.FC<SkeletonProductCardProps> = ({ horizontal }) => {
  if (horizontal) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-3 flex gap-4 border border-gray-50 dark:border-gray-700">
        <div className="w-20 h-20 skeleton rounded-xl shrink-0"></div>
        <div className="flex-1 flex flex-col justify-between py-1">
           <div className="space-y-2">
              <div className="h-4 skeleton rounded-lg w-3/4"></div>
              <div className="h-3 skeleton rounded-lg w-1/2"></div>
           </div>
           <div className="flex items-end justify-between">
              <div className="h-5 skeleton rounded-lg w-20"></div>
              <div className="w-8 h-8 skeleton rounded-lg"></div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden flex flex-col border border-gray-50 dark:border-gray-700">
      <div className="h-40 skeleton"></div>
      <div className="p-3 flex flex-col flex-1 space-y-3">
        <div className="h-2 skeleton rounded-full w-1/3"></div>
        <div className="space-y-1.5">
           <div className="h-3.5 skeleton rounded-lg w-full"></div>
           <div className="h-3.5 skeleton rounded-lg w-4/5"></div>
        </div>
        <div className="h-3 skeleton rounded-full w-1/2"></div>
        <div className="mt-auto pt-2 flex items-center justify-between">
          <div className="h-6 skeleton rounded-lg w-16"></div>
          <div className="w-9 h-9 skeleton rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};
