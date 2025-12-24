import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Animation hooks for each section
  const aboutSection = useScrollAnimation();
  const logoSection = useScrollAnimation();
  const servicesSection = useScrollAnimation();
  const projectsSection = useScrollAnimation();
  const newsSection = useScrollAnimation();
  const articlesSection = useScrollAnimation();
  const legalSection = useScrollAnimation();
  const contactSection = useScrollAnimation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      name: "James Walker",
      location: "USA",
      text: '"Tchain delivers impressive GameFi solutions with strong vision and reliability. Their partnership with Tech Alchemy gives us full confidence in long-term growth and high-quality products."',
      image:
        "https://tchaingroup.com/wp-content/uploads/2025/12/26-1463389938441-150x150.png",
    },
    {
      name: "Emily Carter",
      location: "UK",
      text: '"Working with Tchain has been smooth and highly professional. Their technology, communication, and strategic direction show they\'re ready to lead the next global wave of GameFi."',
      image:
        "https://tchaingroup.com/wp-content/uploads/2025/12/phu-nu-nuoc-ngoai-doi-dien-voi-nam-da-nhu-the-nao-150x150.jpg",
    },
    {
      name: "Daniel Schmidt",
      location: "Germany",
      text: '"Tchain combines innovation and trust. Their collaboration with Tech Alchemy elevates every project, creating real value and a sustainable digital-asset ecosystem for users and partners."',
      image:
        "https://tchaingroup.com/wp-content/uploads/2025/12/148032654657420-josh-heuston-13-150x150.webp",
    },
  ];

  const projects = [
    {
      title: "GameFi",
      image:
        "https://tchaingroup.com/wp-content/uploads/2025/12/Untitled-design-2.png",
    },
    {
      title: "GameFi",
      image:
        "https://tchaingroup.com/wp-content/uploads/2025/12/Untitled-design-3.png",
    },
    {
      title: "GameFi",
      image:
        "https://tchaingroup.com/wp-content/uploads/2025/12/Untitled-design-2.png",
    },
  ];

  const officeImages = [
    "https://tchaingroup.com/wp-content/uploads/2025/12/Untitled-687-x-687-px.png",
    "https://tchaingroup.com/wp-content/uploads/2025/12/Untitled-687-x-687-px-1.png",
    "https://tchaingroup.com/wp-content/uploads/2025/12/Untitled-687-x-687-px-2.png",
  ];

  const products = [
    {
      title: "NFT 1",
      image: "https://tchaingroup.com/wp-content/uploads/2025/12/082132.gif",
    },
    {
      title: "NFT 2",
      image: "https://tchaingroup.com/wp-content/uploads/2025/12/08213.gif",
    },
    {
      title: "NFT 3",
      image: "https://tchaingroup.com/wp-content/uploads/2025/12/082131.gif",
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/80 shadow-md" : "bg-white/80 shadow-md"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Left Menu */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={() => scrollToSection("home")}
                className="text-sm font-semibold uppercase tracking-wide transition-colors whitespace-nowrap text-gray-800 hover:text-amber-600"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm font-semibold uppercase tracking-wide transition-colors whitespace-nowrap text-gray-800 hover:text-amber-600"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-sm font-semibold uppercase tracking-wide transition-colors whitespace-nowrap text-gray-800 hover:text-amber-600"
              >
                Services
              </button>
            </div>

            {/* Logo Center */}
            <div className="flex-shrink-0">
              <img
                src="https://tchaingroup.com/wp-content/uploads/2025/12/mau-vang.png"
                alt="Logo"
                className="h-12 sm:h-16 w-auto"
              />
            </div>

            {/* Right Menu */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={() => scrollToSection("projects")}
                className="text-sm font-semibold uppercase tracking-wide transition-colors whitespace-nowrap text-gray-800 hover:text-amber-600"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("news")}
                className="text-sm font-semibold uppercase tracking-wide transition-colors whitespace-nowrap text-gray-800 hover:text-amber-600"
              >
                News
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center cursor-pointer"
            >
              <i
                className={`${
                  isMobileMenuOpen ? "ri-close-line" : "ri-menu-line"
                } text-3xl text-gray-800`}
              ></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden bg-white ${
            isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="container mx-auto px-6 py-4 space-y-4">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left py-2 text-sm font-semibold uppercase tracking-wide transition-colors text-gray-800 hover:text-amber-600"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left py-2 text-sm font-semibold uppercase tracking-wide transition-colors text-gray-800 hover:text-amber-600"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full text-left py-2 text-sm font-semibold uppercase tracking-wide transition-colors text-gray-800 hover:text-amber-600"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="block w-full text-left py-2 text-sm font-semibold uppercase tracking-wide transition-colors text-gray-800 hover:text-amber-600"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("news")}
              className="block w-full text-left py-2 text-sm font-semibold uppercase tracking-wide transition-colors text-gray-800 hover:text-amber-600"
            >
              News
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Home */}
      <section id="home" className="relative h-screen overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://tchaingroup.com/wp-content/uploads/2025/12/intro.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      </section>

      {/* About Us Section */}
      <section
        id="about"
        ref={aboutSection.elementRef}
        className={`scroll-mt-[80px] py-[30px] transition-all duration-1000 ${
          aboutSection.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-20"
        }`}
        style={{
          backgroundImage: `url(https://tchaingroup.com/wp-content/uploads/2025/12/bg-intro.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          scrollMarginTop: "100px",
        }}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          {/* TITLE */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold uppercase text-amber-600 mb-4">
              About Us
            </h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>

          {/* CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-center">
            {/* LEFT CONTENT */}
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold uppercase text-[#005083] mb-6">
                Founder TCHAIN GROUP LIMITED
              </h3>

              <div className="text-gray-700 leading-relaxed space-y-4 mb-8">
                <p>Jason MACKEY British with Japanese heritage</p>

                <p>
                  <strong>The Remarkable Journey of Jason Mackey:</strong>
                  <br />
                  From a Modest Village in Japan to Building Tchain –<br />
                  <em>"Immutable Chain, Infinite Future."</em>
                </p>

                <p>
                  Jason Mackey's story doesn't begin in a financial district, a
                  corporate boardroom, or a high-tech hub. It begins in
                  Higashiiyaasa, Miyoshi, Tokushima — a small, quiet village
                  hidden between rugged mountains and winding rivers in rural
                  Japan.
                </p>

                <p>
                  <strong>
                    Where He Came From: A Childhood Forged by Hardship
                  </strong>
                </p>

                <p>
                  Higashiiyaasa was the kind of town where opportunities rarely
                  arrived, and when they did, they didn't stay long. Most
                  families worked tirelessly on farms or seasonal labor.
                </p>
              </div>

              <a
                href="/about"
                className="inline-block px-10 py-3 border-2 border-amber-600
                     text-amber-600 font-semibold uppercase rounded-full
                     hover:bg-amber-600 hover:text-white
                     transition-all duration-300"
              >
                Learn More
              </a>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex justify-center">
              <div
                className="overflow-hidden shadow-2xl
                     w-[426px] h-[463px] max-w-[800px]
                     rounded-tr-[160px]"
              >
                <img
                  src="https://tchaingroup.com/wp-content/uploads/2025/12/Untitled-design-1.png"
                  alt="Founder"
                  className="w-full h-full object-cover
                       transition-transform duration-700 ease-out
                       hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Section */}
      <section
        ref={logoSection.elementRef}
        className={`relative py-20 overflow-hidden transition-all duration-1000 ${
          logoSection.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-20"
        }`}
        style={{
          backgroundImage: `url(https://tchaingroup.com/wp-content/uploads/2025/12/unnamed-4.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="flex justify-center">
            <img
              src="https://tchaingroup.com/wp-content/uploads/2025/12/logo-game-tach-nen.png"
              alt="Tchain Group Logo"
              className="h-auto max-w-[200px] sm:max-w-[300px]"
            />
          </div>
        </div>
      </section>

      {/* Services/Projects Section */}
      <section
        id="services"
        ref={servicesSection.elementRef}
        className={`scroll-mt-25 py-20 bg-gray-50 transition-all duration-1000 ${
          servicesSection.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-20"
        }`}
        style={{ scrollMarginTop: "100px", background: "rgb(230, 216, 203)" }}
      >
        <div className="container mx-auto px-4 sm:px-6">
          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold uppercase text-gray-900 mb-4">
              Our Projects
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              A Long-Term Strategic Alliance to Shape the Global GameFi
              Landscape (2025–2030)
            </p>
            <div className="w-24 h-1 bg-amber-600 mx-auto mt-6"></div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden cursor-pointer
            border-4 border-amber-500
            shadow-lg
            transition-all duration-700
            rounded-[0_0_0_50%]
            ${
              servicesSection.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-20"
            }
          `}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Square ratio */}
                <div
                  className="relative w-full overflow-hidden"
                  style={{ paddingTop: "100%" }}
                >
                  {/* Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover
                transform group-hover:scale-110
                transition-transform duration-700
              "
                  />

                  {/* Bottom overlay */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[22%]
              bg-gradient-to-t from-amber-600/95 to-amber-500/80
              flex items-center justify-center
            "
                  >
                    <h3 className="text-2xl font-bold text-white uppercase tracking-wider">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects - Our Office */}
      <section
        id="projects"
        ref={projectsSection.elementRef}
        className={`py-20 bg-white transition-all duration-1000 ${
          projectsSection.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-20"
        }`}
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold uppercase text-gray-900 mb-4">
              Our Office
            </h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {officeImages.map((image, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-lg shadow-lg cursor-pointer transition-all duration-700 ${
                  projectsSection.isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-20"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image}
                    alt={`Office ${index + 1}`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News - Our Products */}
      <section
        id="news"
        ref={newsSection.elementRef}
        className={`py-16 md:py-20 bg-[#e7f2ee] transition-all duration-1000 ${
          newsSection.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-20"
        }`}
        style={{ scrollMarginTop: "100px" }}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl font-bold uppercase text-gray-900 mb-4">
              Our Products
            </h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 justify-items-center mb-12">
            {products.map((product, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden bg-white
            border-[8px] border-[#f3af43]  // border cam dày như gốc
            shadow-[0_15px_35px_rgba(0,0,0,0.2)]
            transition-all duration-700
            rounded-[0_40%_0_0]   // bo chỉ góc trên phải như ảnh gốc
            w-full max-w-[360px] md:max-w-[380px] aspect-[3/4]   // giữ tỷ lệ & kích thước sát gốc
            ${
              newsSection.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-20"
            }
          `}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                {/* Ảnh fill full card */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover
              transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Gradient nhẹ chỉ dưới đáy để chữ nổi, không che hết ảnh */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent pt-20 pb-8 px-6 flex flex-col items-center justify-end">
                  <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-5 tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {product.title}
                  </h3>

                  <button
                    className="px-8 py-3 border-2 border-white text-white font-semibold uppercase
                rounded-full bg-transparent hover:bg-white hover:text-[#f3af43]
                transition-all duration-300 shadow-md hover:shadow-xl
                transform hover:-translate-y-1"
                  >
                    Detailed
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() =>
                window.open("https://t.me/dartslegend_community", "_blank")
              }
              className="px-12 py-5 bg-amber-600 text-white font-bold uppercase
      hover:bg-amber-700 transition-all duration-300
      shadow-lg hover:shadow-xl rounded-full
      transform hover:-translate-y-1 text-lg"
            >
              Play Now
            </button>
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section
        ref={articlesSection.elementRef}
        className={`py-20 bg-white transition-all duration-1000 ${
          articlesSection.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-20"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold uppercase text-gray-900 mb-4">
              Latest Articles
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Explore insights about Tchain Group, our vision, partnerships, and
              the future of GameFi
            </p>
            <div className="w-24 h-1 bg-amber-600 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link
              to="/articles/gamefi-revolution"
              className={`group transition-all duration-700 ${
                articlesSection.isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: "0ms" }}
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=modern%20london%20cityscape%20with%20iconic%20buildings%20financial%20district%20skyscrapers%20blockchain%20technology%20overlay%20digital%20network%20connections%20futuristic%20business%20atmosphere%20blue%20and%20gold%20gradient%20professional%20corporate%20aesthetic&width=800&height=450&seq=article-london-001&orientation=landscape"
                    alt="Tchain Group London"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                    Tchain Group Officially Established in London
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Marking the launch of a next-generation digital asset
                    corporation with a global vision and long-term strategic
                    ambition.
                  </p>
                  <span className="text-amber-600 font-semibold text-sm uppercase flex items-center">
                    Read More <i className="ri-arrow-right-line ml-2"></i>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              to="/articles/nft-gaming"
              className={`group transition-all duration-700 ${
                articlesSection.isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=rural%20japanese%20mountain%20village%20traditional%20houses%20surrounded%20by%20green%20mountains%20misty%20atmosphere%20peaceful%20countryside%20tokushima%20prefecture%20scenic%20landscape%20natural%20beauty%20serene%20environment&width=800&height=450&seq=article-japan-002&orientation=landscape"
                    alt="Jason Mackey Journey"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                    From a Rural Japanese Village to a Global Mission
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Jason Mackey's inspiring journey from Higashiiyaasa to
                    founding Tchain Group in London.
                  </p>
                  <span className="text-amber-600 font-semibold text-sm uppercase flex items-center">
                    Read More <i className="ri-arrow-right-line ml-2"></i>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              to="/articles/blockchain-technology"
              className={`group transition-all duration-700 ${
                articlesSection.isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=professional%20business%20handshake%20partnership%20agreement%20signing%20ceremony%20modern%20office%20setting%20two%20executives%20formal%20attire%20contract%20documents%20corporate%20atmosphere%20confident%20expressions&width=800&height=450&seq=article-partnership-003&orientation=landscape"
                    alt="Strategic Partnership"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                    Strategic Partnership with Tech Alchemy
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Tchain Group signs long-term partnership with UK software
                    leader to shape the global GameFi landscape.
                  </p>
                  <span className="text-amber-600 font-semibold text-sm uppercase flex items-center">
                    Read More <i className="ri-arrow-right-line ml-2"></i>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              to="/articles/metaverse-gaming"
              className={`group transition-all duration-700 ${
                articlesSection.isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: "450ms" }}
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=futuristic%20gamefi%20platform%20with%20immersive%20gaming%20environment%20blockchain%20integration%20digital%20economy%20play%20to%20earn%20mechanics%20NFT%20characters%20vibrant%20colors%20modern%20tech%20aesthetic%20professional%20quality&width=800&height=450&seq=article-gamefi-004&orientation=landscape"
                    alt="GameFi Revolution"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                    Redefining GameFi with Player-Owned Economies
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    How Tchain and Tech Alchemy are building sustainable,
                    player-driven digital economies.
                  </p>
                  <span className="text-amber-600 font-semibold text-sm uppercase flex items-center">
                    Read More <i className="ri-arrow-right-line ml-2"></i>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              to="/articles/digital-economy"
              className={`group transition-all duration-700 ${
                articlesSection.isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-20"
              }`}
              style={{ transitionDelay: "600ms" }}
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=digital%20economy%20visualization%20with%20cryptocurrency%20coins%20financial%20charts%20trading%20graphs%20blockchain%20transactions%20global%20network%20connections%20gold%20and%20green%20gradient%20background%20wealth%20and%20prosperity%20theme&width=800&height=450&seq=article-economy-005&orientation=landscape"
                    alt="Digital Economy"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                    The Digital Economy
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Unlock financial freedom through blockchain gaming and
                    digital assets in the new digital economy.
                  </p>
                  <span className="text-amber-600 font-semibold text-sm uppercase flex items-center">
                    Read More <i className="ri-arrow-right-line ml-2"></i>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Legal Information */}
      <section
        ref={legalSection.elementRef}
        className={`py-20 bg-white transition-all duration-1000 ${
          legalSection.isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-20"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold uppercase text-gray-900 mb-6">
              Legal Information
            </h2>
            <div className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
              <p className="mb-2">
                <strong>TCHAIN GROUP LIMITED</strong> – Registered in the United
                Kingdom (England & Wales)
              </p>
              <p className="mb-2">Company Number: 16318173</p>
              <p className="mb-2">Date of Incorporation: 14/03/2025</p>
              <p className="mb-2">Type: Private Limited Company</p>
              <p>Licensing Authority: Companies House, Cardiff</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "https://tchaingroup.com/wp-content/uploads/2025/12/105-726921_20250314_16318173_page-0001-1187x1536-1-791x1024.jpg",
              "https://tchaingroup.com/wp-content/uploads/2025/12/105-726921_20250314-104803_22850_page-0001-1187x1536-1-791x1024.jpg",
              "https://tchaingroup.com/wp-content/uploads/2025/12/tchain-group_page-0001-791x1024.jpg",
            ].map((image, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-lg shadow-lg transition-all duration-700 ${
                  legalSection.isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-20"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <img
                  src={image}
                  alt={`Legal Document ${index + 1}`}
                  className="w-full h-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative">
        {/* Main Footer Section - Light Green Background */}
        <div className="bg-[#e7f2ee] py-8">
          <div className="container mx-auto px-4 sm:px-6">
            {/* Logo */}
            <div className="text-center mb-6">
              <img
                src="https://tchaingroup.com/wp-content/uploads/2025/12/logo-game-tach-nen.png"
                alt="Tchain Group Logo"
                className="h-20 md:h-24 w-auto mx-auto"
              />
            </div>

            {/* Company Name with decorative lines */}
            <div className="flex items-center justify-center mb-6 px-4">
              <div className="flex-1 max-w-[80px] md:max-w-[120px] h-px bg-gray-400"></div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 uppercase tracking-wide px-4 md:px-6 whitespace-nowrap">
                TCHAIN GROUP LIMITED
              </h3>
              <div className="flex-1 max-w-[80px] md:max-w-[120px] h-px bg-gray-400"></div>
            </div>

            {/* Contact Information */}
            <div className="text-center text-gray-700 space-y-1 max-w-2xl mx-auto">
              <p className="text-sm md:text-base">
                Address: 124 City Road, London, England, EC1V 2NX
              </p>
              <p className="text-sm md:text-base">
                Email: contact@tchaingroup.com
              </p>
              <p className="text-sm md:text-base">
                Hotline: +44 7521 507 781 - +44 203 405 7836
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Section - Dark Background */}
        <div className="bg-[#1a1a1a] py-4">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center">
              <p className="text-gray-300 text-sm">
                Copyright 2025 ©{" "}
                <strong className="text-white">TCHAIN GROUP LIMITED</strong>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-amber-600 text-white rounded-full shadow-lg hover:bg-amber-700 transition-all duration-300 flex items-center justify-center z-40 ${
          isScrolled
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <i className="ri-arrow-up-line text-xl"></i>
      </button>
    </div>
  );
}
