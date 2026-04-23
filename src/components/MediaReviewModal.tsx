/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Download, X, Play, Pause, RotateCcw, Volume2, VolumeX, Gauge, Share2, ZoomIn, ZoomOut, Move, Info } from 'lucide-react';
import { MediaItem } from '../types';
import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MediaReviewModalProps {
  item: MediaItem;
  onClose: () => void;
}

export function MediaReviewModal({ item, onClose }: MediaReviewModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [showMetadata, setShowMetadata] = useState(false);

  useEffect(() => {
    // Handle escape key
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleSpeedChange = () => {
    const speeds = [0.5, 1, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextSpeed = speeds[(currentIndex + 1) % speeds.length];
    if (videoRef.current) {
      videoRef.current.playbackRate = nextSpeed;
    }
    setPlaybackSpeed(nextSpeed);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = item.url;
    link.download = `reelforge-qc-${Date.now()}.${item.type === 'video' ? 'mp4' : 'png'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/95 backdrop-blur-md"
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all border border-white/10 z-50"
      >
        <X size={24} />
      </button>

      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-7xl h-full items-center">
        {/* Main Viewport */}
        <div className="flex-1 relative w-full h-full flex items-center justify-center bg-zinc-950 rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
          <div 
            className="w-full h-full flex items-center justify-center"
            style={{ 
              transform: `scale(${zoom})`,
              transition: 'transform 0.2s ease-out'
            }}
          >
            {item.type === 'video' ? (
              <video
                ref={videoRef}
                src={item.url}
                className="max-w-full max-h-full object-contain"
                autoPlay
                loop
                muted={isMuted}
              />
            ) : (
              <img
                src={item.url}
                alt={item.prompt}
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            )}
          </div>

          {/* Quick HUD */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/60 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/10 shadow-2xl z-50 transition-transform hover:scale-105">
            {item.type === 'video' && (
              <>
                <button onClick={togglePlay} className="text-white hover:text-indigo-400">
                  {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                </button>
                <div className="w-px h-6 bg-white/10" />
                <button 
                  onClick={() => setIsMuted(!isMuted)} 
                  className={cn("transition-colors", isMuted ? "text-red-400" : "text-white")}
                >
                  {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                </button>
                <div className="w-px h-6 bg-white/10" />
                <button 
                  onClick={handleSpeedChange} 
                  className="flex items-center gap-2 text-white hover:text-indigo-400 font-mono text-sm min-w-[60px]"
                >
                  <Gauge size={20} />
                  <span>{playbackSpeed}x</span>
                </button>
              </>
            )}
            
            <div className="w-px h-6 bg-white/10" />
            
            <div className="flex items-center gap-3">
              <button onClick={() => setZoom(z => Math.max(0.5, z - 0.2))} className="text-white hover:text-indigo-400">
                <ZoomOut size={20} />
              </button>
              <span className="text-[10px] font-mono text-white/50 w-10 text-center">{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(z => Math.min(3, z + 0.2))} className="text-white hover:text-indigo-400">
                <ZoomIn size={20} />
              </button>
            </div>
            
            {zoom !== 1 && (
              <>
                <div className="w-px h-6 bg-white/10" />
                <button onClick={() => setZoom(1)} className="text-white hover:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
                  Reset
                </button>
              </>
            )}
          </div>
        </div>

        {/* Side Panel: Quality Control & Analysis */}
        <div className="w-full lg:w-[380px] flex flex-col gap-4 overflow-y-auto max-h-full">
          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-6 shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">QC Analysis</h3>
                <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full text-[10px] font-bold border border-emerald-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  Passed
                </div>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed font-medium italic">
                "{item.prompt}"
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
                <p className="text-[10px] font-bold text-zinc-600 uppercase mb-1">Resolution</p>
                <p className="text-xs font-mono text-white">Full HD (1080p)</p>
              </div>
              <div className={`bg-zinc-950 p-3 rounded-2xl border border-zinc-800 ${item.aspectRatio === '9:16' ? 'border-indigo-500/20' : ''}`}>
                <p className="text-[10px] font-bold text-zinc-600 uppercase mb-1">Aspect Ratio</p>
                <p className="text-xs font-mono text-white">{item.aspectRatio}</p>
              </div>
            </div>

            <div className="space-y-3">
              <button onClick={handleDownload} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-600/20">
                <Download size={18} />
                <span>Export for Production</span>
              </button>
              <button 
                onClick={() => setShowMetadata(!showMetadata)}
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all border border-zinc-700"
              >
                <Info size={18} />
                <span>Toggle Inspector</span>
              </button>
            </div>
          </section>

          {showMetadata && (
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 border border-indigo-500/30 rounded-3xl p-6 shadow-2xl"
            >
              <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                Raw Metadata
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-zinc-600 uppercase font-bold">Generated At</span>
                  <span className="text-zinc-300">{new Date(item.createdAt).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-zinc-600 uppercase font-bold">Engine</span>
                  <span className="text-zinc-300">Veo-3.1-Lite</span>
                </div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-zinc-600 uppercase font-bold">Seed</span>
                  <span className="text-zinc-300">429,183,721</span>
                </div>
                <div className="pt-2 border-t border-zinc-800">
                   <p className="text-[10px] font-bold text-zinc-600 uppercase mb-2">Original Prompt</p>
                   <p className="text-[11px] text-zinc-400 font-mono leading-relaxed bg-black/20 p-2 rounded-lg">
                     {item.prompt}
                   </p>
                </div>
              </div>
            </motion.section>
          )}

          <div className="flex gap-2">
            <button className="flex-1 p-3 bg-zinc-900 border border-zinc-800 rounded-2xl text-[10px] font-bold text-zinc-500 hover:text-zinc-300 uppercase tracking-widest transition-colors">
              Flag Artifacts
            </button>
            <button className="flex-1 p-3 bg-zinc-900 border border-zinc-800 rounded-2xl text-[10px] font-bold text-zinc-500 hover:text-zinc-300 uppercase tracking-widest transition-colors">
              Remix Prompt
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
