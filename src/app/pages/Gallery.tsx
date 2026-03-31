import Masonry from 'react-responsive-masonry';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Gallery() {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1658591331600-e76962f473ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGF2b2NhZG9zJTIwYWdyaWN1bHR1cmFsJTIwZXhwb3J0fGVufDF8fHx8MTc3NDk2MjkyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Fresh Avocados',
      category: 'Exports'
    },
    {
      url: 'https://images.unsplash.com/photo-1710752213589-2dea3a0ef23b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwbGFudGF0aW9uJTIwRXRoaW9waWElMjBhcmFiaWNhfGVufDF8fHx8MTc3NDk2NjkxM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Coffee Plantation',
      category: 'Exports'
    },
    {
      url: 'https://images.unsplash.com/photo-1618434025772-961657d649d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHBpbmVhcHBsZXMlMjB0cm9waWNhbCUyMGZydWl0c3xlbnwxfHx8fDE3NzQ5NjY5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Fresh Pineapples',
      category: 'Exports'
    },
    {
      url: 'https://images.unsplash.com/photo-1645549826194-1956802d83c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob25leSUyMGphciUyMG5hdHVyYWwlMjBvcmdhbmljfGVufDF8fHx8MTc3NDk2MjkyNXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Natural Honey',
      category: 'Exports'
    },
    {
      url: 'https://images.unsplash.com/photo-1594900689460-fdad3599342c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXNoZXclMjBudXRzJTIwcHJlbWl1bSUyMHF1YWxpdHl8ZW58MXx8fHwxNzc0OTYyOTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Cashew Nuts',
      category: 'Exports'
    },
    {
      url: 'https://images.unsplash.com/photo-1623815242959-fb20354f9b8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGFwcGxlcyUyMHJlZCUyMGZydWl0fGVufDF8fHx8MTc3NDk2NjkwOHww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Fresh Apples',
      category: 'Imports'
    },
    {
      url: 'https://images.unsplash.com/photo-1768909290022-81f4c82d8c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2VzJTIwY2l0cnVzJTIwZnJlc2glMjBmcnVpdHxlbnwxfHx8fDE3NzQ5NjY5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Fresh Oranges',
      category: 'Imports'
    },
    {
      url: 'https://images.unsplash.com/photo-1631623029126-d7fbc704f757?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwZXMlMjBmcmVzaCUyMHZpbmV5YXJkJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzQ5NjY5MDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Premium Grapes',
      category: 'Imports'
    },
    {
      url: 'https://images.unsplash.com/photo-1623944156984-130d29e4f9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBleHBvcnQlMjBzaGlwcGluZyUyMGNhcmdvfGVufDF8fHx8MTc3NDk2NjkwOXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Logistics & Shipping',
      category: 'Operations'
    },
    {
      url: 'https://images.unsplash.com/photo-1771350386143-20e64673331e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY2l0eSUyMHNreWxpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzc0OTY2OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Our Headquarters',
      category: 'Company'
    },
    {
      url: 'https://images.unsplash.com/photo-1734163075572-8948e799e42c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMHRyb3BpY2FsJTIwZnJ1aXQlMjBmcmVzaHxlbnwxfHx8fDE3NzQ5NjY5MTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Tropical Mangoes',
      category: 'Exports'
    },
    {
      url: 'https://images.unsplash.com/photo-1669144454866-5a66bcef6393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXdpJTIwZnJ1aXQlMjBmcmVzaCUyMGdyZWVufGVufDF8fHx8MTc3NDk2NjkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Kiwi Fruits',
      category: 'Imports'
    },
    {
      url: 'https://images.unsplash.com/photo-1576072115035-5fe30e447e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHByb2R1Y2UlMjBmYXJtZXIlMjBtYXJrZXR8ZW58MXx8fHwxNzc0OTY2OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Fresh Produce Market',
      category: 'Operations'
    },
    {
      url: 'https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBsb2dpc3RpY3MlMjBkaXN0cmlidXRpb258ZW58MXx8fHwxNzc0OTQyMzE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Warehouse & Distribution',
      category: 'Operations'
    }
  ];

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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Gallery</h1>
          <p className="text-xl md:text-2xl">Experience the finest produce we offer</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <Masonry columnsCount={3} gutter="20px">
            {images.map((image, index) => (
              <div 
                key={index}
                className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
              >
                <ImageWithFallback
                  src={image.url}
                  alt={image.title}
                  className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="text-white">
                    <h3 className="text-xl font-bold">{image.title}</h3>
                    <p className="text-sm" style={{ color: '#e69c34' }}>{image.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </Masonry>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#e69c34] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work With Us?</h2>
          <p className="text-xl mb-8">
            Contact us today to discuss your requirements
          </p>
          <a
            href="/contact"
            className="bg-white text-[#e69c34] px-8 py-4 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 inline-block"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
}
