import React, { useEffect, useState } from "react";

export default function TechieAmigosHomepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState("");
  const [visibleElements, setVisibleElements] = useState(new Set());

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const smoothScroll = (e) => {
      if (e.target.tagName === "A" && e.target.getAttribute("href")?.startsWith("#")) {
        e.preventDefault();
        const targetId = e.target.getAttribute("href").substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          setMobileMenuOpen(false);
          window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
        }
      }
    };

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleElements((prev) => new Set([...prev, entry.target.dataset.animateId]));
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const animatedElements = document.querySelectorAll("[data-animate-id]");
    animatedElements.forEach((el) => observer.observe(el));

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("click", smoothScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", smoothScroll);
      observer.disconnect();
    };
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Thanks for subscribing with: ${email}`);
    setEmail("");
  };

  const services = [
    {
      title: "Technical Consulting",
      img: "img/invsment.png",
      description:
        "We work with organisations to solve complex problems. Define, design, develop, and deliver tailor-made solutions with continued support.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Mobile Apps",
      img: "img/mob.png",
      description:
        "Modernize legacy systems and improve customer engagement. Deliver critical information on the go with powerful mobile solutions.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Artificial Intelligence",
      img: "img/artificial.png",
      description:
        "Build AI-powered products across domains to automate processes, enhance growth, and improve decision-making with intelligent solutions.",
      gradient: "from-green-500 to-teal-500"
    },
    {
      title: "Blockchain",
      img: "img/blockchan.png",
      description:
        "Define your blockchain strategy from pilot to full adoption. Training, assessment, and execution for enterprise-level deployments.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "IoT",
      img: "img/icon-IoT.png",
      description:
        "Employ IoT technologies to enhance growth, optimize processes, and improve resource utilization for smarter connected operations.",
      gradient: "from-indigo-500 to-blue-500"
    },
  ];

  const navItems = ["Home", "WHO WE ARE", "Training", "Products", "Services", "Solutions", "Contact"];

  const isVisible = (id) => visibleElements.has(id);

  return (
    <div className="font-sans text-gray-900 bg-white antialiased relative overflow-hidden">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-in {
          animation-duration: 0.8s;
          animation-fill-mode: both;
          animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .animate-fade-up {
          animation-name: fadeInUp;
        }
        
        .animate-fade-left {
          animation-name: fadeInLeft;
        }
        
        .animate-fade-right {
          animation-name: fadeInRight;
        }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
      `}</style>

      {/* HEADER */}
      <header className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-xl shadow-lg' : 'bg-white/70 backdrop-blur-md'
      } border-b border-gray-200`}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <img src="img/zzzz.png" alt="Techie Amigos" className="h-9 transition-transform group-hover:scale-105" />
            <span className="text-lg font-semibold tracking-tight bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Techie Amigos
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm text-gray-700 font-medium">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                className="relative pb-1 transition-colors hover:text-[#0071E3] after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-gradient-to-r after:from-[#0071E3] after:to-cyan-500 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2 rounded-full bg-gradient-to-r from-[#0071E3] to-cyan-500 text-white font-medium shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300"
          >
            Get in touch
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="px-6 py-4 bg-white/95 backdrop-blur-xl border-t border-gray-200 space-y-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                className="block py-2 text-gray-700 hover:text-[#0071E3] transition font-medium"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="block text-center py-2 mt-4 rounded-full bg-gradient-to-r from-[#0071E3] to-cyan-500 text-white font-medium shadow-lg"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <main id="home" className="overflow-x-hidden relative pt-16">
        <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden min-h-screen flex items-center">
          {/* Background video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40 brightness-125 saturate-150"
            src="video/tech-background.mp4"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40" />

          {/* Animated shapes */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          {/* Hero Content */}
          <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-16">
            {/* Left Text */}
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium">
                  Welcome to the Future of Technology
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                Providing What You{" "}
                <span className="bg-gradient-to-r from-[#0071E3] via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Need
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                A tech product company operating in Blockchain, IoT and AI. 
                Born from passion for disruptive technologies, solving real problems 
                with simple, scalable solutions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-[#0071E3] to-cyan-500 text-white font-semibold shadow-2xl shadow-blue-500/40 hover:shadow-blue-500/60 hover:scale-105 transition-all duration-300"
                >
                  Contact us
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </a>
                <a
                  href="#training"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105 font-semibold"
                >
                  Explore Training
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
                <div>
                  <div className="text-3xl font-bold text-white">50+</div>
                  <div className="text-sm text-gray-400 mt-1">Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">3</div>
                  <div className="text-sm text-gray-400 mt-1">Countries</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">100%</div>
                  <div className="text-sm text-gray-400 mt-1">Dedication</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="w-full lg:w-1/2 flex items-center justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
                <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border-2 border-blue-400/60 shadow-2xl">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                    src="video/hero-visual.mp4"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="max-w-7xl mx-auto px-6 py-24 bg-gradient-to-b from-white to-gray-50"
        >
          <div 
            data-animate-id="services-header"
            className={`text-center mb-16 ${isVisible('services-header') ? 'animate-in animate-fade-up' : 'opacity-0'}`}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions powered by cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, idx) => (
              <div
                key={s.title}
                data-animate-id={`service-${idx}`}
                className={`group relative p-8 rounded-3xl border border-gray-200 bg-white hover:bg-gradient-to-br hover:from-white hover:to-gray-50 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ${
                  isVisible(`service-${idx}`) ? `animate-in animate-fade-up delay-${idx > 2 ? 300 : idx * 100}` : 'opacity-0'
                }`}
              >
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className="overflow-hidden rounded-2xl mb-6 shadow-md">
                    <img 
                      src={s.img} 
                      alt={s.title} 
                      className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110" 
                      loading="lazy" 
                    />
                  </div>
                  
                  <h4 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-[#0071E3] transition-colors">
                    {s.title}
                  </h4>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {s.description}
                  </p>

                  <div className="mt-6 flex items-center text-[#0071E3] font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                    Learn more <span className="ml-1">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA SECTION */}
        <section
          id="cta-1"
          className="max-w-7xl mx-auto px-6 py-20"
        >
          <div 
            data-animate-id="cta"
            className={`relative overflow-hidden bg-gradient-to-br from-[#0071E3] via-blue-600 to-cyan-500 rounded-3xl p-12 lg:p-16 shadow-2xl ${
              isVisible('cta') ? 'animate-in animate-fade-up' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTZ2LTZoNnYtNmg2djZ6Ii8+PC9nPjwvZz48L3N2Zz4=')"
            }} />
            
            <div className="relative text-center text-white max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Join Our Community
              </h2>
              <p className="text-lg text-blue-100 mb-8">
                Subscribe to stay updated with the latest trends in AI, Blockchain, and IoT
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 border-0 rounded-full px-6 py-4 text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-lg"
                />
                <button
                  onClick={handleSubscribe}
                  className="px-8 py-4 bg-white text-[#0071E3] rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* INSIGHTS */}
        <section
          id="insights"
          className="max-w-7xl mx-auto px-6 py-20 bg-gray-50"
        >
          <div 
            data-animate-id="insights-header"
            className={`text-center mb-16 ${isVisible('insights-header') ? 'animate-in animate-fade-up' : 'opacity-0'}`}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Industry Insights
            </h2>
            <p className="text-xl text-gray-600">
              Exploring the future of technology
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div 
              data-animate-id="insight-1"
              className={`group ${isVisible('insight-1') ? 'animate-in animate-fade-right' : 'opacity-0'}`}
            >
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="img/ai-banner.jpg"
                  alt="AI"
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <h3 className="text-2xl font-bold mt-6 mb-3 text-gray-900 group-hover:text-[#0071E3] transition-colors">
                AI is Transforming Business
              </h3>
              <p className="text-gray-700 leading-relaxed">
                From intelligent ad serving and chatbots to predictive analytics — 
                AI is becoming the core of innovation, reshaping industries at unprecedented speed.
              </p>
            </div>

            <div 
              data-animate-id="insight-2"
              className={`group ${isVisible('insight-2') ? 'animate-in animate-fade-left' : 'opacity-0'}`}
            >
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="img/dba-banner.jpg"
                  alt="Blockchain"
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <h3 className="text-2xl font-bold mt-6 mb-3 text-gray-900 group-hover:text-[#0071E3] transition-colors">
                Blockchain Disrupting Traceability
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Blockchain technology is revolutionizing food and agriculture by 
                improving transparency, security, and enabling better decision-making across supply chains.
              </p>
            </div>
          </div>
        </section>

        {/* FLOATING BUTTON */}
        <a
          href="#contact"
          className="fixed bottom-8 right-8 z-40 bg-gradient-to-r from-[#0071E3] to-cyan-500 text-white px-6 py-4 rounded-full shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 hover:scale-110 transition-all duration-300 font-semibold flex items-center gap-2"
        >
          <span>💬</span>
          <span className="hidden sm:inline">Get in Touch</span>
        </a>

        {/* FOOTER */}
        <footer className="bg-gradient-to-b from-gray-900 to-black text-white border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <img src="img/zzzz.png" alt="logo" className="h-12 mb-4" />
              <p className="text-gray-400 leading-relaxed text-lg mb-6">
                Building the future with AI, Blockchain & IoT
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
                  <span>𝕏</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
                  <span>in</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
                  <span>f</span>
                </a>
              </div>
            </div>
            
            <div>
              <div className="font-bold text-lg mb-4">Contact</div>
              <p className="text-gray-400">
                <a href="mailto:info@techieamigos.com" className="text-[#0071E3] hover:text-cyan-400 transition">
                  info@techieamigos.com
                </a>
              </p>
            </div>
            
            <div>
              <div className="font-bold text-lg mb-4">Locations</div>
              <ul className="text-gray-400 space-y-2">
                <li className="hover:text-white transition">🇮🇳 India</li>
                <li className="hover:text-white transition">🇺🇸 U.S.A</li>
                <li className="hover:text-white transition">🇬🇧 London</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 text-center py-8 text-gray-500">
            <p>© 2025 Techie Amigos Pvt. Ltd. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
