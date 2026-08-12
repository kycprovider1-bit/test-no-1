import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Check, ChevronDown, Sparkles, RefreshCw } from 'lucide-react';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          elementId: string
        ) => void;
      };
    };
  }
}

export function GoogleTranslate() {
  const [currentLang, setCurrentLang] = useState<string>('es');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Read existing googtrans cookie if set
    const match = document.cookie.match(/googtrans=\/en\/([a-z-]+)/i);
    if (match && match[1]) {
      setCurrentLang(match[1].toLowerCase());
    } else {
      // Set main language to Spanish ('es') by default as requested
      document.cookie = 'googtrans=/en/es; path=/;';
      setCurrentLang('es');
    }

    // Set up global init callback for Google Translate
    window.googleTranslateElementInit = () => {
      if (window.google?.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'es,en,fr,de,it,pt,ja,zh-CN,ar,ru,ko',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    };

    // Load Google Translate script if not already present
    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (langCode: string) => {
    setIsTranslating(true);
    // Set google translate cookies
    document.cookie = `googtrans=/en/${langCode}; path=/;`;
    
    setCurrentLang(langCode);
    setIsOpen(false);

    // Trigger translation smoothly via Google Translate select element if present
    let attempts = 0;
    const tryChangeSelect = () => {
      const selectEl = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
      if (selectEl) {
        selectEl.value = langCode;
        selectEl.dispatchEvent(new Event('change'));
        setTimeout(() => setIsTranslating(false), 400);
      } else if (attempts < 10) {
        attempts++;
        setTimeout(tryChangeSelect, 150);
      } else {
        setIsTranslating(false);
      }
    };

    setTimeout(tryChangeSelect, 100);
  };

  const languages = [
    { code: 'es', name: 'Español', nativeName: 'Spanish (Principal)', flag: '🇪🇸', isDefault: true },
    { code: 'en', name: 'English', nativeName: 'Inglés', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', nativeName: 'Francés', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', nativeName: 'Alemán', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', nativeName: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', nativeName: 'Portugués', flag: '🇵🇹' },
    { code: 'ja', name: '日本語', nativeName: 'Japonés', flag: '🇯🇵' },
    { code: 'zh-CN', name: '中文', nativeName: 'Chino', flag: '🇨🇳' },
    { code: 'ar', name: 'العربية', nativeName: 'Árabe', flag: '🇸🇦' },
  ];

  const selectedLangObj = languages.find(l => l.code === currentLang) || { 
    code: currentLang, 
    name: currentLang.toUpperCase(), 
    nativeName: '', 
    flag: '🌐' 
  };

  return (
    <div ref={dropdownRef} className="relative inline-flex items-center gap-2">
      {/* Hidden Google Translate standard container */}
      <div id="google_translate_element" className="absolute opacity-0 pointer-events-none w-0 h-0 overflow-hidden" />

      {/* Main Trigger Pill */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider transition-all duration-300 border shadow-xs ${
          isOpen 
            ? 'bg-stone-100 text-stone-950 border-white ring-2 ring-red-600/60' 
            : 'bg-stone-900/90 hover:bg-stone-800 text-stone-100 border-stone-800'
        }`}
        title="Cambiar Idioma de la Página"
      >
        <div className="flex items-center gap-1.5">
          {isTranslating ? (
            <RefreshCw size={11} className="animate-spin text-red-500" />
          ) : (
            <Globe size={12} className="text-red-500" />
          )}
          <span className="text-xs">{selectedLangObj.flag}</span>
          <span>{selectedLangObj.code.toUpperCase()}</span>
        </div>

        <ChevronDown 
          size={11} 
          className={`text-stone-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-stone-900' : ''}`} 
        />
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full right-0 mt-2 w-56 bg-stone-950/95 backdrop-blur-xl border border-stone-800 shadow-2xl rounded-lg py-2 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="px-3.5 py-2 border-b border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-stone-400">
                <Sparkles size={11} className="text-red-500" />
                <span>Traductor Inteligente</span>
              </div>
              <span className="text-[8px] font-bold bg-red-600/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded">
                ESPAÑOL (MAIN)
              </span>
            </div>

            {/* Language list */}
            <div className="max-h-60 overflow-y-auto py-1 custom-scrollbar">
              {languages.map((lang) => {
                const isSelected = currentLang === lang.code;
                return (
                  <motion.button
                    key={lang.code}
                    whileHover={{ x: 3 }}
                    onClick={() => changeLanguage(lang.code)}
                    className={`w-full text-left px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider flex items-center justify-between transition-all ${
                      isSelected 
                        ? 'bg-stone-800 text-white font-black border-l-2 border-red-500' 
                        : 'text-stone-300 hover:bg-stone-900 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{lang.flag}</span>
                      <div className="flex flex-col">
                        <span className="text-stone-100">{lang.name}</span>
                        <span className="text-[8px] text-stone-500 font-normal lowercase tracking-normal">
                          {lang.nativeName}
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        <Check size={13} className="text-red-500" />
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Footer Reset */}
            <div className="px-3 py-1.5 bg-stone-900/60 border-t border-stone-800 flex items-center justify-between">
              <span className="text-[8px] text-stone-500 font-bold uppercase tracking-wider">
                Google Translate API
              </span>
              {currentLang !== 'es' && (
                <button
                  onClick={() => changeLanguage('es')}
                  className="text-[8px] font-black uppercase tracking-wider text-red-400 hover:text-red-300 underline"
                >
                  Restablecer a Español
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
