import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function DigitalEconomyPage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
          src="https://readdy.ai/api/search-image?query=digital%20economy%20visualization%20with%20cryptocurrency%20coins%20financial%20charts%20trading%20graphs%20blockchain%20transactions%20global%20network%20connections%20gold%20and%20green%20gradient%20background%20wealth%20and%20prosperity%20theme&width=1920&height=1080&seq=digital-economy-hero-013&orientation=landscape" 
          alt="Digital Economy" 
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 uppercase">
              The Digital Economy
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Unlocking Financial Freedom Through Blockchain Gaming and Digital Assets
            </p>
            <button onClick={() => scrollToSection('content')} className="px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
              Explore Opportunities
            </button>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section id="content" className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <article className="prose prose-lg max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 text-sm mb-2">London, United Kingdom – September 28, 2025 | 11:00 AM GMT</p>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase">The Rise of Digital Economies</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              The digital economy represents a fundamental shift in how value is created, exchanged, and stored in the modern world. Powered by blockchain technology and cryptocurrency, this new economic paradigm enables instant global transactions, eliminates traditional financial intermediaries, and creates unprecedented opportunities for wealth generation. In the gaming sector, digital economies have transformed entertainment into a viable income source for millions of players worldwide, blurring the lines between work and play.
            </p>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=cryptocurrency%20trading%20platform%20interface%20with%20real%20time%20charts%20market%20data%20digital%20wallets%20token%20exchanges%20modern%20financial%20dashboard%20clean%20professional%20design&width=1200&height=675&seq=crypto-trading-014&orientation=landscape" 
                alt="Crypto Trading" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Earning in the Gaming Economy</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              GameFi has revolutionized the concept of earning through gameplay by introducing multiple revenue streams for players. Beyond traditional play-to-earn mechanics, users can generate income through asset trading, staking rewards, tournament prizes, content creation, and providing services to other players. This multifaceted approach to earning ensures that players with different skills and interests can find profitable opportunities within the gaming ecosystem, creating a sustainable and inclusive digital economy.
            </p>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-lg">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-coins-line text-3xl text-white"></i>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Token Rewards</h4>
                <p className="text-gray-700">Earn cryptocurrency tokens through gameplay achievements, daily quests, and participation in game events and activities.</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-8 rounded-lg">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-exchange-line text-3xl text-white"></i>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Asset Trading</h4>
                <p className="text-gray-700">Buy low, sell high in dynamic marketplaces where rare items and NFTs can appreciate significantly in value over time.</p>
              </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Investment Opportunities</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              The digital gaming economy offers diverse investment opportunities beyond active gameplay. Savvy investors can acquire virtual real estate in promising metaverse projects, purchase rare NFTs with appreciation potential, stake tokens for passive income, and invest in gaming guilds that generate returns through organized play. These investment vehicles provide exposure to the growing GameFi sector while offering various risk-reward profiles suitable for different investor preferences and financial goals.
            </p>

            <div className="my-12">
              <img 
                src="https://readdy.ai/api/search-image?query=investment%20portfolio%20dashboard%20showing%20diverse%20digital%20assets%20NFT%20collections%20virtual%20real%20estate%20holdings%20cryptocurrency%20balances%20growth%20charts%20professional%20financial%20interface&width=1200&height=675&seq=investment-portfolio-015&orientation=landscape" 
                alt="Investment Portfolio" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>

            <div className="bg-gray-50 p-8 rounded-lg my-12">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Building Wealth in GameFi</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>Diversification:</strong> Spread investments across multiple games, assets, and earning strategies</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>Long-term Thinking:</strong> Focus on sustainable projects with strong fundamentals and active communities</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>Active Participation:</strong> Engage with communities, stay informed about updates, and adapt strategies</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-amber-600 text-xl mr-3 mt-1"></i>
                  <span><strong>Risk Management:</strong> Never invest more than you can afford to lose and maintain balanced portfolios</span>
                </li>
              </ul>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4 mt-12">Tchain's Economic Ecosystem</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Tchain Group Limited has designed a comprehensive economic ecosystem that balances player rewards, sustainable tokenomics, and long-term value creation. Our platform features carefully calibrated reward mechanisms, deflationary token models, and multiple utility sinks that maintain healthy economic equilibrium. We prioritize creating genuine value for participants rather than unsustainable ponzi-like structures, ensuring that our digital economy can thrive for years to come. Join Tchain and participate in a gaming economy built on solid economic principles and transparent governance.
            </p>
          </article>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase">Start Earning Today</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join Tchain's thriving digital economy and unlock your financial potential through gaming
          </p>
          <Link to="/" className="inline-block px-10 py-4 bg-amber-600 text-white font-bold uppercase hover:bg-amber-700 transition-all duration-300 shadow-lg whitespace-nowrap">
            Begin Your Journey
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
