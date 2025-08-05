import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface TranslationContextType {
  currentLanguage: string;
  setLanguage: (language: string) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation & General
    'nav.home': 'Home',
    'nav.courses': 'Courses',
    'nav.categories': 'Categories',
    'nav.tools': 'Tools',
    'nav.github': 'GitHub',
    'common.search': 'Search courses, topics, or universities...',
    'common.loading': 'Loading...',
    'common.download': 'Download',
    'common.watch': 'Watch',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.close': 'Close',
    
    // Home Page
    'home.title': 'World-Class Computer Science Education',
    'home.subtitle': 'Free access to 200+ premium CS, AI, and ML courses from top universities worldwide',
    'home.cta': 'Start Learning Now',
    'home.featured': 'Featured Courses',
    'home.categories': 'Browse by Category',
    'home.stats.courses': 'courses',
    'home.stats.universities': 'universities',
    'home.stats.hours': 'hours of content',
    
    // Course Cards
    'course.watch_all': 'Watch All Lectures',
    'course.lectures': 'lectures',
    'course.assignments': 'assignments',
    'course.resources': 'resources',
    'course.duration': 'Duration',
    'course.difficulty': 'Difficulty',
    'course.instructor': 'Instructor',
    'course.university': 'University',
    
    // Course Page
    'course.back_home': 'Back to Home',
    'course.not_found': 'Course Not Found',
    'course.playlist': 'Course Playlist',
    'course.videos': 'videos',
    'course.completed': 'Completed',
    'course.mark_complete': 'Mark Complete',
    'course.next_lecture': 'Next Lecture',
    'course.now_playing': 'Now Playing',
    'course.select_lecture': 'Select a lecture to start learning',
    'course.official_page': 'Official Course Page',
    'course.download_resources': 'Download Course Resources',
    'course.lecture_prefix': 'Lecture',
    
    // Categories
    'Mathematics': 'Mathematics',
    'Programming': 'Programming', 
    'Systems': 'Systems',
    'AI/ML': 'AI/ML',
    'Graphics': 'Graphics',
    'Web Development': 'Web Development',
    'Security': 'Security',
    'category.databases': 'Databases',
    
    // Professional Categories
    'Professional Course Categories': 'Professional Course Categories',
    'Explore world-class computer science courses from top universities, organized by professional domains': 'Explore world-class computer science courses from top universities, organized by professional domains',
    'Foundation mathematical concepts for computer science': 'Foundation mathematical concepts for computer science',
    'Programming languages, algorithms, and software development': 'Programming languages, algorithms, and software development',
    'Computer systems, operating systems, and architecture': 'Computer systems, operating systems, and architecture',
    'Artificial intelligence and machine learning technologies': 'Artificial intelligence and machine learning technologies',
    'Computer graphics, rendering, and visualization': 'Computer graphics, rendering, and visualization',
    'Web technologies and full-stack development': 'Web technologies and full-stack development',
    'Cybersecurity and information security': 'Cybersecurity and information security',
    'Key Areas': 'Key Areas',
    'Featured': 'Featured',
    'Total Hours': 'Total Hours',
    'Featured Courses': 'Featured Courses',
    'Explore All Courses': 'Explore All Courses',
    'courses': 'courses',
    'Complete Learning Pathways': 'Complete Learning Pathways',
    'Follow structured learning paths from beginner to advanced levels in each domain': 'Follow structured learning paths from beginner to advanced levels in each domain',
    '84+ Courses': '84+ Courses',
    'From top universities': 'From top universities',
    'Expert Instructors': 'Expert Instructors',
    'World-renowned professors': 'World-renowned professors',
    'Complete Materials': 'Complete Materials',
    'Videos, assignments, resources': 'Videos, assignments, resources',
    
    // Subcategories
    'Calculus': 'Calculus',
    'Linear Algebra': 'Linear Algebra',
    'Discrete Math': 'Discrete Math',
    'Probability': 'Probability',
    'Algorithms': 'Algorithms',
    'Data Structures': 'Data Structures',
    'Software Engineering': 'Software Engineering',
    'OOP': 'OOP',
    'Operating Systems': 'Operating Systems',
    'Computer Architecture': 'Computer Architecture',
    'Distributed Systems': 'Distributed Systems',
    'Networks': 'Networks',
    'Machine Learning': 'Machine Learning',
    'Deep Learning': 'Deep Learning',
    'Computer Vision': 'Computer Vision',
    'NLP': 'NLP',
    '3D Graphics': '3D Graphics',
    'Rendering': 'Rendering',
    'Animation': 'Animation',
    'Game Development': 'Game Development',
    'Frontend': 'Frontend',
    'Backend': 'Backend',
    'Full Stack': 'Full Stack',
    'Mobile': 'Mobile',
    'Cryptography': 'Cryptography',
    'Network Security': 'Network Security',
    'Web Security': 'Web Security',
    'System Security': 'System Security',
    
    // Translation
    'translate.button': 'Translate',
    'translate.select_language': 'Select Language',
    'translate.auto_detect': 'Auto Detect',
    'translate.translating': 'Translating...',
    'translate.error': 'Translation failed. Please try again.',
    
    // Footer
    'footer.about': 'About KellenCS',
    'footer.description': 'Free, open-source platform providing access to world-class computer science education from top universities.',
    'footer.quick_links': 'Quick Links',
    'footer.categories_link': 'All Categories',
    'footer.featured_link': 'Featured Courses',
    'footer.tools_link': 'Developer Tools',
    'footer.github_link': 'GitHub Repository',
    'footer.resources': 'Resources',
    'footer.documentation': 'Documentation',
    'footer.contributing': 'Contributing',
    'footer.license': 'MIT License',
    'footer.support': 'Support',
    'footer.contact': 'Contact',
    'footer.community': 'Community',
    'footer.discord': 'Discord',
    'footer.twitter': 'Twitter',
    'footer.copyright': '© 2025 KellenCS Open Sources. All rights reserved.',
  },
  
  // Add more languages as needed - this will be automatically translated
  zh: {},
  es: {},
  fr: {},
  de: {},
  ja: {},
  ko: {},
  ru: {},
  ar: {},
  hi: {},
  pt: {},
  it: {},
  nl: {},
  tr: {},
  pl: {},
  sv: {},
  da: {},
  no: {},
  fi: {},
  th: {},
  vi: {},
  id: {},
  ms: {},
  tl: {},
  he: {},
  uk: {},
  cs: {},
  sk: {},
  hu: {},
  ro: {},
  bg: {},
  hr: {},
  sl: {},
  et: {},
  lv: {},
  lt: {},
};

// Language options with native names
export const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu' },
  { code: 'tl', name: 'Filipino', nativeName: 'Filipino' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština' },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български' },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski' },
  { code: 'sl', name: 'Slovenian', nativeName: 'Slovenščina' },
  { code: 'et', name: 'Estonian', nativeName: 'Eesti' },
  { code: 'lv', name: 'Latvian', nativeName: 'Latviešu' },
  { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių' },
];

// Cache for storing translations
const translationCache = new Map<string, Map<string, string>>();

async function translateText(text: string, targetLanguage: string): Promise<string> {
  if (targetLanguage === 'en') return text;
  
  const cacheKey = `${text}_${targetLanguage}`;
  const langCache = translationCache.get(targetLanguage) || new Map();
  
  if (langCache.has(text)) {
    return langCache.get(text)!;
  }
  
  try {
    // Using a public translation API (MyMemory API - free tier)
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLanguage}`
    );
    
    if (!response.ok) throw new Error('Translation failed');
    
    const data = await response.json();
    const translatedText = data.responseData?.translatedText || text;
    
    // Cache the translation
    langCache.set(text, translatedText);
    translationCache.set(targetLanguage, langCache);
    
    return translatedText;
  } catch (error) {
    console.warn('Translation failed:', error);
    return text; // Fallback to original text
  }
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [translatedKeys, setTranslatedKeys] = useState<Record<string, string>>({});
  const [isTranslating, setIsTranslating] = useState(false);

  const setLanguage = async (language: string) => {
    if (language === currentLanguage) return;
    
    setCurrentLanguage(language);
    localStorage.setItem('preferred-language', language);
    
    if (language !== 'en') {
      setIsTranslating(true);
      
      // Translate all English keys to the target language
      const englishTranslations = translations.en;
      const translated: Record<string, string> = {};
      
      const translatePromises = Object.entries(englishTranslations).map(async ([key, value]) => {
        const translatedValue = await translateText(value, language);
        translated[key] = translatedValue;
      });
      
      await Promise.all(translatePromises);
      setTranslatedKeys(translated);
      setIsTranslating(false);
    } else {
      setTranslatedKeys({});
    }
  };

  const t = (key: string): string => {
    if (currentLanguage === 'en') {
      return translations.en[key as keyof typeof translations.en] || key;
    }
    
    return translatedKeys[key] || translations.en[key as keyof typeof translations.en] || key;
  };

  useEffect(() => {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage && savedLanguage !== 'en') {
      setLanguage(savedLanguage);
    }
  }, []);

  return (
    <TranslationContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
      {isTranslating && (
        <div className="fixed top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Translating to {LANGUAGES.find(l => l.code === currentLanguage)?.nativeName}...
          </div>
        </div>
      )}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}