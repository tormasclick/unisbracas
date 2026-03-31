import { Link } from 'react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faGlobe } from '@fortawesome/free-solid-svg-icons';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsLangOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-2xl font-bold" style={{ color: '#e69c34' }}>
              Unis Bracas
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-[#e69c34] transition-colors">
              {t('home')}
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-[#e69c34] transition-colors">
              {t('about')}
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-[#e69c34] transition-colors">
              {t('products')}
            </Link>
            <Link to="/gallery" className="text-gray-700 hover:text-[#e69c34] transition-colors">
              {t('gallery')}
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-[#e69c34] transition-colors">
              {t('blog')}
            </Link>
            <Link to="/faqs" className="text-gray-700 hover:text-[#e69c34] transition-colors">
              {t('faqs')}
            </Link>
            <Link 
              to="/contact" 
              className="bg-[#e69c34] text-white px-6 py-2 rounded-full hover:bg-[#d48b2a] transition-colors"
            >
              {t('contact')}
            </Link>
            
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="text-gray-700 hover:text-[#e69c34] transition-colors"
              >
                <FontAwesomeIcon icon={faGlobe} className="text-xl" />
              </button>
              {isLangOpen && (
                <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg py-2 w-32">
                  <button
                    onClick={() => changeLanguage('en')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    English
                  </button>
                  <button
                    onClick={() => changeLanguage('zh')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    中文
                  </button>
                  <button
                    onClick={() => changeLanguage('ar')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    العربية
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="text-gray-700"
            >
              <FontAwesomeIcon icon={faGlobe} className="text-xl" />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} className="text-2xl" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link 
              to="/" 
              className="block py-2 text-gray-700 hover:text-[#e69c34]"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('home')}
            </Link>
            <Link 
              to="/about" 
              className="block py-2 text-gray-700 hover:text-[#e69c34]"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('about')}
            </Link>
            <Link 
              to="/products" 
              className="block py-2 text-gray-700 hover:text-[#e69c34]"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('products')}
            </Link>
            <Link 
              to="/gallery" 
              className="block py-2 text-gray-700 hover:text-[#e69c34]"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('gallery')}
            </Link>
            <Link 
              to="/blog" 
              className="block py-2 text-gray-700 hover:text-[#e69c34]"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('blog')}
            </Link>
            <Link 
              to="/faqs" 
              className="block py-2 text-gray-700 hover:text-[#e69c34]"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('faqs')}
            </Link>
            <Link 
              to="/contact" 
              className="block py-2 text-[#e69c34] font-semibold"
              onClick={() => setIsMenuOpen(false)}
            >
              {t('contact')}
            </Link>
          </nav>
        )}

        {/* Mobile Language Menu */}
        {isLangOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <button
              onClick={() => changeLanguage('en')}
              className="block w-full text-left py-2 hover:text-[#e69c34]"
            >
              English
            </button>
            <button
              onClick={() => changeLanguage('zh')}
              className="block w-full text-left py-2 hover:text-[#e69c34]"
            >
              中文
            </button>
            <button
              onClick={() => changeLanguage('ar')}
              className="block w-full text-left py-2 hover:text-[#e69c34]"
            >
              العربية
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
