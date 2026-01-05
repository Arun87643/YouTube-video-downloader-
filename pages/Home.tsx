
import React from 'react';
import DownloaderForm from '../components/DownloaderForm';
import { ICONS } from '../constants';

const Home: React.FC = () => {
  const features = [
    {
      icon: <ICONS.Youtube className="w-6 h-6" />,
      title: "Videos & Shorts",
      desc: "Download high-quality standard videos or fast vertical Shorts seamlessly."
    },
    {
      icon: <ICONS.Download className="w-6 h-6" />,
      title: "HD Resolutions",
      desc: "Save your favorite content in crystal clear 1080p or optimized 720p HD."
    },
    {
      icon: <ICONS.FileMusic className="w-6 h-6" />,
      title: "Audio Extraction",
      desc: "Easily convert any video to high-bitrate MP3 for offline listening."
    },
    {
      icon: <ICONS.Check className="w-6 h-6" />,
      title: "No Registration",
      desc: "Fast, free, and secure. We never ask for accounts or personal info."
    }
  ];

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs font-bold uppercase tracking-wider mb-6 animate-in fade-in slide-in-from-bottom-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Premium Video Downloader
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 dark:text-white leading-tight">
            The Ultimate Way to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-orange-400">Save YouTube Content</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto mb-12">
            Download your favorite YouTube videos and Shorts in high resolution with just one click. Fast, free, and secure.
          </p>
          
          <DownloaderForm />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-y border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-900/20 text-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold mb-3 dark:text-white">{f.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof/Disclaimer */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 dark:text-white">Why Choose SnapTube?</h2>
          <div className="space-y-6 text-left">
            <div className="flex gap-4 p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50">
              <div className="shrink-0 w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center">
                <ICONS.Check className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold dark:text-white">lightning Fast Processing</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Our servers utilize high-speed connections to ensure your downloads are ready in seconds, even for long 4K videos.</p>
              </div>
            </div>
            <div className="flex gap-4 p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50">
              <div className="shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
                <ICONS.Check className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold dark:text-white">Mobile Optimized</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Whether you're on an iPhone, Android, or Desktop, our responsive interface adapts perfectly to your device.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
