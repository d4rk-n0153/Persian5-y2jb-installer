// SPDX-License-Identifier: GPL-3.0-or-later

// Language selector. All user-visible text lives in ui/src/lib/locales/<lang>.js;
// this module only picks which locale the app renders. The choice is stored in
// localStorage and read again in main.js (before mounting) so the document
// direction (rtl for fa) is set before the first paint. Switching language
// reloads the page: every component imports `strings` once at module load.
// Relative imports (not the $lib alias) so the Node test harness can load
// this module without Vite's alias resolution.
import { en } from './locales/en.js';
import { fa } from './locales/fa.js';

export const LANGUAGES = [
  { value: 'fa', label: 'فارسی' },
  { value: 'en', label: 'English' },
];

export const LANGUAGE_STORAGE_KEY = 'y2jb-language';

export function detectLanguage() {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'fa' || stored === 'en') return stored;
    if (typeof navigator !== 'undefined' && /^fa\b/i.test(navigator.language ?? '')) return 'fa';
  } catch {
    // Storage or navigator unavailable (tests, SSR): fall through.
  }
  return 'fa';
}

export const language = detectLanguage();

export const strings = language === 'en' ? en : fa;

export function setLanguage(next) {
  const value = next === 'en' ? 'en' : 'fa';
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, value);
  } catch {
    // Ignore storage failures; the reload still applies the default.
  }
  window.location.reload();
}
