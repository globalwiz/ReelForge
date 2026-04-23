/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, History, Settings, HelpCircle, Palette, Sparkles } from 'lucide-react';

export function Sidebar() {
  const menuItems = [
    { icon: <Home size={20} />, label: 'Discover', active: true },
    { icon: <Palette size={20} />, label: 'Vibe Check' },
    { icon: <History size={20} />, label: 'My Creations' },
  ];

  const bottomItems = [
    { icon: <Settings size={20} />, label: 'Settings' },
    { icon: <HelpCircle size={20} />, label: 'Support' },
  ];

  return (
    <aside className="w-16 md:w-64 border-r border-zinc-800 flex flex-col h-screen sticky top-0 bg-zinc-950/50 backdrop-blur-md z-50">
      <div className="p-4 md:p-6 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-600/20">
          <Sparkles className="text-white" size={24} />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white hidden md:block">
          ReelForge <span className="text-zinc-500 font-medium text-sm">Pro</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 py-4 flex flex-col gap-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              item.active 
                ? 'bg-zinc-900 border border-zinc-800 text-white font-medium shadow-sm' 
                : 'text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300'
            }`}
          >
            {item.icon}
            <span className="hidden md:block">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="px-4 py-6 flex flex-col gap-2">
        {bottomItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-4 px-4 py-3 rounded-xl text-zinc-500 hover:bg-zinc-900/50 hover:text-zinc-300 transition-all"
          >
            {item.icon}
            <span className="hidden md:block">{item.label}</span>
          </button>
        ))}
        
        <div className="mt-4 p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hidden md:block">
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Power User</p>
          <p className="text-xs text-zinc-400 leading-relaxed mb-4">Unlimited generations and priority GPU access.</p>
          <button className="w-full bg-indigo-600 text-white py-2.5 rounded-xl text-xs font-bold hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20">
            Upgrade to Pro
          </button>
        </div>
      </div>
    </aside>
  );
}
