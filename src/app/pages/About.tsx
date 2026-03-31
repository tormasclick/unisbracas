import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBullseye, 
  faEye,
  faCheckCircle,
  faUsers,
  faGlobeAfrica
} from '@fortawesome/free-solid-svg-icons';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[60vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBsb2dpc3RpY3MlMjBkaXN0cmlidXRpb258ZW58MXx8fHwxNzc0OTQyMzE0fDA&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Unis Bracas</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Your trusted source for premium agricultural exports since 2020
          </p>
        </div>
      </section>

      {/* Company Overview */}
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
                Founded in 2020, we have developed a reputation for high-quality products and 
                excellent customer service. With a wide range of products, we serve customers 
                around the world.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our commitment to excellence, sustainability, and customer satisfaction sets us 
                apart in the agricultural export industry.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1576072115035-5fe30e447e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHByb2R1Y2UlMjBmYXJtZXIlMjBtYXJrZXR8ZW58MXx8fHwxNzc0OTY2OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fresh Produce"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-6">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mr-4"
                  style={{ backgroundColor: '#e69c34' }}
                >
                  <FontAwesomeIcon icon={faBullseye} className="text-3xl text-white" />
                </div>
                <h3 className="text-3xl font-bold">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Deliver excellence, sustainability, and reliability in global trade. We are committed 
                to connecting East African farmers with global markets while maintaining the highest 
                standards of quality and ethical practices.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-6">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mr-4"
                  style={{ backgroundColor: '#e69c34' }}
                >
                  <FontAwesomeIcon icon={faEye} className="text-3xl text-white" />
                </div>
                <h3 className="text-3xl font-bold">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Enrich the business community through sustainable, innovative solutions that empower 
                growth and contribute to a brighter future. We aim to become Africa's leading agricultural 
                export brand recognized globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: '#e69c34' }}
              >
                <FontAwesomeIcon icon={faCheckCircle} className="text-4xl text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Excellence</h3>
              <p className="text-gray-600">
                We maintain the highest standards in everything we do, from sourcing to delivery
              </p>
            </div>
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: '#e69c34' }}
              >
                <FontAwesomeIcon icon={faGlobeAfrica} className="text-4xl text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Sustainability</h3>
              <p className="text-gray-600">
                Environmental responsibility and ethical practices guide our operations
              </p>
            </div>
            <div className="text-center">
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: '#e69c34' }}
              >
                <FontAwesomeIcon icon={faUsers} className="text-4xl text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Partnership</h3>
              <p className="text-gray-600">
                Building long-term relationships based on trust, reliability, and mutual growth
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ordering & Shipping */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Ordering & Shipping</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Ordering Process */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#e69c34' }}>
                Ordering Process
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Dedicated account managers</li>
                <li>• Online ordering platform</li>
                <li>• Flexible order sizes</li>
                <li>• Sample orders available</li>
              </ul>
            </div>

            {/* Shipping Options */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#e69c34' }}>
                Shipping Options
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Air freight: 2-4 days</li>
                <li>• Sea freight: 14-30 days</li>
                <li>• Temperature-controlled</li>
                <li>• Full documentation support</li>
              </ul>
            </div>

            {/* Payment Terms */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#e69c34' }}>
                Payment Terms
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Letter of Credit (L/C)</li>
                <li>• Telegraphic Transfer (T/T)</li>
                <li>• Flexible terms for established customers</li>
              </ul>
            </div>

            {/* Quality Assurance */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-4" style={{ color: '#e69c34' }}>
                Quality Assurance
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li>• GAP, HACCP, ISO 22000 certified</li>
                <li>• Regular field inspections</li>
                <li>• Full traceability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Sustainability Practices</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Environmental Care</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Water conservation techniques</li>
                <li>• Eco-friendly packaging initiatives</li>
                <li>• Carbon footprint reduction efforts</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Agricultural Excellence</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Integrated Pest Management</li>
                <li>• Organic farming support</li>
                <li>• Sustainable farming practices</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Community Impact</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• Fair trade practices</li>
                <li>• Community support programs</li>
                <li>• Farmer empowerment initiatives</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
