import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function MetaverseGamingPage() {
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
          src="https://readdy.ai/api/search-image?query=futuristic%20gamefi%20platform%20with%20immersive%20gaming%20environment%20blockchain%20integration%20digital%20economy%20play%20to%20earn%20mechanics%20NFT%20characters%20vibrant%20colors%20modern%20tech%20aesthetic%20professional%20quality&width=1920&height=1080&seq=gamefi-redefine-hero-401&orientation=landscape" 
          alt="GameFi Revolution" 
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 uppercase">
              Tchain and Tech Alchemy Unite
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              To Redefine GameFi with Player-Owned Digital Economies
            </p>
            <a href="#content" className="inline-block px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
              Discover More
            </a>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section id="content" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <article className="prose prose-lg max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 text-sm mb-2">London, United Kingdom – August 14, 2025 | 3:20 PM GMT</p>
            </div>

            <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase">The Evolution of GameFi</h2>
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              As the GameFi sector rapidly evolves, <strong>Tchain Group</strong> is positioning itself at the forefront of industry transformation through its strategic alliance with <strong>Tech Alchemy</strong>, a globally recognized development studio based in the United Kingdom.
            </p>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-lg my-12">
              <p className="text-2xl font-bold text-gray-900 text-center leading-relaxed">
                "GameFi must evolve beyond speculation into sustainable, player-driven digital economies."
              </p>
            </div>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=sustainable%20digital%20economy%20ecosystem%20with%20interconnected%20players%20blockchain%20network%20community%20driven%20platform%20economic%20growth%20visualization%20modern%20tech%20illustration%20professional%20style&width=1200&height=675&seq=sustainable-economy-402&orientation=landscape" 
                alt="Sustainable Digital Economy" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">A Shared Vision for the Future</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              The collaboration is built around a shared belief that GameFi must transcend its current limitations and become a sustainable ecosystem where players truly own their digital assets and participate in thriving economies.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              From <strong>2025 to 2030</strong>, the two companies will work together to create gaming experiences that prioritize:
            </p>

            <div className="grid md:grid-cols-2 gap-6 my-12">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-user-heart-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Player Empowerment</h4>
                <p className="text-gray-700 text-sm">True ownership and control over digital assets and gaming experiences</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-recycle-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Sustainability</h4>
                <p className="text-gray-700 text-sm">Long-term economic models that benefit all ecosystem participants</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-shield-check-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Transparency</h4>
                <p className="text-gray-700 text-sm">Clear, verifiable game mechanics and economic systems</p>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-6 rounded-lg">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-community-line text-2xl text-white"></i>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Community Governance</h4>
                <p className="text-gray-700 text-sm">Player participation in shaping the future of their games</p>
              </div>
            </div>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=diverse%20gaming%20community%20players%20from%20around%20the%20world%20collaborating%20together%20digital%20avatars%20blockchain%20gaming%20environment%20inclusive%20atmosphere%20vibrant%20colors%20modern%20illustration&width=1200&height=675&seq=player-community-403&orientation=landscape" 
                alt="Player Community" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Beyond Speculation: Real Value Creation</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              The partnership aims to move GameFi away from purely speculative models toward systems that create genuine value for players through:
            </p>

            <div className="bg-gray-50 p-8 rounded-lg my-12">
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <div>
                    <strong className="text-gray-900">Engaging Gameplay:</strong>
                    <p className="text-sm mt-1">Entertainment value that stands on its own merit, not just earning potential</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <div>
                    <strong className="text-gray-900">Balanced Economies:</strong>
                    <p className="text-sm mt-1">Carefully designed tokenomics that prevent inflation and maintain long-term value</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <div>
                    <strong className="text-gray-900">Skill-Based Rewards:</strong>
                    <p className="text-sm mt-1">Earning systems that reward player skill and dedication, not just capital investment</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <div>
                    <strong className="text-gray-900">Cross-Platform Utility:</strong>
                    <p className="text-sm mt-1">Assets that maintain value and utility across multiple games and platforms</p>
                  </div>
                </li>
              </ul>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Technical Excellence Meets Vision</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Tech Alchemy brings world-class software development expertise, while Tchain Group contributes deep understanding of blockchain technology and digital asset economics. Together, they form a partnership capable of delivering:
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-12">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-lg text-center">
                <div className="text-4xl font-bold text-amber-600 mb-2">AAA</div>
                <p className="text-gray-700 text-sm">Quality Gaming Experiences</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-lg text-center">
                <div className="text-4xl font-bold text-amber-600 mb-2">100%</div>
                <p className="text-gray-700 text-sm">Blockchain Integration</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-lg text-center">
                <div className="text-4xl font-bold text-amber-600 mb-2">Global</div>
                <p className="text-gray-700 text-sm">Scalability & Reach</p>
              </div>
            </div>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=advanced%20gaming%20technology%20development%20team%20working%20on%20blockchain%20integration%20modern%20office%20environment%20collaborative%20workspace%20innovation%20hub%20professional%20atmosphere&width=1200&height=675&seq=tech-development-404&orientation=landscape" 
                alt="Technology Development" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Setting New Industry Standards</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              This alliance represents more than a business partnership—it's a commitment to raising the bar for the entire GameFi industry. By combining entertainment excellence with blockchain innovation, Tchain and Tech Alchemy aim to create experiences that:
            </p>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-lg my-12">
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <i className="ri-star-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span>Attract mainstream gamers, not just crypto enthusiasts</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-star-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span>Demonstrate the true potential of blockchain in gaming</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-star-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span>Build sustainable economies that last for years, not months</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-star-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span>Create genuine value for all participants in the ecosystem</span>
                </li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              As the GameFi landscape continues to mature, partnerships like this one between Tchain Group and Tech Alchemy will define the next era of blockchain gaming—one built on solid foundations of quality, sustainability, and player empowerment.
            </p>
          </article>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase">Join the GameFi Revolution</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Experience the future of player-owned digital economies with Tchain and Tech Alchemy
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
