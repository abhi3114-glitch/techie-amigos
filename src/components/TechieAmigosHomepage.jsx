import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function TechieAmigosHomepage() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 60 });

    const smoothScroll = (e) => {
      if (e.target.tagName === "A" && e.target.getAttribute("href").startsWith("#")) {
        e.preventDefault();
        const targetId = e.target.getAttribute("href").substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          window.scrollTo({ top: target.offsetTop - 60, behavior: "smooth" });
        }
      }
    };
    document.addEventListener("click", smoothScroll);
    return () => document.removeEventListener("click", smoothScroll);
  }, []);

  const services = [
    {
      title: "Technical Consulting",
      img: "img/invsment.png",
      description:
        "Techie Amigos works with organisations to solve complex problems. We help define, design, develop, and deliver tailor-made solutions specific to organisational needs, providing continued support for the products and solutions we build.",
    },
    {
      title: "Mobile Apps",
      img: "img/mob.png",
      description:
        "If you are not engaging your customers through mobile apps, you are losing them. Techie Amigos helps modernize legacy systems for organizations, improving engagement and delivering critical information on the go.",
    },
    {
      title: "Artificial Intelligence",
      img: "img/artificial.png",
      description:
        "We believe AI plays a huge role in transforming organizations. Techie Amigos builds AI-powered products and solutions across various domains to automate processes, enhance growth, and improve decision-making.",
    },
    {
      title: "Blockchain",
      img: "img/blockchan.png",
      description:
        "Techie Amigos helps define your blockchain strategy from pilot to full adoption. Our team assists with training, assessment, and execution of Blockchain strategies for enterprise-level deployments.",
    },
    {
      title: "IoT",
      img: "img/icon-IoT.png",
      description:
        "We help organizations employ IoT technologies to enhance growth, process optimization, and better resource utilization — enabling smarter operations and connected infrastructure.",
    },
  ];

  return (
    <div className="font-sans text-gray-900 bg-white antialiased relative overflow-hidden">
      {/* HEADER */}
      <header className="w-full sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <img src="img/zzzz.png" alt="Techie Amigos" className="h-9" />
            <span className="text-lg font-semibold tracking-tight">Techie Amigos</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700 font-medium">
            {["Home", "WHO WE ARE", "Training", "Products", "Services", "Solutions", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                  className="relative pb-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#0071E3] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform"
                >
                  {item}
                </a>
              )
            )}
            <a
              href="#contact"
              className="px-4 py-2 rounded-md border border-gray-200 bg-[#0071E3]/5 hover:bg-[#0071E3]/10 transition text-sm"
            >
              Get in touch
            </a>
          </nav>

          <div className="md:hidden">
            <button aria-label="open menu" className="p-2 rounded-md border border-gray-200">
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <main id="home" className="overflow-x-hidden relative z-10">
        <section className="relative bg-gradient-to-b from-gray-900 to-gray-800 text-white overflow-hidden">
          {/* Background video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60 brightness-125 saturate-150"
            src="video/tech-background.mp4"
          ></video>

          {/* Soft fade overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.6)_70%,rgba(255,255,255,0)_100%)]"></div>

          {/* Hero Content */}
          <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-28 flex flex-col lg:flex-row items-center gap-12">
            {/* Left Text */}
            <div className="w-full lg:w-6/12 space-y-6" data-aos="fade-up">
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Providing What You Need —{" "}
                <span className="text-[#0071E3] drop-shadow-md">Techie Amigos</span>
              </h1>
              <p className="mt-4 text-gray-300 max-w-xl text-lg leading-relaxed">
                Techie Amigos is a tech product company operating in the technology
                domain of Blockchain, IoT and AI. Formed out of love and passion for
                disruptive technologies, we aim to solve real and complex problems
                with simple, scalable, and economical solutions.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#0071E3] text-white font-medium shadow-lg shadow-blue-500/30 hover:shadow-blue-500/60 transition"
                >
                  Contact us
                </a>
                <a
                  href="#training"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-gray-300 text-white hover:bg-white/10 transition"
                >
                  Training
                </a>
              </div>
            </div>

            {/* Right Video Box */}
            <div className="w-full lg:w-6/12 flex items-center justify-center" data-aos="fade-left">
              <div className="relative w-[380px] h-[380px] rounded-2xl overflow-hidden border-2 border-blue-500/60 shadow-[0_0_25px_rgba(0,113,227,0.5)] hover:shadow-[0_0_40px_rgba(0,113,227,0.8)] transition-all duration-500">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                  src="video/hero-visual.mp4"
                ></video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section
          id="cta-1"
          className="max-w-6xl mx-auto px-6 py-16 bg-white text-center relative z-10 shadow-[0_-20px_40px_rgba(0,0,0,0.1)]"
          data-aos="fade-up"
        >
          <div className="bg-white rounded-2xl p-10 border border-gray-200 shadow-lg hover:shadow-xl transition">
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">Join our community</h2>
            <p className="text-gray-600 mb-6">
              Subscribe to our newsletter to stay updated with the latest trends in AI, Blockchain, and IoT.
            </p>
            <form className="flex justify-center gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                required
              />
              <button
                type="submit"
                className="px-6 py-2 bg-[#0071E3] text-white rounded-md shadow-md hover:brightness-110 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="max-w-6xl mx-auto px-6 py-20 bg-gradient-to-b from-white via-gray-50 to-gray-100"
          data-aos="fade-up"
        >
          <h2 className="text-3xl font-semibold mb-10 text-center text-gray-800">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div
                key={s.title}
                className="p-6 rounded-2xl border border-gray-200 bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition"
              >
                <img src={s.img} alt={s.title} className="w-full rounded-lg" loading="lazy" />
                <h4 className="mt-4 font-semibold text-lg text-gray-800">{s.title}</h4>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* INSIGHTS */}
        <section
          id="insights"
          className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 bg-gray-50"
          data-aos="fade-up"
        >
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
              AI is going to change the way we do business
            </h3>
            <div className="overflow-hidden rounded-lg shadow-md">
              <img
                src="img/ai-banner.jpg"
                alt="AI"
                className="w-full h-72 object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-gray-700 text-sm leading-relaxed">
              AI is reshaping industries rapidly. From intelligent ad serving and chatbots to predictive analytics — AI is becoming
              the core of innovation.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">
              Blockchain is disrupting food traceability
            </h3>
            <div className="overflow-hidden rounded-lg shadow-md">
              <img
                src="img/dba-banner.jpg"
                alt="Blockchain"
                className="w-full h-72 object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-gray-700 text-sm leading-relaxed">
              Blockchain technology is revolutionizing food and agriculture by improving transparency and decision-making.
            </p>
          </div>
        </section>

        {/* FLOATING BUTTON */}
        <button className="fixed bottom-6 right-6 bg-[#0071E3] text-white px-5 py-3 rounded-full shadow-[0_0_20px_rgba(0,113,227,0.6)] hover:shadow-[0_0_35px_rgba(0,113,227,0.8)] hover:scale-105 transition-all duration-300">
          Get in Touch
        </button>

        {/* FOOTER */}
        <footer className="bg-gradient-to-t from-gray-200 via-gray-100 to-gray-50 border-t border-gray-200 mt-10">
          <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <img src="img/zzzz.png" alt="logo" className="h-10" />
              <p className="mt-3 text-gray-700 leading-relaxed">
                Building the future with AI, Blockchain & IoT
              </p>
            </div>
            <div>
              <div className="font-semibold text-gray-800">Contact</div>
              <p className="mt-3 text-gray-700">
                Email:{" "}
                <a href="mailto:info@techieamigos.com" className="text-[#0071E3]">
                  info@techieamigos.com
                </a>
              </p>
            </div>
            <div>
              <div className="font-semibold text-gray-800">Locations</div>
              <ul className="mt-3 text-gray-700 space-y-1">
                <li>India</li>
                <li>U.S.A</li>
                <li>London</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-300 mt-6 text-sm text-gray-600 text-center py-6">
            © 2025 Techie Amigos Pvt. Ltd.
          </div>
        </footer>
      </main>
    </div>
  );
}
