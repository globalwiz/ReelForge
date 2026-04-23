/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, Image as ImageIcon, Video, Layers, Clock, Send, Loader2 } from 'lucide-react';
import { AspectRatio, MediaType, MediaItem } from '../types';
import { generateImage, generateVideo } from '../lib/gemini';
import { MediaCard } from './MediaCard';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function GenerationInterface() {
  const [prompt, setPrompt] = useState('');
  const [mediaType, setMediaType] = useState<MediaType>('image');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [duration, setDuration] = useState<number>(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      let url: string;
      if (mediaType === 'image') {
        url = await generateImage(prompt, aspectRatio);
      } else {
        // For video, only 16:9 and 9:16 are supported in the simplified API logic here
        const videoRatio = aspectRatio === '9:16' ? '9:16' : '16:9';
        url = await generateVideo(prompt, videoRatio);
      }
      
      const newItem: MediaItem = {
        id: crypto.randomUUID(),
        type: mediaType,
        url,
        prompt,
        aspectRatio,
        duration: mediaType === 'video' ? duration : undefined,
        createdAt: Date.now(),
      };
      
      setItems(prev => [newItem, ...prev]);
      setPrompt('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-7xl mx-auto w-full p-4 md:p-6 gap-4 overflow-hidden">
      {/* Header Info */}
      <div className="flex justify-between items-center px-2">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
             <Sparkles className="text-indigo-500" size={24} />
             ReelForge <span className="text-zinc-500 font-medium text-lg">Studio</span>
          </h2>
        </div>
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
           <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <span>GPU Active</span>
           </div>
           <div className="h-4 w-px bg-zinc-800"></div>
           <span>Credits: 1,420</span>
        </div>
      </div>

      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 overflow-hidden">
        {/* Left Column: Preview / Grid */}
        <div className="md:col-span-8 md:row-span-5 bento-card p-4 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Live Workspace</h3>
            {items.length > 0 && (
              <span className="text-[10px] font-mono text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-full border border-indigo-400/20">
                {items.length} Assets Generated
              </span>
            )}
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {items.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
            
            {isGenerating && (
              <div className="bg-zinc-900 border border-zinc-800 border-dashed aspect-square rounded-2xl flex flex-col items-center justify-center gap-4 text-zinc-600 animate-pulse">
                <div className="relative">
                  <Sparkles className="animate-bounce" size={40} />
                  <Loader2 className="absolute -top-2 -right-2 animate-spin text-indigo-500" size={16} />
                </div>
                <p className="text-xs font-medium uppercase tracking-tighter">Synthesizing...</p>
              </div>
            )}
          </div>

          {items.length === 0 && !isGenerating && (
            <div className="flex-1 flex flex-col items-center justify-center opacity-20 py-12">
              <div className="w-32 h-32 border-4 border-zinc-800 rounded-full flex items-center justify-center mb-6 border-dashed">
                <Layers size={48} />
              </div>
              <p className="text-sm uppercase tracking-[0.2em] font-bold">Waiting for input</p>
            </div>
          )}
        </div>

        {/* Right Column: Settings */}
        <div className="md:col-span-4 md:row-span-5 flex flex-col gap-4">
          {/* Format Selection Card */}
          <section className="bento-card p-6 flex flex-col gap-6">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
                <Layers size={14} /> Media Context
              </h2>
              <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-950 rounded-2xl border border-zinc-800">
                <button
                  onClick={() => setMediaType('image')}
                  className={cn(
                    "flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all",
                    mediaType === 'image' 
                      ? "bg-zinc-800 text-white border border-zinc-700 shadow-xl" 
                      : "text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  <ImageIcon size={14} />
                  <span>Image</span>
                </button>
                <button
                  onClick={() => setMediaType('video')}
                  className={cn(
                    "flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all",
                    mediaType === 'video' 
                      ? "bg-zinc-800 text-white border border-zinc-700 shadow-xl" 
                      : "text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  <Video size={14} />
                  <span>Video</span>
                </button>
              </div>
            </div>

            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
                <Layers size={14} /> Aspect Ratio
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {(['1:1', '16:9', '9:16', '4:3', '3:4'] as AspectRatio[]).map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={cn(
                      "py-2 rounded-xl text-[10px] font-bold transition-all border",
                      aspectRatio === ratio 
                        ? "bg-indigo-600/10 border-indigo-500/30 text-indigo-400" 
                        : "bg-zinc-950 border-zinc-800 text-zinc-600 hover:border-zinc-700"
                    )}
                  >
                    {ratio === '1:1' ? 'Square' : ratio === '16:9' ? 'Wide' : ratio === '9:16' ? 'Vertical' : ratio === '4:3' ? 'Photo' : 'Portrait'} ({ratio})
                  </button>
                ))}
              </div>
            </div>

            {mediaType === 'video' && (
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-4">
                  <span className="flex items-center gap-2"><Clock size={14} /> Clip Length</span>
                  <span className="text-indigo-400 font-mono">{duration}s</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="15"
                  step="5"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            )}
          </section>

          {/* Export / Quick Actions */}
          <section className="bento-card p-6 flex-1">
             <h2 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-4">Channel Presets</h2>
             <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center transition-transform group-hover:scale-110">
                      <ImageIcon size={14} className="text-white" />
                    </div>
                    <span className="text-xs font-semibold text-zinc-300">Reels / Shorts</span>
                  </div>
                  <Send size={12} className="text-zinc-600 group-hover:text-indigo-400" />
                </div>
                <div className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center transition-transform group-hover:scale-110">
                      <Video size={14} className="text-white" />
                    </div>
                    <span className="text-xs font-semibold text-zinc-300">Viral TikTok</span>
                  </div>
                  <Send size={12} className="text-zinc-600 group-hover:text-indigo-400" />
                </div>
             </div>
          </section>
        </div>

        {/* Bottom Bar: Prompt Input */}
        <div className="md:col-span-12 md:row-span-1 bento-card p-2 flex items-center gap-2 shadow-2xl relative group">
          <div className="flex-1 flex items-center gap-4 px-4 h-full">
            <span className="text-indigo-500/50 group-focus-within:text-indigo-500 transition-colors">
              <Sparkles size={18} />
            </span>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="A cinematic drone shot of futuristic Tokyo with neon lights..."
              className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-zinc-600 placeholder:italic transition-all"
            />
          </div>
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="h-12 px-8 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-zinc-800 rounded-2xl font-bold flex items-center gap-2 text-white transition-all shadow-lg shadow-indigo-600/10 active:scale-95"
          >
            {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
            <span className="hidden sm:inline">Generate Asset</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex justify-between items-center text-[10px] text-zinc-600 px-4 py-2">
        <div className="flex gap-6 uppercase tracking-widest font-bold">
           <span>Model: <span className="text-zinc-400">Gemini 3.1 Pro</span></span>
           <span>Studio: <span className="text-zinc-400">Vivid-Preview</span></span>
        </div>
        <div className="flex gap-6 uppercase tracking-widest font-bold items-center">
           <a href="#" className="hover:text-zinc-400 transition-colors">Documentation</a>
           <div className="w-1 h-1 rounded-full bg-zinc-800"></div>
           <a href="#" className="hover:text-zinc-400 transition-colors">Cloud Policy</a>
        </div>
      </footer>

      {error && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 p-3 bg-red-500 border border-red-400/20 rounded-xl text-white text-xs font-bold shadow-2xl flex items-center gap-3 z-[100] animate-in fade-in slide-in-from-top-4">
          <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">!</div>
          {error}
          <button onClick={() => setError(null)} className="ml-4 opacity-50 hover:opacity-100 italic font-normal">dismiss</button>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }
      `}</style>
    </div>
  );
}
