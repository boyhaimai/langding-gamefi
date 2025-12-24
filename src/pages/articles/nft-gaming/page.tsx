import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function NFTGamingPage() {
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
          src="https://readdy.ai/api/search-image?query=rural%20japanese%20mountain%20village%20traditional%20houses%20surrounded%20by%20green%20mountains%20misty%20atmosphere%20peaceful%20countryside%20tokushima%20prefecture%20scenic%20landscape%20natural%20beauty%20serene%20environment&width=1920&height=1080&seq=japan-village-hero-201&orientation=landscape" 
          alt="Japanese Village" 
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 uppercase">
              From a Rural Japanese Village to a Global Mission
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Jason Mackey and the Vision Behind Tchain Group
            </p>
            <a href="#content" className="inline-block px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
              Discover His Journey
            </a>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section id="content" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <article className="prose prose-lg max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 text-sm mb-2">London, United Kingdom – June 17, 2025 | 2:15 PM GMT</p>
            </div>

            <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase">A Humble Beginning</h2>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Jason Mackey was not born in a financial center or into privilege. He grew up in <strong>Higashiiyaasa, Tokushima, Japan</strong>—a remote mountain village where opportunities were scarce and futures were often defined by limitations.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              His early life was shaped by hardship, long walks to libraries, and nights spent studying under dim lights. Yet these conditions forged a mindset that refused to accept circumstance as destiny.
            </p>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=young%20student%20studying%20under%20dim%20light%20in%20simple%20room%20books%20scattered%20around%20determined%20expression%20hardship%20and%20perseverance%20theme%20inspirational%20atmosphere%20warm%20lighting&width=1200&height=675&seq=jason-study-202&orientation=landscape" 
                alt="Early Life Hardship" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">The Turning Point</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              At just <strong>17 years old</strong>, a full scholarship to the <strong>United Kingdom</strong> changed his trajectory. Balancing academic life with multiple part-time jobs to survive as an immigrant student, Jason was exposed to global finance, technology, and innovation.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              It was during this time that he encountered <strong>blockchain and Bitcoin</strong>, long before they entered mainstream awareness.
            </p>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-lg my-12">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-lightbulb-line text-2xl text-white"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">The Critical Realization</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Over more than a decade navigating financial technology, cryptocurrency markets, and advisory roles, Jason identified a critical gap in the digital asset world: <strong>the absence of a unified, trustworthy, and scalable ecosystem built for ordinary people.</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=blockchain%20technology%20visualization%20with%20bitcoin%20cryptocurrency%20digital%20innovation%20financial%20technology%20modern%20interface%20glowing%20networks%20futuristic%20tech%20atmosphere%20professional%20style&width=1200&height=675&seq=blockchain-discovery-203&orientation=landscape" 
                alt="Blockchain Discovery" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">The Birth of Tchain Group</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              That realization became the foundation of <strong>Tchain Group</strong>—not as a speculative venture, but as a solution-driven enterprise designed to:
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-12">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-door-open-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Lower Barriers</h4>
                <p className="text-gray-700 text-sm">Lower barriers to digital asset access for everyone</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-building-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Build Infrastructure</h4>
                <p className="text-gray-700 text-sm">Build resilient, transparent, and future-proof infrastructure</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-links-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Integrate Tools</h4>
                <p className="text-gray-700 text-sm">Integrate blockchain, GameFi, and wealth-creation tools into one unified ecosystem</p>
              </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">The Core Mission</h3>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-lg my-8">
              <p className="text-2xl font-bold text-gray-900 text-center leading-relaxed">
                "To build an immutable digital foundation that enables sustainable financial futures for everyone, regardless of their starting point."
              </p>
            </div>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=successful%20entrepreneur%20standing%20in%20modern%20london%20office%20overlooking%20city%20skyline%20confident%20posture%20professional%20business%20attire%20inspirational%20atmosphere%20golden%20hour%20lighting&width=1200&height=675&seq=jason-success-204&orientation=landscape" 
                alt="Jason Mackey Success" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">From Mountains to Global Impact</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              From the mountains of <strong>Tokushima</strong> to the financial heart of <strong>London</strong>, Jason Mackey's journey and Tchain Group's vision reflect a powerful belief:
            </p>

            <div className="bg-gray-50 p-8 rounded-lg my-12">
              <p className="text-xl text-gray-900 leading-relaxed text-center italic">
                <strong>When the right technology meets human potential, it can redefine an entire generation's economic future.</strong>
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Jason's story is not just about personal success—it's about creating pathways for millions of others who, like him, started with nothing but determination and a vision for something greater.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Through Tchain Group, that vision is becoming reality, one blockchain at a time, one community at a time, building an immutable foundation for infinite futures.
            </p>
          </article>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase">Join Jason's Vision</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Be part of the movement to democratize digital assets and create sustainable financial futures
          </p>
          <Link to="/" className="inline-block px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
            Start Your Journey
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
