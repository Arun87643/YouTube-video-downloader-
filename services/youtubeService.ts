
import { VideoMetadata, ResolutionOption } from '../types';

/**
 * In a real application, this service would interact with a backend 
 * that uses libraries like yt-dlp to fetch metadata and stream video content.
 */

export const validateYouTubeUrl = (url: string): boolean => {
  const ytRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
  return ytRegex.test(url);
};

export const fetchMetadata = async (url: string): Promise<VideoMetadata> => {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 1500));

  const isShort = url.includes('/shorts/');
  
  // Simulated metadata response
  return {
    id: 'dQw4w9WgXcQ',
    title: isShort ? 'Incredible Skill Showcase #shorts' : 'The Most Beautiful Scenery in the World - 4K Ultra HD',
    author: 'Nature Explorer',
    thumbnail: 'https://picsum.photos/seed/youtube/1280/720',
    duration: isShort ? '0:55' : '10:24',
    viewCount: '1.2M views',
    isShort
  };
};

export const getResolutionOptions = (isShort: boolean): ResolutionOption[] => {
  return [
    { quality: '1080p', format: 'mp4', size: '124 MB', available: !isShort },
    { quality: '720p', format: 'mp4', size: '62 MB', available: true },
    { quality: '480p', format: 'mp4', size: '34 MB', available: true },
    { quality: '360p', format: 'mp4', size: '18 MB', available: true },
    { quality: 'Audio Only', format: 'mp3', size: '8 MB', available: true },
  ];
};

export const simulateDownload = (onProgress: (pct: number) => void): Promise<void> => {
  return new Promise((resolve) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        onProgress(progress);
        clearInterval(interval);
        resolve();
      } else {
        onProgress(progress);
      }
    }, 400);
  });
};
