import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function BlockchainTechnologyPage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="hidden lg:flex items-center space-x-8">
              <Link to="/" className={`text-sm font-semibold uppercase tracking-wide transition-colors whitespace-nowrap ${isScrolled ? 'text-gray-800 hover:text-amber-600' : 'text-white hover:text-amber-400'}`}>
                Home
              </Link>
            </div>

            <div className="flex-shrink-0">
              <Link to="/">
                <img 
                  src="https://tchaingroup.com/wp-content/uploads/2025/12/mau-vang.png" 
                  alt="Logo" 
                  className="h-16 w-auto"
                />
              </Link>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              <Link to="/#contact" className={`text-sm font-semibold uppercase tracking-wide transition-colors whitespace-nowrap ${isScrolled ? 'text-gray-800 hover:text-amber-600' : 'text-white hover:text-amber-400'}`}>
                Contact
              </Link>
            </div>

            <button className="lg:hidden w-8 h-8 flex items-center justify-center">
              <i className={`ri-menu-line text-2xl ${isScrolled ? 'text-gray-800' : 'text-white'}`}></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <img 
          src="https://readdy.ai/api/search-image?query=professional%20business%20handshake%20partnership%20agreement%20signing%20ceremony%20modern%20office%20setting%20two%20executives%20formal%20attire%20contract%20documents%20corporate%20atmosphere%20confident%20expressions&width=1920&height=1080&seq=partnership-hero-301&orientation=landscape" 
          alt="Strategic Partnership" 
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 uppercase">
              Tchain Group Signs Strategic Partnership
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              With UK Software Leader Tech Alchemy
            </p>
            <a href="#content" className="inline-block px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
              Read Full Story
            </a>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section id="content" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <article className="prose prose-lg max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 text-sm mb-2">London, United Kingdom – July 9, 2025 | 9:45 AM GMT</p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Tchain Group has officially entered a <strong>long-term strategic partnership</strong> with <strong>Tech Alchemy</strong>, one of the United Kingdom's most respected software development companies, marking a significant milestone in the company's global GameFi strategy.
            </p>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=two%20ceos%20shaking%20hands%20formal%20business%20meeting%20signing%20ceremony%20modern%20conference%20room%20professional%20attire%20contract%20documents%20on%20table%20corporate%20partnership%20atmosphere&width=1200&height=675&seq=partnership-signing-302&orientation=landscape" 
                alt="Partnership Signing Ceremony" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase mt-12">Historic Agreement</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              The agreement was formally signed at <strong>3:00 PM on May 16, 2025</strong>, by <strong>Jason Mackey</strong>, CEO of Tchain Group, and <strong>myBricks</strong>, CEO of Tech Alchemy. The partnership spans the period <strong>2025–2030</strong>, signaling a shared commitment to building scalable, high-quality, and sustainable GameFi ecosystems for global audiences.
            </p>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-lg my-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center">
                      <i className="ri-user-line text-2xl text-white"></i>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">Jason Mackey</h4>
                      <p className="text-gray-700 text-sm">CEO, Tchain Group</p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center">
                      <i className="ri-user-line text-2xl text-white"></i>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">myBricks</h4>
                      <p className="text-gray-700 text-sm">CEO, Tech Alchemy</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Beyond Short-Term Contracts</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Unlike short-term development contracts, this alliance establishes a <strong>deep, long-term collaboration</strong> focused on innovation, infrastructure, and real-world adoption of blockchain-powered gaming.
            </p>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=futuristic%20gamefi%20ecosystem%20blockchain%20gaming%20infrastructure%20digital%20assets%20NFT%20integration%20play%20to%20earn%20mechanics%20modern%20tech%20visualization%20professional%20style&width=1200&height=675&seq=gamefi-ecosystem-303&orientation=landscape" 
                alt="GameFi Ecosystem" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Shared Vision and Goals</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Through this partnership, Tchain and Tech Alchemy aim to deliver <strong>immersive gaming experiences</strong> that combine entertainment, digital ownership, and economic utility—setting a new standard for the next generation of GameFi.
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-12">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-rocket-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Innovation</h4>
                <p className="text-gray-700 text-sm">Cutting-edge blockchain gaming technology and infrastructure</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-global-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Global Scale</h4>
                <p className="text-gray-700 text-sm">Scalable solutions for worldwide GameFi adoption</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-shield-check-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Quality</h4>
                <p className="text-gray-700 text-sm">High-quality, sustainable gaming experiences</p>
              </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Partnership Timeline 2025-2030</h3>
            <div className="bg-gray-50 p-8 rounded-lg my-12">
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <div className="w-24 flex-shrink-0">
                    <span className="inline-block px-3 py-1 bg-amber-600 text-white text-sm font-bold rounded">2025</span>
                  </div>
                  <span>Partnership launch and initial GameFi platform development</span>
                </li>
                <li className="flex items-start">
                  <div className="w-24 flex-shrink-0">
                    <span className="inline-block px-3 py-1 bg-amber-600 text-white text-sm font-bold rounded">2026-2027</span>
                  </div>
                  <span>Global expansion and ecosystem scaling across multiple regions</span>
                </li>
                <li className="flex items-start">
                  <div className="w-24 flex-shrink-0">
                    <span className="inline-block px-3 py-1 bg-amber-600 text-white text-sm font-bold rounded">2028-2029</span>
                  </div>
                  <span>Advanced features integration and community growth initiatives</span>
                </li>
                <li className="flex items-start">
                  <div className="w-24 flex-shrink-0">
                    <span className="inline-block px-3 py-1 bg-amber-600 text-white text-sm font-bold rounded">2030</span>
                  </div>
                  <span>Established global GameFi leadership and sustainable ecosystem</span>
                </li>
              </ul>
            </div>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=modern%20tech%20company%20office%20collaborative%20workspace%20software%20developers%20working%20together%20innovation%20hub%20professional%20environment%20bright%20lighting%20teamwork%20atmosphere&width=1200&height=675&seq=tech-alchemy-304&orientation=landscape" 
                alt="Tech Alchemy Workspace" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">A New Standard for GameFi</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              This partnership represents more than a business agreement—it's a commitment to <strong>redefining the GameFi landscape</strong> through:
            </p>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-lg my-12">
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>Immersive Entertainment:</strong> Engaging gameplay that keeps players coming back</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>True Digital Ownership:</strong> Players own their in-game assets as NFTs</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>Economic Utility:</strong> Real earning potential through play-to-earn mechanics</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>Sustainable Growth:</strong> Long-term ecosystem development for lasting value</span>
                </li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              With Tech Alchemy's proven technical expertise and Tchain Group's visionary approach to digital assets, this partnership is poised to deliver GameFi experiences that set new industry benchmarks for quality, innovation, and player satisfaction.
            </p>
          </article>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase">Be Part of the GameFi Future</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join Tchain and Tech Alchemy in building the next generation of blockchain gaming
          </p>
          <Link to="/" className="inline-block px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-teal-50 to-cyan-50 py-16">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <img 
              src="https://tchaingroup.com/wp-content/uploads/2025/12/logo-game-tach-nen.png" 
              alt="Tchain Group Logo" 
              className="h-24 w-auto mx-auto mb-6"
            />
            <h3 className="text-2xl font-bold text-gray-900 uppercase mb-6">TCHAIN GROUP LIMITED</h3>
            <div className="text-gray-700 space-y-2 mb-8">
              <p>Address: 124 City Road, London, England, EC1V 2NX</p>
              <p>Email: contact@tchaingroup.com</p>
              <p>Hotline: +44 7521 507 781 - +44 203 405 7836</p>
            </div>
            <div className="border-t border-gray-300 pt-6">
              <p className="text-gray-600 text-sm">
                Copyright 2025 © <strong>TCHAIN GROUP LIMITED</strong> | <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="hover:text-amber-600 transition-colors">Website Builder</a>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-amber-600 text-white rounded-full shadow-lg hover:bg-amber-700 transition-all duration-300 flex items-center justify-center z-40 ${
          isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <i className="ri-arrow-up-line text-xl"></i>
      </button>
    </div>
  );
}
