import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function GameFiRevolutionPage() {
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
          src="https://readdy.ai/api/search-image?query=modern%20london%20cityscape%20with%20iconic%20buildings%20financial%20district%20skyscrapers%20blockchain%20technology%20overlay%20digital%20network%20connections%20futuristic%20business%20atmosphere%20blue%20and%20gold%20gradient%20professional%20corporate%20aesthetic&width=1920&height=1080&seq=tchain-london-hero-101&orientation=landscape" 
          alt="Tchain Group London" 
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 uppercase">
              Tchain Group Officially Established in London
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Shaping the Future of Global Digital Assets
            </p>
            <a href="#content" className="inline-block px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section id="content" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <article className="prose prose-lg max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 text-sm mb-2">London, United Kingdom – May 23, 2025 | 10:30 AM GMT</p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Tchain Group has officially been established with its headquarters located at <strong>124 City Road, London, EC1V 2NX</strong>, marking the launch of a next-generation digital asset corporation with a global vision and long-term strategic ambition in the era.
            </p>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=prestigious%20london%20office%20building%20modern%20corporate%20headquarters%20glass%20facade%20city%20road%20financial%20district%20professional%20business%20environment%20daytime%20clear%20sky&width=1200&height=675&seq=tchain-hq-102&orientation=landscape" 
                alt="Tchain Group Headquarters" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase mt-12">Immutable Chain, Infinite Future</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Founded by <strong>Jason Mackey</strong>, a British–Japanese entrepreneur, Tchain Group enters the market with a clear declaration:
            </p>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-lg my-8 text-center">
              <p className="text-3xl font-bold text-gray-900 italic">"Immutable Chain, Infinite Future."</p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Positioned at the heart of one of the world's leading fintech hubs, Tchain Group is designed as a comprehensive global digital asset ecosystem, focusing on:
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-12">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-links-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Blockchain Infrastructure</h4>
                <p className="text-gray-700 text-sm">Next-generation blockchain infrastructure for the digital economy</p>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-gamepad-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">GameFi Ecosystem</h4>
                <p className="text-gray-700 text-sm">GameFi and tokenized digital economies for global communities</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-line-chart-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Wealth Creation</h4>
                <p className="text-gray-700 text-sm">Sustainable wealth-creation tools for global communities</p>
              </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Building Trust and Transparency</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Beyond technology development, Tchain Group is committed to building <strong>trust, transparency, and long-term value</strong>—the essential foundations for mass adoption of digital assets.
            </p>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=global%20digital%20network%20with%20world%20map%20interconnected%20nodes%20blockchain%20technology%20international%20business%20connections%20data%20flow%20visualization%20modern%20tech%20illustration%20professional%20style&width=1200&height=675&seq=tchain-global-103&orientation=landscape" 
                alt="Global Digital Network" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Global Expansion Roadmap 2025-2030</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              According to its public roadmap, between <strong>2025 and 2030</strong>, Tchain Group plans to expand its ecosystem across more than <strong>40 countries</strong>, onboarding millions of users while forming strategic partnerships with technology leaders, financial institutions, and innovators worldwide.
            </p>

            <div className="bg-gray-50 p-8 rounded-lg my-12">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Key Milestones</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>2025:</strong> Official establishment in London and launch of core infrastructure</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>2026-2027:</strong> Expansion across Europe and Asia-Pacific regions</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>2028-2029:</strong> Strategic partnerships with global financial institutions</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>2030:</strong> Achieve presence in 40+ countries with millions of active users</span>
                </li>
              </ul>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">A Significant Milestone</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              The establishment of Tchain Group represents a significant milestone, contributing to the transformation of how individuals and organizations access, own, and grow digital assets in the global economy.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              With its headquarters in London's thriving fintech ecosystem and a clear vision for the future, Tchain Group is poised to become a leading force in the digital asset revolution, empowering communities worldwide to participate in the next generation of economic opportunity.
            </p>
          </article>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase">Join the Digital Asset Revolution</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Partner with Tchain Group and be part of the future of global digital assets
          </p>
          <Link to="/" className="inline-block px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
            Get Started Today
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
