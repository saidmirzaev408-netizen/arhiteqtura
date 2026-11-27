import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

export default function NotFoundPage() {
  usePageMeta('Page Not Found', 'The requested page could not be found.');

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <span className="font-mono text-xs tracking-[0.35em] text-gold">404 — NOT FOUND</span>
      <h1 className="heading-display mt-5 text-4xl sm:text-6xl">
        This Space Remains <span className="italic text-gold">Unbuilt.</span>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory-muted">
        The page you requested does not exist or has been relocated within the OBSIDIAN archive.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn-gold">
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
        <Link to="/projects" className="btn-outline-gold">
          Explore Projects
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

