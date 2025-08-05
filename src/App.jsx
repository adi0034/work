import React, { useState } from 'react';
import { Phone, MapPin, MessageCircle, Star, Award, Truck, Shield, Package, Calculator, Info } from 'lucide-react';
import Logo from './components/Logo';

function App() {
  const [selectedMicron, setSelectedMicron] = useState('36');

  const products = [
    {
      id: 1,
      image: '/IMG-20250621-WA0067.jpg',
      title: 'Premium Packaging Tapes',
      description: 'High-quality adhesive tapes for secure packaging and shipping needs.'
    },
    {
      id: 2,
      image: '/IMG-20250621-WA0066.jpg',
      title: 'Industrial Grade Tapes',
      description: 'Heavy-duty tapes designed for industrial applications and demanding environments.'
    },
    {
      id: 3,
      image: '/IMG-20250621-WA0064.jpg',
      title: 'Specialty Adhesive Solutions',
      description: 'Custom adhesive solutions tailored to your specific requirements.'
    },
    {
      id: 4,
      image: '/IMG-20250621-WA0065.jpg',
      title: 'Custom Branded Tapes',
      description: 'Personalized tapes with your company name and branding for professional packaging.'
    }
  ];

  const pricingData = {
    '36': {
      micron: '36 MICRON',
      color: 'bg-yellow-500',
      prices: {
        '1"': { qty: 144 },
        '1.5"': { qty: 96 },
        '2"': { qty: 72 },
        '2.5"': { qty: 60 },
        '3"': { qty: 48 }
      }
    },
    '38': {
      micron: '38 MICRON',
      color: 'bg-blue-500',
      prices: {
        '1"': { qty: 144 },
        '1.5"': { qty: 96 },
        '2"': { qty: 72 },
        '2.5"': { qty: 60 },
        '3"': { qty: 48 }
      }
    },
    '40': {
      micron: '40 MICRON',
      color: 'bg-cyan-500',
      prices: {
        '1"': { qty: 144 },
        '1.5"': { qty: 96 },
        '2"': { qty: 72 },
        '2.5"': { qty: 60 },
        '3"': { qty: 48 }
      }
    },
    '42': {
      micron: '42 MICRON',
      color: 'bg-green-500',
      prices: {
        '1"': { qty: 144 },
        '1.5"': { qty: 96 },
        '2"': { qty: 72 },
        '2.5"': { qty: 60 },
        '3"': { qty: 48 }
      }
    },
    '44': {
      micron: '44 MICRON',
      color: 'bg-indigo-500',
      prices: {
        '1"': { qty: 144 },
        '1.5"': { qty: 96 },
        '2"': { qty: 72 },
        '2.5"': { qty: 60 },
        '3"': { qty: 48 }
      }
    }
  };

  const features = [
    {
      icon: <Award className="w-8 h-8 text-blue-600" />,
      title: 'Premium Quality',
      description: 'Superior adhesive strength and durability'
    },
    {
      icon: <Truck className="w-8 h-8 text-green-600" />,
      title: 'Fast Delivery',
      description: 'Quick turnaround times for all orders'
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-600" />,
      title: 'Reliable Service',
      description: 'Trusted by businesses across the region'
    }
  ];

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919306617201', '_blank');
  };

  const handleCallClick = (number) => {
    window.open(`tel:${number}`, '_self');
  };

  const handlePriceInquiry = (micron, size) => {
    const message = `Hi! I'm interested in ${micron} MICRON tape, size ${size}. Could you please provide pricing details and more information?`;
    window.open(`https://wa.me/919306617201?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Logo />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Abeer Enterprises</h1>
                <p className="text-sm text-gray-600">Manufacture & Supplier of all kinds of Tapes</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleWhatsAppClick}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="hidden sm:inline">WhatsApp</span>
              </button>
              
              <button
                onClick={() => handleCallClick('9306617201')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Phone className="w-5 h-5" />
                <span className="hidden sm:inline">Call Now</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Tape Solutions</span>
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            We manufacture customized tapes according to your company name and requirements. 
            Quality, reliability, and customer satisfaction are our top priorities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleWhatsAppClick}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-xl flex items-center space-x-3 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="font-semibold">Get Quote on WhatsApp</span>
            </button>
            
            <button
              onClick={() => handleCallClick('7988729573')}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl flex items-center space-x-3 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Phone className="w-6 h-6" />
              <span className="font-semibold">Call for Orders</span>
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Abeer Enterprises?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Pricing</h3>
            <p className="text-xl text-gray-600 mb-8">Competitive rates for all tape specifications</p>
            
            {/* Micron Selector */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {Object.keys(pricingData).map((micron) => (
                <button
                  key={micron}
                  onClick={() => setSelectedMicron(micron)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    selectedMicron === micron
                      ? `${pricingData[micron].color} text-white shadow-lg`
                      : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                  }`}
                >
                  {pricingData[micron].micron}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {Object.entries(pricingData[selectedMicron].prices).map(([size, data]) => (
              <div key={size} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className={`${pricingData[selectedMicron].color} text-white p-4 text-center`}>
                  <Package className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="text-xl font-bold">{size}</h4>
                  <p className="text-sm opacity-90">Size</p>
                </div>
                
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Qty in Box:</span>
                      <span className="font-semibold">{data.qty}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">65 MTR:</span>
                      <button
                        onClick={() => handlePriceInquiry(pricingData[selectedMicron].micron, `${size} - 65 MTR`)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-semibold transition-colors"
                      >
                        Get Quote
                      </button>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">90 MTR:</span>
                      <button
                        onClick={() => handlePriceInquiry(pricingData[selectedMicron].micron, `${size} - 90 MTR`)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-semibold transition-colors"
                      >
                        Get Quote
                      </button>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">100 MTR:</span>
                      <button
                        onClick={() => handlePriceInquiry(pricingData[selectedMicron].micron, `${size} - 100 MTR`)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-semibold transition-colors"
                      >
                        Get Quote
                      </button>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-600">150 MTR:</span>
                      <button
                        onClick={() => handlePriceInquiry(pricingData[selectedMicron].micron, `${size} - 150 MTR`)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-semibold transition-colors"
                      >
                        Get Quote
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Terms & Conditions */}
          <div className="mt-12 bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-start space-x-3">
              <Info className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Terms & Conditions</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Rates are ex-works</li>
                  <li>• Tape size 2.5" will be 5% extra cost</li>
                  <li>• Take extra as applicable GST 18% & HSN CODE: 3919</li>
                  <li>• Minimum order QTY will be 10 Boxes</li>
                  <li>• Delivery will be 50% on order 50% upon delivery</li>
                  <li>• Printing/colour charges will be extra: single 20% double 25% triple 35%</li>
                  <li>• Brown, milky & transparent are same rate</li>
                  <li>• Cylinder/Die charges will be extra for single cr 4000/3000</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Tape Highlight */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Customized Tapes According to Your Company Name
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Stand out with personalized packaging tapes featuring your company branding. 
            Perfect for professional packaging and brand recognition.
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Order Custom Tapes Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Product Range</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">{product.title}</h4>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <button
                    onClick={handleWhatsAppClick}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Inquire on WhatsApp
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Get in Touch</h3>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Our Location</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Shiv Colony Gali No. 07<br />
                    Devru Road, Near Nasha Mukti Kendra<br />
                    Sonipat 131001, Haryana
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Contact Numbers</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleCallClick('8168302121')}
                      className="block text-blue-600 hover:text-blue-800 font-medium transition-colors"
                    >
                      +91 81683 02121
                    </button>
                    <button
                      onClick={() => handleCallClick('9306617201')}
                      className="block text-blue-600 hover:text-blue-800 font-medium transition-colors"
                    >
                      +91 93066 17201
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Ready to Order?</h4>
              <p className="text-gray-700 mb-6">
                Contact us today for premium quality tapes and customized solutions for your business needs.
              </p>
              <div className="space-y-4">
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-lg flex items-center justify-center space-x-3 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span className="font-semibold">Chat on WhatsApp</span>
                </button>
                
                <button
                  onClick={() => handleCallClick('9306617201')}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-lg flex items-center justify-center space-x-3 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <Phone className="w-6 h-6" />
                  <span className="font-semibold">Call Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Logo isFooter={true} />
            <div>
              <h5 className="text-2xl font-bold">Abeer Enterprises</h5>
              <p className="text-gray-400">Manufacture & Supplier of all kinds of Tapes</p>
            </div>
          </div>
          <p className="text-gray-400 mb-4">
            Your trusted partner for high-quality adhesive tapes and customized packaging solutions.
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 Abeer Enterprises. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 z-50"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </button>
    </div>
  );
}

export default App;