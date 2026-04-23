/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Download, Share2, Music, Video, Image as ImageIcon, Maximize2, MoreHorizontal } from 'lucide-react';
import { MediaItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { MediaReviewModal } from './MediaReviewModal';

interface MediaCardProps {
  item: MediaItem;
}

export function MediaCard({ item }: MediaCardProps) {
  const [isReviewing, setIsReviewing] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = item.url;
    link.download = `reelforge-${item.type}-${Date.now()}.${item.type === 'video' ? 'mp4' : 'png'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const shareToSocial = (platform: string) => {
    console.log(`Sharing to ${platform}:`, item.url);
    alert(`Exporting to ${platform} format... Ready for download!`);
    handleDownload();
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bento-card overflow-hidden group relative flex flex-col hover:border-indigo-500/50 transition-all shadow-lg hover:shadow-indigo-500/10"
      >
        <div className={`relative ${item.aspectRatio === '9:16' ? 'aspect-[9/16]' : item.aspectRatio === '16:9' ? 'aspect-[16/9]' : 'aspect-square'} bg-zinc-950`}>
          {item.type === 'video' ? (
            <video
              src={item.url}
              className="w-full h-full object-contain"
              onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
              onMouseLeave={(e) => (e.target as HTMLVideoElement).pause()}
              loop
              muted
            />
          ) : (
            <img
              src={item.url}
              alt={item.prompt}
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          )}
          
          <div className="absolute inset-0 bg-zinc-950/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 backdrop-blur-sm">
            <div className="absolute top-3 left-3 bg-indigo-600/20 backdrop-blur-md px-2 py-1 rounded-full text-[10px] font-bold border border-indigo-500/30 text-indigo-400">
               {item.type.toUpperCase()} • {item.aspectRatio}
            </div>
            
            <button 
              onClick={() => setIsReviewing(true)}
              className="absolute top-3 right-3 bg-zinc-800 p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-zinc-700 transition-colors border border-zinc-700"
              title="Advanced Quality Control"
            >
              <Maximize2 size={14} />
            </button>

            <p className="text-[11px] text-white line-clamp-2 mb-4 font-medium leading-relaxed italic opacity-80">"{item.prompt}"</p>
            
            <div className="flex gap-2">
              <button
                onClick={() => setIsReviewing(true)}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 rounded-xl flex items-center justify-center gap-2 transition-colors text-xs font-bold border border-white/10"
              >
                <Maximize2 size={14} />
                <span>QC Review</span>
              </button>
              
              <div className="flex gap-1">
                <button
                  onClick={handleDownload}
                  className="p-2 bg-indigo-600 rounded-xl hover:bg-indigo-500 text-white transition-colors border border-indigo-400"
                  title="Download Raw"
                >
                  <Download size={14} />
                </button>
                <button
                  onClick={() => shareToSocial('TikTok')}
                  className="p-2 bg-zinc-800 rounded-xl hover:bg-zinc-700 text-white transition-colors border border-zinc-700"
                >
                  <Music size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-3 flex items-center justify-between bg-zinc-900 border-t border-zinc-800">
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
            {item.type === 'video' ? <Video size={12} className="text-indigo-400" /> : <ImageIcon size={12} className="text-indigo-400" />}
            <span>{item.aspectRatio}</span>
            {item.duration && <span>• {item.duration}s</span>}
          </div>
          <button className="text-zinc-600 hover:text-zinc-400 transition-colors">
            <MoreHorizontal size={14} />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {isReviewing && (
          <MediaReviewModal item={item} onClose={() => setIsReviewing(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
