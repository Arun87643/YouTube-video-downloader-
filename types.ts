
export interface VideoMetadata {
  id: string;
  title: string;
  author: string;
  thumbnail: string;
  duration: string;
  viewCount: string;
  isShort: boolean;
}

export interface ResolutionOption {
  quality: string;
  format: 'mp4' | 'mp3';
  size: string;
  available: boolean;
}

export type DownloadState = 'idle' | 'analyzing' | 'ready' | 'processing' | 'completed' | 'error';
