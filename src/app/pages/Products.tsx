import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';

export function Products() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'exports' | 'imports'>('all');

  const exportProducts = [
    {
      name: 'Coffee (Arabica & Robusta)',
      description: 'East Africa has exquisite coffee, offering a variety of flavors and distinct taste profiles',
      details: [
        'Kenya (Arabica): Medium-to-full body with dazzling acidity, black currant notes',
        'Uganda (Robusta): Strong and full-bodied, fifth-largest Robusta producer',
        'Tanzania (Arabica & Robusta): Bold flavors and rich aroma',
        'Rwanda (Arabica): Creamy body and rich, fruity notes',
        'Burundi (Arabica): Sweet acidity and berry-like flavors'
      ],
      markets: 'Middle East, Europe & Asia',
      image: 'https://images.unsplash.com/photo-1710752213589-2dea3a0ef23b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwbGFudGF0aW9uJTIwRXRoaW9waWElMjBhcmFiaWNhfGVufDF8fHx8MTc3NDk2NjkxM3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Avocado (Hass & Fuerte)',
      description: 'The Hass avocado from Kenya and Tanzania is a prized variety in the global avocado market',
      details: [
        'Tanzania (Hass & Fuerte): Markets India & China, 15,000 tons projected in 2023',
        'Kenya (Hass & Fuerte): Europe, Middle East, Asia & China',
        'Harvest Season: March through November',
        'Most farmers use Puebla avocado as rootstock'
      ],
      markets: 'Europe, Middle East, Asia, China, India',
      image: 'https://images.unsplash.com/photo-1658591331600-e76962f473ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGF2b2NhZG9zJTIwYWdyaWN1bHR1cmFsJTIwZXhwb3J0fGVufDF8fHx8MTc3NDk2MjkyM3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Honey (West Pokot Region)',
      description: 'Producing honey that is as unique as it is flavorful',
      details: [
        '100% natural quality from remote areas',
        'Free from industrial pollutants',
        'Diverse flora with Acacia spp. predominant',
        'Sustainable source of income for local communities'
      ],
      markets: 'Middle East & Far Asia',
      image: 'https://images.unsplash.com/photo-1645549826194-1956802d83c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob25leSUyMGphciUyMG5hdHVyYWwlMjBvcmdhbmljfGVufDF8fHx8MTc3NDk2MjkyNXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Cashew Nuts',
      description: 'Premium quality and rich flavor from Tanzania',
      details: [
        'Sought after for superior quality',
        'Fetch higher prices in world markets',
        'Compared to other African countries'
      ],
      markets: 'Middle East, Europe, India & China',
      image: 'https://images.unsplash.com/photo-1594900689460-fdad3599342c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXNoZXclMjBudXRzJTIwcHJlbWl1bSUyMHF1YWxpdHl8ZW58MXx8fHwxNzc0OTYyOTI1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Mango Pulp & Passion Pulp',
      description: 'Leading producer and exporter of high-quality pulp packed in aseptic and organic fruit pulp products',
      details: [
        'Mango varieties: Apple mangoes (sweetest) and Kent (Tangy and delicious)',
        'Top-quality Pineapples pulp from rich belts',
        'Packing: 215 kg Bag-in-Drum and 20/10/05 kg Bag-in-Box'
      ],
      markets: 'Europe & Middle East',
      image: 'https://images.unsplash.com/photo-1734163075572-8948e799e42c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwZnJ1aXQlMjBmcmVzaHxlbnwxfHx8fDE3NzQ5NjY5MTB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Pineapples',
      description: 'Two varieties predominately available: Sweet cayenne and MD2',
      details: [
        'MD2: Enhanced version with rich golden yellow skin when ripe',
        'Fresh and premium quality'
      ],
      markets: 'Global Markets',
      image: 'https://images.unsplash.com/photo-1618434025772-961657d649d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHBpbmVhcHBsZXMlMjB0cm9waWNhbCUyMGZydWl0c3xlbnwxfHx8fDE3NzQ5NjY5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Carcass Meat',
      description: 'Premium goat and sheep meat from Kenya, Uganda & Tanzania',
      details: [
        'Lean, flavorful profile',
        'Rich, gamey taste from traditional grazing',
        'Soft texture with special taste',
        'Popular in Middle Eastern countries'
      ],
      markets: 'Middle East',
      image: 'https://images.unsplash.com/photo-1623944156984-130d29e4f9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBleHBvcnQlMjBzaGlwcGluZyUyMGNhcmdvfGVufDF8fHx8MTc3NDk2NjkwOXww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const importProducts = [
    {
      name: 'Apples',
      description: 'Best Apples in the market from South Africa and Turkey',
      details: [
        'Varieties: Golden Delicious, Royal Gala, Braeburn, Granny Smith',
        'Export varieties: Cripp\'s Pink, Pink Lady®, Fuji, Topred',
        'Sourced from trusted suppliers'
      ],
      markets: 'Kenya, Uganda, Tanzania, Rwanda',
      image: 'https://images.unsplash.com/photo-1623815242959-fb20354f9b8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGFwcGxlcyUyMHJlZCUyMGZydWl0fGVufDF8fHx8MTc3NDk2NjkwOHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Oranges',
      description: 'Quality Oranges from South Africa and Egypt',
      details: [
        'Fresh citrus fruits',
        'Year-round availability through seasonal contracts',
        'Direct from trusted suppliers'
      ],
      markets: 'East African Markets',
      image: 'https://images.unsplash.com/photo-1768909290022-81f4c82d8c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2VzJTIwY2l0cnVzJTIwZnJlc2glMjBmcnVpdHxlbnwxfHx8fDE3NzQ5NjY5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Grapes',
      description: 'Sumptuous grapes from South Africa, Egypt, and Lebanon',
      details: [
        'Premium quality',
        'Multiple varieties available',
        'Cold-chain distribution system'
      ],
      markets: 'Supermarkets, Hotels, Retailers',
      image: 'https://images.unsplash.com/photo-1631623029126-d7fbc704f757?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwZXMlMjBmcmVzaCUyMHZpbmV5YXJkJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzQ5NjY5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Kiwi',
      description: 'Quality Kiwi fruits from New Zealand and Chile',
      details: [
        'Fresh and premium quality',
        'Seasonal availability',
        'Trusted international suppliers'
      ],
      markets: 'East African Markets',
      image: 'https://images.unsplash.com/photo-1669144454866-5a66bcef6393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXdpJTIwZnJ1aXQlMjBmcmVzaCUyMGdyZWVufGVufDF8fHx8MTc3NDk2NjkxMXww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? [...exportProducts.map(p => ({ ...p, type: 'export' })), ...importProducts.map(p => ({ ...p, type: 'import' }))]
    : activeCategory === 'exports'
    ? exportProducts.map(p => ({ ...p, type: 'export' }))
    : importProducts.map(p => ({ ...p, type: 'import' }));

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[50vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1576072115035-5fe30e447e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHByb2R1Y2UlMjBmYXJtZXIlMjBtYXJrZXR8ZW58MXx8fHwxNzc0OTY2OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Products</h1>
          <p className="text-xl md:text-2xl">Premium Agricultural Import & Export Products</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white sticky top-[72px] z-40 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-full transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#e69c34] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Products
            </button>
            <button
              onClick={() => setActiveCategory('exports')}
              className={`px-6 py-3 rounded-full transition-all ${
                activeCategory === 'exports'
                  ? 'bg-[#e69c34] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Exports
            </button>
            <button
              onClick={() => setActiveCategory('imports')}
              className={`px-6 py-3 rounded-full transition-all ${
                activeCategory === 'imports'
                  ? 'bg-[#e69c34] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Imports
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className="relative h-64">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div 
                    className="absolute top-4 right-4 px-4 py-2 rounded-full text-white text-sm font-semibold"
                    style={{ backgroundColor: '#e69c34' }}
                  >
                    {product.type === 'export' ? 'Export' : 'Import'}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-sm" style={{ color: '#e69c34' }}>
                      Key Features:
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {product.details.slice(0, 3).map((detail, idx) => (
                        <li key={idx}>• {detail}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="text-sm text-gray-500">
                      <span className="font-semibold">Markets:</span> {product.markets}
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    className="block text-center bg-[#e69c34] text-white px-6 py-3 rounded-full hover:bg-[#d48b2a] transition-colors"
                  >
                    <FontAwesomeIcon icon={faShoppingCart} className="mr-2" />
                    Place Order
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#e69c34] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Interested in Our Products?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your requirements and get a customized quote
          </p>
          <Link
            to="/contact"
            className="bg-white text-[#e69c34] px-8 py-4 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 inline-block"
          >
            Contact Us Now
          </Link>
        </div>
      </section>
    </div>
  );
}
