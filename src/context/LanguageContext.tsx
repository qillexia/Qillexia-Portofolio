"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Language, Dictionary } from "@/locales/types";
import { dictionaryID } from "@/locales/id";
import { dictionaryENG } from "@/locales/en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "portfolio_language_pref";
const listeners = new Set<() => void>();
let memoryLang: Language | null = null;

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Language {
  try {
    const savedLang = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (savedLang === "ID" || savedLang === "ENG") {
      return savedLang;
    }
  } catch {
    // Ignore localStorage errors in private mode
  }
  return memoryLang ?? "ID";
}

function getServerSnapshot(): Language {
  return "ID";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "ENG" ? "en" : "id";
    }
  }, [lang]);

  const setLang = (nextLang: Language) => {
    memoryLang = nextLang;
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore
    }
    listeners.forEach((listener) => listener());
  };

  const t = lang === "ENG" ? dictionaryENG : dictionaryID;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
