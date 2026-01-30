import React from 'react';
import { Section } from './Section';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen pt-20">
        
        {/* About Hero */}
        <div className="py-24 px-6 max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-zinc-900 dark:text-white mb-8">
                Crafting Tools for <br/> <span className="text-brand-600 italic">Eternal Purpose</span>
            </h1>
            <p className="text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Written Treasures was born from a simple desire: to bring beauty and excellence back to the tools we use for our spiritual walk. We believe that when you hold a quality Bible or journal, it invites you to linger longer in His presence.
            </p>
        </div>

        <div className="w-full h-[500px] overflow-hidden">
            <img src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=2573&auto=format&fit=crop" alt="Workspace" className="w-full h-full object-cover" />
        </div>

        <Section className="py-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                    { title: 'The Mission', text: 'To equip the saints with resources that inspire depth, foster consistency, and honor the sacredness of study.' },
                    { title: 'The Vision', text: 'A generation of believers who treasure the Word of God and document their journey with intentionality and grace.' },
                    { title: 'The Promise', text: 'Every product is crafted with premium materials, ensuring they stand the test of time as heirlooms of faith.' }
                ].map((item, i) => (
                    <div key={i} className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800">
                        <h3 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white mb-4">{item.title}</h3>
                        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{item.text}</p>
                    </div>
                ))}
            </div>
        </Section>

        {/* Team Teaser */}
        <div className="bg-zinc-100 dark:bg-zinc-900 py-24">
             <Section>
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop" alt="Team" className="rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500" />
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl font-serif font-bold text-zinc-900 dark:text-white mb-6">Behind the Scenes</h2>
                        <p className="text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
                            We are a small team of designers, theologians, and writers passionate about the intersection of faith and art. Based in the heart of the creative district, we pour prayer into every package we ship.
                        </p>
                        <button className="text-brand-600 font-bold hover:underline">Read our founding story &rarr;</button>
                    </div>
                </div>
             </Section>
        </div>
    </div>
  );
};