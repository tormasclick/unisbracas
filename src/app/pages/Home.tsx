import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLeaf, 
  faHandshake, 
  faShippingFast,
  faAward,
  faGlobe,
  faRecycle,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: faLeaf,
      title: 'Sustainable Practices',
      description: 'Ethical sourcing and environmentally friendly operations'
    },
    {
      icon: faHandshake,
      title: 'Reliable Partnership',
      description: 'Long-term relationships built on trust and quality'
    },
    {
      icon: faShippingFast,
      title: 'Fast Logistics',
      description: 'Efficient cold-chain and global shipping solutions'
    },
    {
      icon: faAward,
      title: 'Premium Quality',
      description: 'GAP, HACCP, and ISO 22000 certified processes'
    }
  ];

  const stats = [
    { number: '4+', label: 'Years of Excellence' },
    { number: '50+', label: 'Global Partners' },
    { number: '15+', label: 'Premium Products' },
    { number: '100%', label: 'Quality Guaranteed' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[90vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1576072115035-5fe30e447e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHByb2R1Y2UlMjBmYXJtZXIlMjBtYXJrZXR8ZW58MXx8fHwxNzc0OTY2OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            {t('heroTitle')}
          </h1>
          <p className="text-xl md:text-2xl mb-4" style={{ color: '#e69c34' }}>
            {t('heroSubtitle')}
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            {t('heroDescription')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-[#e69c34] text-white px-8 py-4 rounded-full hover:bg-[#d48b2a] transition-all transform hover:scale-105 inline-flex items-center justify-center"
            >
              {t('viewProducts')}
              <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
            </Link>
            <Link
              to="/contact"
              className="bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              {t('contactUs')}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#e69c34' }}>
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Welcome to Unis Bracas</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Your trusted source for premium agricultural exports. We specialize in delivering 
                top-quality produce from Kenya & Tanzania /East Africa to global markets.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded in 2020, we have developed a reputation for high-quality products and excellent 
                customer service. Our commitment to excellence, sustainability, and customer satisfaction 
                sets us apart in the agricultural export industry.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center text-[#e69c34] hover:text-[#d48b2a] font-semibold"
              >
                {t('learnMore')}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Link>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1771350386143-20e64673331e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY2l0eSUyMHNreWxpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzc0OTY2OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Unis Bracas"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Import & Export Sections */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Our Business</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Exports */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow">
              <div className="flex items-center mb-6">
                <FontAwesomeIcon 
                  icon={faGlobe} 
                  className="text-4xl mr-4"
                  style={{ color: '#e69c34' }}
                />
                <h3 className="text-3xl font-bold">{t('exports')}</h3>
              </div>
              <p className="text-gray-600 mb-6">
                High-quality agricultural products from Kenya & East Africa to global markets
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1658591331600-e76962f473ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGF2b2NhZG9zJTIwYWdyaWN1bHR1cmFsJTIwZXhwb3J0fGVufDF8fHx8MTc3NDk2MjkyM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Avocados"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <p className="font-semibold">Avocados</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1710752213589-2dea3a0ef23b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwbGFudGF0aW9uJTIwRXRoaW9waWElMjBhcmFiaWNhfGVufDF8fHx8MTc3NDk2NjkxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Coffee"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <p className="font-semibold">Coffee</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1645549826194-1956802d83c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob25leSUyMGphciUyMG5hdHVyYWwlMjBvcmdhbmljfGVufDF8fHx8MTc3NDk2MjkyNXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Honey"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <p className="font-semibold">Honey</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1618434025772-961657d649d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHBpbmVhcHBsZXMlMjB0cm9waWNhbCUyMGZydWl0c3xlbnwxfHx8fDE3NzQ5NjY5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Pineapples"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <p className="font-semibold">Pineapples</p>
                </div>
              </div>
              <Link
                to="/products#exports"
                className="block text-center bg-[#e69c34] text-white px-6 py-3 rounded-full hover:bg-[#d48b2a] transition-colors"
              >
                View Export Products
              </Link>
            </div>

            {/* Imports */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow">
              <div className="flex items-center mb-6">
                <FontAwesomeIcon 
                  icon={faRecycle} 
                  className="text-4xl mr-4"
                  style={{ color: '#e69c34' }}
                />
                <h3 className="text-3xl font-bold">{t('imports')}</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Premium fruits sourced from trusted global suppliers to East African markets
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1623815242959-fb20354f9b8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGFwcGxlcyUyMHJlZCUyMGZydWl0fGVufDF8fHx8MTc3NDk2NjkwOHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Apples"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <p className="font-semibold">Apples</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1768909290022-81f4c82d8c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2VzJTIwY2l0cnVzJTIwZnJlc2glMjBmcnVpdHxlbnwxfHx8fDE3NzQ5NjY5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Oranges"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <p className="font-semibold">Oranges</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1631623029126-d7fbc704f757?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwZXMlMjBmcmVzaCUyMHZpbmV5YXJkJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzQ5NjY5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Grapes"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <p className="font-semibold">Grapes</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1669144454866-5a66bcef6393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXdpJTIwZnJ1aXQlMjBmcmVzaCUyMGdyZWVufGVufDF8fHx8MTc3NDk2NjkxMXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Kiwi"
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                  <p className="font-semibold">Kiwi</p>
                </div>
              </div>
              <Link
                to="/products#imports"
                className="block text-center bg-[#e69c34] text-white px-6 py-3 rounded-full hover:bg-[#d48b2a] transition-colors"
              >
                View Import Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">{t('whyChooseUs')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div 
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
                  style={{ backgroundColor: '#e69c34' }}
                >
                  <FontAwesomeIcon icon={feature.icon} className="text-2xl text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(230, 156, 52, 0.9), rgba(230, 156, 52, 0.9)), url('https://images.unsplash.com/photo-1623944156984-130d29e4f9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBleHBvcnQlMjBzaGlwcGluZyUyMGNhcmdvfGVufDF8fHx8MTc3NDk2NjkwOXww&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Export-Import Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let us be your partner in bringing the finest produce to your market
          </p>
          <Link
            to="/contact"
            className="bg-white text-[#e69c34] px-8 py-4 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 inline-flex items-center"
          >
            {t('getStarted')}
            <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
