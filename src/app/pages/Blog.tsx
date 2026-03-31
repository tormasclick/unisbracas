import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faUser, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Blog() {
  const blogPosts = [
    {
      title: 'The Rise of Kenyan Avocados in Global Markets',
      excerpt: 'Discover how Kenyan Hass avocados have become a prized commodity in international trade, with exports reaching record highs.',
      date: 'March 15, 2026',
      author: 'Unis Bracas Team',
      category: 'Market Insights',
      image: 'https://images.unsplash.com/photo-1658591331600-e76962f473ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGF2b2NhZG9zJTIwYWdyaWN1bHR1cmFsJTIwZXhwb3J0fGVufDF8fHx8MTc3NDk2MjkyM3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'East African Coffee: A Journey Through Flavor Profiles',
      excerpt: 'From the bold Tanzanian Arabica to Uganda\'s robust Robusta, explore the diverse world of East African coffee.',
      date: 'March 10, 2026',
      author: 'Unis Bracas Team',
      category: 'Product Spotlight',
      image: 'https://images.unsplash.com/photo-1710752213589-2dea3a0ef23b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwbGFudGF0aW9uJTIwRXRoaW9waWElMjBhcmFiaWNhfGVufDF8fHx8MTc3NDk2NjkxM3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Sustainable Farming: Our Commitment to the Environment',
      excerpt: 'Learn about our sustainability practices, from water conservation to eco-friendly packaging initiatives.',
      date: 'March 5, 2026',
      author: 'Unis Bracas Team',
      category: 'Sustainability',
      image: 'https://images.unsplash.com/photo-1576072115035-5fe30e447e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHByb2R1Y2UlMjBmYXJtZXIlMjBtYXJrZXR8ZW58MXx8fHwxNzc0OTY2OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'The Sweet Story of West Pokot Honey',
      excerpt: 'Discover the unique production process and nutritional benefits of our 100% natural honey from West Pokot.',
      date: 'February 28, 2026',
      author: 'Unis Bracas Team',
      category: 'Product Spotlight',
      image: 'https://images.unsplash.com/photo-1645549826194-1956802d83c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob25leSUyMGphciUyMG5hdHVyYWwlMjBvcmdhbmljfGVufDF8fHx8MTc3NDk2MjkyNXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Import Excellence: Bringing Global Fruits to East Africa',
      excerpt: 'How we source premium apples, oranges, and grapes from around the world to serve local markets.',
      date: 'February 20, 2026',
      author: 'Unis Bracas Team',
      category: 'Business Updates',
      image: 'https://images.unsplash.com/photo-1623815242959-fb20354f9b8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGFwcGxlcyUyMHJlZCUyMGZydWl0fGVufDF8fHx8MTc3NDk2NjkwOHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Quality Assurance: Our ISO 22000 Certification Journey',
      excerpt: 'Behind the scenes of our quality control processes and international certifications.',
      date: 'February 15, 2026',
      author: 'Unis Bracas Team',
      category: 'Company News',
      image: 'https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBsb2dpc3RpY3MlMjBkaXN0cmlidXRpb258ZW58MXx8fHwxNzc0OTQyMzE0fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[50vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1771350386143-20e64673331e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwY2l0eSUyMHNreWxpbmUlMjBtb2Rlcm58ZW58MXx8fHwxNzc0OTY2OTE0fDA&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Blog</h1>
          <p className="text-xl md:text-2xl">Insights, stories, and updates from Unis Bracas</p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article 
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div 
                    className="absolute top-4 left-4 px-4 py-2 rounded-full text-white text-sm font-semibold"
                    style={{ backgroundColor: '#e69c34' }}
                  >
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-3 hover:text-[#e69c34] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                    <span className="flex items-center">
                      <FontAwesomeIcon icon={faCalendar} className="mr-2" />
                      {post.date}
                    </span>
                    <span className="flex items-center">
                      <FontAwesomeIcon icon={faUser} className="mr-2" />
                      {post.author}
                    </span>
                  </div>
                  <a 
                    href="#"
                    className="inline-flex items-center text-[#e69c34] hover:text-[#d48b2a] font-semibold"
                  >
                    Read More
                    <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 space-x-2">
            <button className="px-4 py-2 bg-[#e69c34] text-white rounded-lg hover:bg-[#d48b2a] transition-colors">
              1
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              2
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
              3
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-[#e69c34] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Subscribe to Our Newsletter</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Stay updated with the latest news, product launches, and industry insights
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-[#e69c34] px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
