import { findLanguageByCode } from '../data/languages';

const STORAGE_KEY = 'obsidian_studio_language';
const SCRIPT_ID = 'obsidian-google-translate-script';

let scriptInitialized = false;

export function getSavedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) || 'en';
  } catch {
    return 'en';
  }
}

function setGoogTransCookie(langCode) {
  const value = langCode === 'en' ? '' : `/en/${langCode}`;
  const expires = langCode === 'en' ? 'Thu, 01 Jan 1970 00:00:00 GMT' : '';
  const expiryPart = expires ? `; expires=${expires}` : '';

  document.cookie = `googtrans=${value}; path=/${expiryPart}`;
  if (window.location.hostname && window.location.hostname !== 'localhost') {
    document.cookie = `googtrans=${value}; domain=.${window.location.hostname}; path=/${expiryPart}`;
  }
}

function applyDocumentDirection(langCode) {
  const lang = findLanguageByCode(langCode);
  document.documentElement.setAttribute('lang', lang.code);
  document.documentElement.setAttribute('dir', lang.rtl ? 'rtl' : 'ltr');
}

function triggerGoogleCombo(langCode, attempt = 0) {
  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = langCode;
    combo.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  if (attempt < 25) {
    setTimeout(() => triggerGoogleCombo(langCode, attempt + 1), 200);
  }
  return false;
}

export function initGoogleTranslate() {
  if (typeof window === 'undefined' || scriptInitialized) return;
  scriptInitialized = true;

  const saved = getSavedLanguage();
  if (saved && saved !== 'en') {
    setGoogTransCookie(saved);
    applyDocumentDirection(saved);
  }

  window.googleTranslateElementInit = () => {
    if (!window.google?.translate?.TranslateElement) return;

    const mountNode = document.getElementById('google_translate_element');
    if (!mountNode || mountNode.childElementCount > 0) return;

    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        autoDisplay: false,
      },
      'google_translate_element'
    );

    const activeLang = getSavedLanguage();
    if (activeLang && activeLang !== 'en') {
      triggerGoogleCombo(activeLang);
    }
  };

  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }
}

export function changeSiteLanguage(langCode) {
  try {
    localStorage.setItem(STORAGE_KEY, langCode);
  } catch {
    // Ignore storage errors in private mode
  }

  setGoogTransCookie(langCode);
  applyDocumentDirection(langCode);

  if (langCode === 'en') {
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = 'en';
      combo.dispatchEvent(new Event('change', { bubbles: true }));
    }
    // Reload cleanly to restore pristine original English DOM nodes
    window.location.reload();
    return;
  }

  const triggered = triggerGoogleCombo(langCode);
  if (!triggered && !document.getElementById(SCRIPT_ID)) {
    initGoogleTranslate();
  }
}

