import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

export function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: 'General',
      questions: [
        {
          question: 'What products does Unis Bracas export?',
          answer: 'We export premium agricultural products including avocados (Hass & Fuerte), coffee (Arabica & Robusta), honey, cashew nuts, mango pulp, passion pulp, pineapples, fresh herbs, and premium quality meat cuts from Kenya, Tanzania, Uganda, Rwanda, and Burundi.'
        },
        {
          question: 'What products does Unis Bracas import?',
          answer: 'We import high-quality fruits including apples from South Africa and Turkey, oranges from South Africa and Egypt, grapes from South Africa, Egypt, and Lebanon, and kiwi from New Zealand and Chile.'
        },
        {
          question: 'Which markets do you serve?',
          answer: 'We export to Europe, Middle East, Asia, China, India, and North America. Our import products serve the East African market, including Kenya, Uganda, Tanzania, and Rwanda.'
        }
      ]
    },
    {
      category: 'Ordering & Shipping',
      questions: [
        {
          question: 'How do I place an order?',
          answer: 'You can place an order by contacting our dedicated account managers through our website contact form, email (info@unisbracas.com), or phone (+254 722 936335). We also have an online ordering platform for registered customers.'
        },
        {
          question: 'What are the shipping options?',
          answer: 'We offer air freight (2-4 days transit) and sea freight (14-30 days transit). All shipments use temperature-controlled solutions to maintain product freshness. Delivery timeframes are: Fresh Produce (3-35 days) and Processed Products (5-40 days).'
        },
        {
          question: 'Can I order samples before placing a bulk order?',
          answer: 'Yes, sample orders are available. Contact our team to discuss your sample requirements and we\'ll arrange a suitable sample package for you.'
        },
        {
          question: 'What are your payment terms?',
          answer: 'We accept Letter of Credit (L/C) and Telegraphic Transfer (T/T). Flexible payment terms are available for established customers.'
        }
      ]
    },
    {
      category: 'Quality & Certifications',
      questions: [
        {
          question: 'What quality certifications do you have?',
          answer: 'Our processes are certified with GAP (Good Agricultural Practices), HACCP (Hazard Analysis Critical Control Point), and ISO 22000. We maintain state-of-the-art processing facilities and conduct regular field inspections and product testing.'
        },
        {
          question: 'How do you ensure product quality?',
          answer: 'We maintain strict quality control standards including regular field inspections, product testing, state-of-the-art processing facilities, and full traceability from farm to shipment. All products meet international quality standards.'
        },
        {
          question: 'Do you offer organic products?',
          answer: 'Yes, we offer organic mango pulp and passion pulp products, as well as organic honey. We support sustainable farming practices and are working towards additional sustainability certifications including Fairtrade, Organic, and Rainforest Alliance.'
        }
      ]
    },
    {
      category: 'Sustainability',
      questions: [
        {
          question: 'What sustainability practices do you follow?',
          answer: 'We implement water conservation techniques, Integrated Pest Management, eco-friendly packaging initiatives, carbon footprint reduction efforts, fair trade practices, and community support programs. We\'re committed to sustainable farming and ethical sourcing.'
        },
        {
          question: 'Do you have a buy-back policy?',
          answer: 'Yes, we offer a buy-back guarantee for unsold fresh products, demonstrating our commitment to quality and customer satisfaction.'
        }
      ]
    },
    {
      category: 'Business Partnership',
      questions: [
        {
          question: 'Do you work with retailers and supermarkets?',
          answer: 'Yes, we work with retail supermarkets, grocery chains, wholesale distributors, and food service businesses including restaurants, hotels, and catering companies.'
        },
        {
          question: 'Can I become a distributor for your products?',
          answer: 'We welcome partnerships with distributors. Please contact us with details about your business, market reach, and distribution capabilities, and our team will discuss potential partnership opportunities.'
        },
        {
          question: 'Do you offer flexible order sizes?',
          answer: 'Yes, we offer flexible order sizes to accommodate both small and large-scale buyers. Contact our account managers to discuss your specific requirements.'
        }
      ]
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl md:text-2xl">Find answers to common questions about our products and services</p>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {faqs.map((category, catIndex) => (
              <div key={catIndex} className="mb-12">
                <h2 className="text-3xl font-bold mb-6" style={{ color: '#e69c34' }}>
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((faq, qIndex) => {
                    const globalIndex = catIndex * 100 + qIndex;
                    const isOpen = openIndex === globalIndex;
                    
                    return (
                      <div 
                        key={qIndex}
                        className="bg-white rounded-lg shadow-md overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                          className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-semibold text-lg pr-4">
                            {faq.question}
                          </span>
                          <FontAwesomeIcon 
                            icon={isOpen ? faChevronUp : faChevronDown} 
                            className="text-[#e69c34] flex-shrink-0"
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-[#e69c34] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Our team is here to help. Contact us for personalized assistance.
          </p>
          <a
            href="/contact"
            className="bg-white text-[#e69c34] px-8 py-4 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 inline-block font-semibold"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
