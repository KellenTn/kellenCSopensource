import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Bookmark, Download, Menu } from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useTranslation } from "@/hooks/useTranslation";

interface HeaderProps {
  onSearch: (query: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useTranslation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary-600">
                <i className="fas fa-graduation-cap mr-2"></i>
                KellenCS Open Sources
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a 
                href="#courses" 
                className="text-slate-700 hover:text-primary-600 font-medium transition-colors cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {t('nav.courses')}
              </a>
              <a 
                href="#categories" 
                className="text-slate-700 hover:text-primary-600 font-medium transition-colors cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {t('nav.categories')}
              </a>
              <a 
                href="#tools" 
                className="text-slate-700 hover:text-primary-600 font-medium transition-colors cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {t('nav.tools')}
              </a>
              <a 
                href="https://github.com/yourusername/kellencs-opensource" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-700 hover:text-primary-600 font-medium transition-colors"
              >
                {t('nav.github')}
              </a>
            </nav>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8 hidden lg:block">
            <form onSubmit={handleSearch} className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <Input
                type="text"
                placeholder={t('common.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-50 border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </form>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <Button variant="ghost" size="sm" className="p-2 text-slate-600 hover:text-primary-600 lg:hidden">
              <Search className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-2 text-slate-600 hover:text-primary-600"
              onClick={() => {
                alert('Bookmark feature coming soon! For now, bookmark this page in your browser.');
              }}
              title="Bookmark courses"
            >
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button 
              className="bg-primary-600 text-white hover:bg-primary-700"
              onClick={() => {
                // In a real app, this would trigger app download
                alert('Mobile app coming soon! For now, bookmark this website for easy access.');
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              {t('common.download')} App
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
