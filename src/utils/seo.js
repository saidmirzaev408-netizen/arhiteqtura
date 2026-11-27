import { useEffect } from 'react';

/**
 * Updates document title and meta description for SEO on route changes.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | OBSIDIAN Architecture Studio`
      : 'OBSIDIAN Architecture Studio | Luxury Architecture, Interior & Exterior Design';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}

