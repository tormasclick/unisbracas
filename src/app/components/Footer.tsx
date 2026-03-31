import { Link } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPhone, 
  faEnvelope, 
  faMapMarkerAlt
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebook,
  faTwitter,
  faLinkedin,
  faInstagram
} from '@fortawesome/free-brands-svg-icons';
import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#e69c34' }}>
              Unis Bracas
            </h3>
            <p className="text-gray-400 mb-4">
              Premium agricultural import & export since 2020. Sustainability, Reliability, Excellence in Global Trade.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                  {t('products')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                  {t('gallery')}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                  {t('blog')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FontAwesomeIcon icon={faPhone} className="mt-1 mr-3 text-[#e69c34]" />
                <span className="text-gray-400">+254 722 936335</span>
              </li>
              <li className="flex items-start">
                <FontAwesomeIcon icon={faEnvelope} className="mt-1 mr-3 text-[#e69c34]" />
                <span className="text-gray-400">info@unisbracas.com</span>
              </li>
              <li className="flex items-start">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="mt-1 mr-3 text-[#e69c34]" />
                <span className="text-gray-400">Mogotio 16, Road, Westland, Nairobi</span>
              </li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Follow Us</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                <FontAwesomeIcon icon={faFacebook} className="text-2xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                <FontAwesomeIcon icon={faTwitter} className="text-2xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                <FontAwesomeIcon icon={faLinkedin} className="text-2xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#e69c34] transition-colors">
                <FontAwesomeIcon icon={faInstagram} className="text-2xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Unis Bracas (UB Holdings). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}