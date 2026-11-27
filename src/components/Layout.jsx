import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { initGoogleTranslate } from '../utils/translator';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    initGoogleTranslate();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-ivory">
      <div id="google_translate_element" aria-hidden="true" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-wider focus:text-obsidian"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" key={pathname} className="page-enter flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

