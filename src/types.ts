export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

export type MediaType = 'image' | 'video';

export interface MediaItem {
  id: string;
  type: MediaType;
  url: string;
  prompt: string;
  aspectRatio: AspectRatio;
  duration?: number; // for video
  createdAt: number;
}

export interface GenerationRequest {
  prompt: string;
  type: MediaType;
  aspectRatio: AspectRatio;
  duration?: number;
}
