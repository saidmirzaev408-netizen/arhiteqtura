import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Search, X } from 'lucide-react';
import {
  findLanguageByCode,
  POPULAR_LANGUAGE_CODES,
  WORLD_LANGUAGES,
} from '../data/languages';
import { changeSiteLanguage, getSavedLanguage } from '../utils/translator';

export default function LanguageSwitcher({ fullWidth = false }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [currentCode, setCurrentCode] = useState(() => getSavedLanguage());

  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const activeLanguage = useMemo(() => findLanguageByCode(currentCode), [currentCode]);

  const popularLanguages = useMemo(
    () =>
      POPULAR_LANGUAGE_CODES.map((code) => WORLD_LANGUAGES.find((l) => l.code === code)).filter(
        Boolean
      ),
    []
  );

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WORLD_LANGUAGES;
    return WORLD_LANGUAGES.filter(
      (lang) =>
        lang.name.toLowerCase().includes(q) ||
        lang.native.toLowerCase().includes(q) ||
        lang.region.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => searchInputRef.current?.focus(), 60);

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code) => {
    setCurrentCode(code);
    setOpen(false);
    setQuery('');
    changeSiteLanguage(code);
  };

  return (
    <div
      ref={containerRef}
      translate="no"
      className={`notranslate relative ${fullWidth ? 'w-full' : ''}`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select website language"
        className={`inline-flex items-center justify-between gap-2.5 border border-obsidian-border bg-obsidian-light/80 px-3.5 py-2.5 text-xs font-medium uppercase tracking-wideplus text-ivory-soft transition-all duration-300 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          fullWidth ? 'w-full py-3.5' : ''
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Globe className="h-3.5 w-3.5 text-gold" />
          <span>{fullWidth ? `${activeLanguage.native} (${activeLanguage.name})` : activeLanguage.code.split('-')[0].toUpperCase()}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-gold/80 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose language"
          className={`z-[80] mt-2 overflow-hidden border border-gold/40 bg-obsidian shadow-2xl shadow-black/80 backdrop-blur-xl ${
            fullWidth
              ? 'w-full'
              : 'absolute right-0 w-[330px] sm:w-[360px]'
          }`}
        >
          {/* Header & Search */}
          <div className="border-b border-obsidian-border bg-obsidian-light p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[10px] font-medium uppercase tracking-editorial text-gold">
                Global Translator · {WORLD_LANGUAGES.length} Languages
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close language selector"
                className="text-ivory-muted transition-colors hover:text-gold"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold/80" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country or language..."
                aria-label="Search language or country"
                className="w-full border border-obsidian-border bg-obsidian py-2 pl-9 pr-8 text-xs text-ivory placeholder:text-ivory-muted/60 focus:border-gold focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ivory-muted hover:text-ivory"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Popular Quick Picks */}
          {!query && (
            <div className="border-b border-obsidian-border bg-obsidian-light/40 px-3.5 py-2.5">
              <p className="mb-2 text-[10px] uppercase tracking-editorial text-ivory-muted">
                Popular
              </p>
              <div className="flex flex-wrap gap-1.5">
                {popularLanguages.map((lang) => {
                  const isSelected = lang.code === currentCode;
                  return (
                    <button
                      key={`pop-${lang.code}`}
                      type="button"
                      onClick={() => handleSelect(lang.code)}
                      className={`border px-2.5 py-1 text-[11px] transition-colors ${
                        isSelected
                          ? 'border-gold bg-gold font-medium text-obsidian'
                          : 'border-obsidian-border bg-obsidian text-ivory-soft hover:border-gold/60 hover:text-gold'
                      }`}
                    >
                      {lang.native}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Full Language List */}
          <ul
            role="listbox"
            aria-label="All world languages"
            className="max-h-72 overflow-y-auto divide-y divide-obsidian-border/50"
          >
            {filteredLanguages.length === 0 ? (
              <li className="px-4 py-6 text-center text-xs text-ivory-muted">
                No matching language found for “{query}”.
              </li>
            ) : (
              filteredLanguages.map((lang) => {
                const isSelected = lang.code === currentCode;
                return (
                  <li key={lang.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelect(lang.code)}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-gold/15 text-gold'
                          : 'text-ivory-soft hover:bg-obsidian-light hover:text-gold'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <p className="truncate text-xs font-medium">
                          {lang.native}{' '}
                          <span className="font-normal text-ivory-muted">· {lang.name}</span>
                        </p>
                        <p className="truncate text-[10px] text-ivory-muted/75">{lang.region}</p>
                      </div>
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-gold" />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

