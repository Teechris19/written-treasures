import React from 'react';
import { Section } from './Section';
import { BookOpen, Calendar, Users } from 'lucide-react';

export const BookClubPage: React.FC = () => {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen pt-20">
       <div className="py-16 bg-zinc-900 dark:bg-black text-white text-center border-b border-zinc-800">
           <span className="inline-block py-1 px-3 rounded-full bg-brand-900 text-brand-200 text-xs font-bold uppercase tracking-wider mb-4">Join 2,000+ Members</span>
           <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Written Treasures Book Club</h1>
           <p className="text-zinc-300 max-w-xl mx-auto">Read along with us as we explore classics and modern works that stir the soul.</p>
       </div>

       <Section>
           <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
               <div className="w-full md:w-1/3">
                   <div className="aspect-[2/3] bg-zinc-200 dark:bg-zinc-800 rounded-xl shadow-2xl relative">
                       {/* Mock Book Cover */}
                       <img 
                            src="https://picsum.photos/seed/bookclub/600/900" 
                            alt="Current Read" 
                            className="w-full h-full object-cover rounded-xl"
                        />
                       <div className="absolute top-4 right-4 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                           Current Read
                       </div>
                   </div>
               </div>
               <div className="w-full md:w-2/3">
                   <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-2">October - November</h2>
                   <h3 className="text-4xl font-serif font-bold text-zinc-900 dark:text-white mb-6">The Pursuit of God</h3>
                   <p className="text-xl text-zinc-700 dark:text-zinc-300 mb-8 italic">by A.W. Tozer</p>
                   
                   <div className="grid grid-cols-2 gap-6 mb-8">
                       <div className="flex items-start gap-3">
                           <Calendar className="text-brand-600 mt-1" />
                           <div>
                               <h4 className="font-bold text-zinc-900 dark:text-white">Timeline</h4>
                               <p className="text-sm text-zinc-600 dark:text-zinc-400">4 Weeks (Oct 1 - Oct 31)</p>
                           </div>
                       </div>
                       <div className="flex items-start gap-3">
                           <Users className="text-brand-600 mt-1" />
                           <div>
                               <h4 className="font-bold text-zinc-900 dark:text-white">Community</h4>
                               <p className="text-sm text-zinc-600 dark:text-zinc-400">Weekly Zoom Discussions</p>
                           </div>
                       </div>
                   </div>

                   <div className="flex gap-4">
                       <button className="px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg transition-colors">
                           Join the Discussion
                       </button>
                       <button className="px-8 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-medium rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                           Download Guide
                       </button>
                   </div>
               </div>
           </div>

           <div className="border-t border-zinc-200 dark:border-zinc-800 pt-16">
               <h3 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white mb-8">Past Reads</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                   {[1, 2, 3, 4].map((i) => (
                       <div key={i} className="group cursor-pointer">
                           <div className="aspect-[2/3] bg-zinc-100 dark:bg-zinc-800 rounded-lg mb-4 overflow-hidden relative">
                               <img src={`https://picsum.photos/seed/past${i}/400/600`} alt="Past book" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                   <BookOpen className="text-white" />
                               </div>
                           </div>
                           <h4 className="font-bold text-zinc-900 dark:text-white text-sm">Mere Christianity</h4>
                           <p className="text-xs text-zinc-500">C.S. Lewis</p>
                       </div>
                   ))}
               </div>
           </div>
       </Section>
    </div>
  );
};