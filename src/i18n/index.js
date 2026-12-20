import ko from './ko.js';
import en from './en.js';

const dictionaries = { ko, en };
const STORAGE_KEY = 'unse_lang';
const listeners = new Set();

function readInitialLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored && Object.hasOwn(dictionaries, stored) ? stored : 'ko';
  } catch {
    return 'ko';
  }
}

let currentLanguage = readInitialLanguage();

export function getLanguage() {
  return currentLanguage;
}

export function t(key, params = {}) {
  const value = key.split('.').reduce((entry, part) => entry?.[part], dictionaries[currentLanguage]);
  return typeof value === 'string' ? value.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`) : key;
}

export function setLanguage(language) {
  if (!Object.hasOwn(dictionaries, language) || language === currentLanguage) return currentLanguage;
  currentLanguage = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Keep the current language for this page even when storage is unavailable.
  }
  for (const listener of listeners) listener(currentLanguage);
  return currentLanguage;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
