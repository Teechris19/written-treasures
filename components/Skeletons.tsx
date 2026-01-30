import React from 'react';

export const ProductCardSkeleton = () => (
    <div className="flex flex-col h-full animate-pulse">
        <div className="aspect-[3/4] bg-zinc-200 dark:bg-zinc-800 rounded-xl mb-4"></div>
        <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2 mb-4"></div>
        <div className="mt-auto flex justify-between items-center pt-3 border-t border-dashed border-zinc-200 dark:border-zinc-800">
             <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3"></div>
             <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/4"></div>
        </div>
    </div>
);

export const ProductDetailSkeleton = () => (
    <div className="animate-pulse">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-24">
        {/* Left: Image Skeleton */}
        <div className="w-full lg:w-1/2">
           <div className="aspect-[3/4] bg-zinc-200 dark:bg-zinc-800 rounded-2xl"></div>
        </div>

        {/* Right: Info Skeleton */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
           <div className="mb-6 space-y-4">
               <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-800 rounded-full"></div>
               <div className="h-12 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded-lg"></div>
               <div className="h-10 w-32 bg-zinc-200 dark:bg-zinc-800 rounded-lg"></div>
           </div>

           <div className="space-y-3 mb-8">
               <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded"></div>
               <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded"></div>
               <div className="h-4 w-5/6 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
               <div className="h-4 w-4/6 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
           </div>

           <div className="flex flex-col gap-4 mb-10">
               <div className="flex gap-4">
                  <div className="h-14 flex-1 bg-zinc-200 dark:bg-zinc-800 rounded-xl"></div>
                  <div className="h-14 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-xl"></div>
               </div>
               <div className="h-12 w-full bg-zinc-200 dark:bg-zinc-800 rounded-xl"></div>
           </div>
        </div>
      </div>
    </div>
);