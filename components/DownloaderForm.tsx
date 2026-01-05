
import React, { useState, useMemo } from 'react';
import { ICONS } from '../constants';
import { validateYouTubeUrl, fetchMetadata, getResolutionOptions, simulateDownload } from '../services/youtubeService';
import { VideoMetadata, DownloadState, ResolutionOption } from '../types';

const DownloaderForm: React.FC = () => {
  const [url, setUrl] = useState('');
  const [state, setState] = useState<DownloadState>('idle');
  const [error, setError] = useState('');
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);
  const [options, setOptions] = useState<ResolutionOption[]>([]);
  const [progress, setProgress] = useState(0);
  const [selectedOption, setSelectedOption] = useState<ResolutionOption | null>(null);

  const videoOptions = useMemo(() => options.filter(o => o.available && o.format === 'mp4'), [options]);
  const audioOptions = useMemo(() => options.filter(o => o.available && o.format === 'mp3'), [options]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      // Clipboard access might be blocked by browser security
    }
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError('');
    
    if (!url.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    if (!validateYouTubeUrl(url)) {
      setError('Invalid YouTube URL format');
      return;
    }

    setState('analyzing');
    try {
      const data = await fetchMetadata(url);
      setMetadata(data);
      setOptions(getResolutionOptions(data.isShort));
      setState('ready');
    } catch (err) {
      setError('Failed to fetch video details. Please try again.');
      setState('idle');
    }
  };

  const handleDownload = async (option: ResolutionOption) => {
    setSelectedOption(option);
    setState('processing');
    setProgress(0);
    
    try {
      await simulateDownload((pct) => setProgress(pct));
      setState('completed');
    } catch (err) {
      setError('An error occurred during download.');
      setState('ready');
    }
  };

  const reset = () => {
    setState('idle');
    setUrl('');
    setMetadata(null);
    setError('');
    setProgress(0);
  };

  const renderOptionButton = (opt: ResolutionOption, idx: number) => (
    <button
      key={idx}
      onClick={() => handleDownload(opt)}
      className="flex items-center justify-between p-3 rounded-xl border border-zinc-100 dark:border-zinc-800 hover:border-primary-500 dark:hover:border-primary-600 hover:bg-primary-50/50 dark:hover:bg-primary-900/10 transition-all group"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${opt.format === 'mp4' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30' : 'bg-purple-100 text-purple-600 dark:bg-purple-900/30'}`}>
          {opt.format === 'mp4' ? <ICONS.FileVideo className="w-4 h-4" /> : <ICONS.FileMusic className="w-4 h-4" />}
        </div>
        <div className="text-left">
          <p className="text-sm font-bold dark:text-white">{opt.quality}</p>
          <p className="text-xs text-zinc-500 uppercase">{opt.format}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs font-medium text-zinc-400">{opt.size}</span>
        <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
          <ICONS.Download className="w-4 h-4" />
        </div>
      </div>
    </button>
  );

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Input Section */}
      <div className={`transition-all duration-500 ${state !== 'idle' && state !== 'analyzing' ? 'scale-95 opacity-50 pointer-events-none' : ''}`}>
        <form onSubmit={handleAnalyze} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-orange-400 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
          <div className="relative flex items-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-1.5 rounded-2xl shadow-xl">
            <div className="pl-4 text-zinc-400">
              <ICONS.Link className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste YouTube Video or Shorts URL"
              className="w-full py-4 px-4 bg-transparent outline-none dark:text-white placeholder:text-zinc-400 text-lg"
              disabled={state === 'analyzing'}
            />
            <div className="flex items-center gap-2 pr-2">
              <button
                type="button"
                onClick={handlePaste}
                className="hidden sm:block p-3 text-zinc-500 hover:text-primary-600 transition-colors"
                title="Paste from clipboard"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </button>
              <button
                type="submit"
                disabled={state === 'analyzing'}
                className={`bg-primary-600 hover:bg-primary-700 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-primary-600/20 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-70 ${state === 'analyzing' ? 'cursor-wait' : ''}`}
              >
                {state === 'analyzing' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span className="hidden sm:inline">Analyzing...</span>
                  </>
                ) : (
                  <>
                    <ICONS.Download className="w-5 h-5" />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
        {error && (
          <div className="mt-4 flex items-center gap-2 text-red-500 text-sm font-medium animate-in fade-in slide-in-from-top-1">
            <ICONS.Alert className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>

      {/* Result Section */}
      {(state === 'ready' || state === 'processing' || state === 'completed') && metadata && (
        <div className="mt-12 animate-in fade-in zoom-in-95 duration-500">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Thumbnail */}
              <div className="md:w-2/5 relative">
                <img 
                  src={metadata.thumbnail} 
                  alt={metadata.title} 
                  className="w-full h-full object-cover aspect-video md:aspect-auto"
                />
                <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded font-bold">
                  {metadata.duration}
                </div>
                {metadata.isShort && (
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                    <ICONS.Youtube className="w-3 h-3" />
                    SHORTS
                  </div>
                )}
              </div>
              
              {/* Content */}
              <div className="md:w-3/5 p-6 md:p-8">
                <div className="mb-6">
                  <h2 className="text-xl font-bold dark:text-white line-clamp-2 leading-tight mb-2">
                    {metadata.title}
                  </h2>
                  <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-sm">
                    <span className="font-medium text-primary-600">{metadata.author}</span>
                    <span>•</span>
                    <span>{metadata.viewCount}</span>
                  </div>
                </div>

                {state === 'ready' && (
                  <div className="space-y-6">
                    {/* Video Section */}
                    {videoOptions.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                          <ICONS.FileVideo className="w-3 h-3" />
                          Video Formats (MP4)
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {videoOptions.map((opt, idx) => renderOptionButton(opt, idx))}
                        </div>
                      </div>
                    )}

                    {/* Audio Section */}
                    {audioOptions.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                          <ICONS.FileMusic className="w-3 h-3" />
                          Audio Only (MP3)
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {audioOptions.map((opt, idx) => renderOptionButton(opt, idx))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {(state === 'processing' || state === 'completed') && (
                  <div className="space-y-6 py-4">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-sm font-bold dark:text-white">
                          {state === 'processing' ? (
                            selectedOption?.format === 'mp3' ? 'Extracting Audio...' : 'Processing Download...'
                          ) : 'Download Ready!'}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {selectedOption?.quality} • {selectedOption?.format.toUpperCase()}
                        </p>
                      </div>
                      <span className="text-2xl font-black text-primary-600">
                        {Math.round(progress)}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-3 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary-600 transition-all duration-300 ease-out" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>

                    {state === 'completed' && (
                      <div className="flex gap-3 pt-2">
                        <button 
                          className="flex-grow bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 transition-all active:scale-95"
                        >
                          <ICONS.Check className="w-5 h-5" />
                          Save {selectedOption?.format.toUpperCase()}
                        </button>
                        <button 
                          onClick={reset}
                          className="px-6 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 py-3 rounded-xl font-bold transition-all"
                        >
                          Reset
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <p className="mt-6 text-center text-xs text-zinc-400 italic">
            "Downloads are for personal use only. Ensure you have the rights to content."
          </p>
        </div>
      )}
    </div>
  );
};

export default DownloaderForm;
