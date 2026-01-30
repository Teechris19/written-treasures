import React from 'react';
import { Section } from './Section';
import { Calendar, MessageCircle, Heart } from 'lucide-react';

export const CommunityPage: React.FC = () => {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen pt-20">
       <div className="bg-brand-900 text-white py-24 px-6 text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 relative z-10">The Gathering Place</h1>
           <p className="text-xl text-brand-100 max-w-2xl mx-auto relative z-10">
               A space for prayer, discussion, and connection. Because faith is not meant to be walked alone.
           </p>
       </div>

       <Section>
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               
               {/* Prayer Wall */}
               <div className="lg:col-span-2 space-y-8">
                   <div className="flex items-center justify-between">
                       <h2 className="text-3xl font-serif font-bold text-zinc-900 dark:text-white">Community Prayer Wall</h2>
                       <button className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">Share Request</button>
                   </div>

                   <div className="space-y-4">
                       {[
                           { name: 'Hannah M.', time: '2 hours ago', text: 'Praying for clarity in my career path. Feeling a bit lost but trusting His timing.', likes: 24 },
                           { name: 'David K.', time: '5 hours ago', text: 'Praise report! My mother’s surgery went well. Thank you for the prayers, family.', likes: 156 },
                           { name: 'Sarah J.', time: '1 day ago', text: 'Seeking peace during a turbulent season of transition.', likes: 42 }
                       ].map((post, i) => (
                           <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-brand-200 transition-colors">
                               <div className="flex justify-between items-start mb-3">
                                   <div className="flex items-center gap-3">
                                       <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center font-serif font-bold text-zinc-500">
                                           {post.name.charAt(0)}
                                       </div>
                                       <div>
                                           <h4 className="font-bold text-zinc-900 dark:text-white">{post.name}</h4>
                                           <span className="text-xs text-zinc-500">{post.time}</span>
                                       </div>
                                   </div>
                               </div>
                               <p className="text-zinc-700 dark:text-zinc-300 mb-4">{post.text}</p>
                               <div className="flex gap-4">
                                   <button className="flex items-center gap-1.5 text-zinc-500 hover:text-brand-600 text-sm transition-colors">
                                       <Heart size={16} /> Pray ({post.likes})
                                   </button>
                                   <button className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white text-sm transition-colors">
                                       <MessageCircle size={16} /> Encouragement
                                   </button>
                               </div>
                           </div>
                       ))}
                   </div>
               </div>

               {/* Upcoming Events */}
               <div className="space-y-8">
                   <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white">Upcoming Events</h2>
                   <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                       <img src="https://images.unsplash.com/photo-1511632765486-a01980968a0c?q=80&w=2670&auto=format&fit=crop" alt="Event" className="w-full h-40 object-cover" />
                       <div className="p-6">
                           <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase mb-2">
                               <Calendar size={14} /> Next Month
                           </div>
                           <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Written Treasures Retreat</h3>
                           <p className="text-sm text-zinc-500 mb-4">A weekend of silence, study, and fellowship in the mountains.</p>
                           <button className="w-full py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800">View Details</button>
                       </div>
                   </div>

                   <div className="bg-zinc-100 dark:bg-zinc-900 p-6 rounded-xl">
                       <h3 className="font-bold text-zinc-900 dark:text-white mb-4">Discussion of the Week</h3>
                       <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 italic">"How do you maintain focus during quiet time in a busy season?"</p>
                       <button className="text-brand-600 text-sm font-bold hover:underline">Join the conversation &rarr;</button>
                   </div>
               </div>
           </div>
       </Section>
    </div>
  );
};