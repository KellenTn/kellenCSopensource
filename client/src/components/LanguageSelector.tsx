import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { Languages, Check } from 'lucide-react';
import { useTranslation, LANGUAGES } from '@/hooks/useTranslation';

export function LanguageSelector() {
  const { currentLanguage, setLanguage, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLangInfo = LANGUAGES.find(lang => lang.code === currentLanguage);

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex items-center gap-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm"
        >
          <Languages className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLangInfo?.nativeName || 'English'}</span>
          <span className="sm:hidden">{currentLangInfo?.code.toUpperCase() || 'EN'}</span>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end" 
        className="w-64 max-h-80 overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
      >
        <DropdownMenuLabel className="text-sm font-semibold">
          {t('translate.select_language')}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        <div className="grid gap-1">
          {LANGUAGES.map((language) => (
            <DropdownMenuItem
              key={language.code}
              onClick={() => {
                setLanguage(language.code);
                setIsOpen(false);
              }}
              className="flex items-center justify-between p-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <div className="flex flex-col">
                <span className="text-sm font-medium">{language.nativeName}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{language.name}</span>
              </div>
              {currentLanguage === language.code && (
                <Check className="h-4 w-4 text-blue-600" />
              )}
            </DropdownMenuItem>
          ))}
        </div>
        
        <DropdownMenuSeparator />
        <div className="p-2 text-xs text-gray-500 dark:text-gray-400">
          Powered by AI Translation
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}