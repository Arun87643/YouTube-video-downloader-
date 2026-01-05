
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { APP_NAME, ICONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/how-it-works', label: 'How It Works' },
    { path: '/faq', label: 'FAQ' },
    { path: '/disclaimer', label: 'Disclaimer' },
  ];

  return (
    <div className="min-h-screen flex flex-col gradient-bg">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <ICONS.Download className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight dark:text-white">
              {APP_NAME}<span className="text-primary-600">Web</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                  location.pathname === link.path 
                  ? 'text-primary-600' 
                  : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button className="md:hidden p-2 text-zinc-600 dark:text-zinc-400">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-primary-600 rounded flex items-center justify-center text-white">
                  <ICONS.Download className="w-4 h-4" />
                </div>
                <span className="text-lg font-bold tracking-tight dark:text-white">
                  {APP_NAME}
                </span>
              </Link>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                The fastest and most reliable way to save your favorite YouTube content for offline viewing.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 dark:text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="hover:text-primary-600 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 dark:text-white">Social</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li><a href="#" className="hover:text-primary-600 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-500">
              © {new Date().getFullYear()} {APP_NAME}Web. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-zinc-500 dark:text-zinc-500">
              <Link to="/disclaimer" className="hover:underline">Privacy Policy</Link>
              <Link to="/disclaimer" className="hover:underline">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
