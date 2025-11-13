
import './App.css';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Facebook, Twitter, Linkedin, Youtube } from "lucide-react";

import { Routes, Route, Link } from 'react-router-dom';
import logo from "./assets/logo.png";



// ✅ Import Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";
const CAFE_NAME = "The Artisan Bean";
const LOGO_TEXT = "Artisan Bean";
const PHONE_NUMBER = "+1 (555) 123-4567";
const EMAIL = "hello@artisanbean.com";
const useAnimateOnScroll = (threshold = 0.2) => {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsIntersecting(true);
                    // Optionally unobserve after first intersection for one-time animations
                    observer.unobserve(entry.target);
                }
            },
            { threshold }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ref, threshold]);

    // Returns a ref and an animation class string
    return [ref, isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10', isIntersecting];

};

// =======================================
// 🔹 Header Component (with Router Links)
// =======================================
const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMenuDropdownOpen, setIsMenuDropdownOpen] = useState(false);
  const [activePage, setActivePage] = useState('Home');

  const Logo = () => (
    <div className="flex items-center space-x-1">
      <img src={logo} alt="Mochar Logo" className="w-17 h-15 object-contain" />
    </div>
  );

  // ✅ Top-level NavItem (uses <Link>)
  const NavItem = ({ children, pageName, to }) => {
    const isActive = activePage === pageName;
    const baseClasses =
      "font-medium transition duration-300 py-2 px-4 uppercase text-sm tracking-wide rounded-lg";
    const hoverClasses = "hover:bg-amber-100/50 hover:text-amber-800";
    const activeClasses = isActive
      ? "bg-amber-100/70 text-amber-800"
      : "text-gray-600";

    return (
      <Link
        to={to}
        onClick={() => {
          setActivePage(pageName);
          setIsMobileMenuOpen(false);
        }}
        className={`${baseClasses} ${hoverClasses} ${activeClasses}`}
      >
        {children}
      </Link>
    );
  };

  // ✅ Dropdown links
  const DropdownItem = ({ children, pageName }) => {
    const isActive = activePage === pageName;
    const activeClasses = isActive
      ? "bg-amber-100/70 text-amber-800"
      : "text-gray-700 hover:bg-amber-50 hover:text-amber-800";

    return (
      <button
        onClick={() => {
          setActivePage(pageName);
          setIsMenuDropdownOpen(false);
          setIsMobileMenuOpen(false);
        }}
        className={`block w-full text-left px-4 py-2 text-sm rounded-lg transition-colors ${activeClasses}`}
      >
        {children}
      </button>
    );
  };

  return (
    <header className="fixed top-0 left-0 w-full z-30 bg-white/90 backdrop-blur-sm ">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2">
          <NavItem pageName="Home" to="/">Home</NavItem>
          <NavItem pageName="About" to="/about">About</NavItem>

          {/* Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsMenuDropdownOpen(!isMenuDropdownOpen)}
              className={`flex items-center font-medium transition duration-300 py-2 px-4 uppercase text-sm tracking-wide rounded-lg 
                ${activePage.includes('Menu') ? 'bg-amber-100/70 text-amber-800' : 'text-gray-600'} 
                hover:bg-amber-100/50 hover:text-amber-800`}
            >
              Menu
              <svg
                className={`ml-1 w-4 h-4 transition-transform duration-200 ${
                  isMenuDropdownOpen ? 'rotate-180' : ''
                }`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {isMenuDropdownOpen && (
              <div className="absolute top-full mt-2 w-40 rounded-lg shadow-xl bg-white ring-1 ring-gray-100 py-1 z-40">
                <DropdownItem pageName="Drinks">Drinks</DropdownItem>
                <DropdownItem pageName="Food">Food</DropdownItem>
                <DropdownItem pageName="Community">Community</DropdownItem>
                <DropdownItem pageName="Profile">Profile</DropdownItem>
                <DropdownItem pageName="Orders">Orders</DropdownItem>
              </div>
            )}
          </div>

          <NavItem pageName="Contact" to="/contact">Contact</NavItem>
        </nav>

        {/* CTA Button */}
        <button className="hidden lg:block px-6 py-2 bg-gray-900 text-white font-medium uppercase text-sm rounded-lg hover:bg-amber-800 transition duration-300 shadow-md">
          Get Offer
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-gray-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <svg
              className="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden pb-4 transition-all duration-300 bg-white border-t border-gray-100">
          <div className="flex flex-col space-y-2 px-6">
            <NavItem pageName="Home" to="/">Home</NavItem>
            <NavItem pageName="About" to="/about">About</NavItem>
            <NavItem pageName="Menu" to="/menu">Menu</NavItem>
            <NavItem pageName="Contact" to="/contact">Contact</NavItem>
            <button className="mt-4 px-6 py-2 bg-gray-900 text-white font-medium uppercase text-sm rounded-lg hover:bg-amber-800 transition duration-300 shadow-md">
              Get Offer
            </button>
          </div>
        </div>
      )}
    </header>
  
  );
};


// ☕ apni image import yahan (background texture ya café interior)



const Footer = () => {
  const sectionRef = useRef(null);
  const logoRef = useRef(null);
  const columnsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 🌟 Logo animation
      gsap.from(logoRef.current, {
        opacity: 0,
        y: 50,
        scale: 0.9,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: logoRef.current,
          start: "top 85%",
        },
      });

      // 🌟 Columns animation
      gsap.from(columnsRef.current, {
        opacity: 0,
        y: 40,
        stagger: 0.25,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative min-h-95vh bg-[#0f0d0b] text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 sm:px-10 lg:px-16 py-16">
        {/* 🌟 Logo */}
        <h1
          ref={logoRef}
          className="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-widest text-[#c9a97a] mb-16"
        >
          DE KOFFIESCHENKERIJ
        </h1>

        {/* 🧭 Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-6xl">
          {/* 1️⃣ We Are Here */}
          <div ref={(el) => (columnsRef.current[0] = el)}>
            <h2 className="text-lg font-semibold mb-4 text-center text-[#e8dcc8] tracking-wide">
              WE ARE HERE
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#a08660] to-transparent mx-auto mb-6"></div>

            <div className="text-center text-sm text-zinc-300 space-y-3">
              <p className="font-semibold text-white">LOCATION:</p>
              <p>6738 Washington Ave.</p>
              <p>Manchester, Kentucky 748933, USA</p>

              <div className="pt-4">
                <p className="font-semibold text-white">BOOK A TABLE:</p>
                <p className="hover:text-[#c9a97a] cursor-pointer transition-colors">
                  info@mochar.com
                </p>
                <p className="hover:text-[#c9a97a] cursor-pointer transition-colors">
                  7829-3789-297
                </p>
              </div>
            </div>
          </div>

          {/* 2️⃣ About Us */}
          <div
            ref={(el) => (columnsRef.current[1] = el)}
            className="text-center"
          >
            <h2 className="text-lg font-semibold mb-4 text-[#e8dcc8] tracking-wide">
              ABOUT US
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#a08660] to-transparent mx-auto mb-6"></div>

            <p className="text-sm text-zinc-300 leading-relaxed max-w-xs mx-auto mb-8">
              Join us for weekly live music nights, poetry readings, and special
              tasting events. Because coffee is best enjoyed with good company.
            </p>

            {/* Social Icons */}
            <div className="flex justify-center gap-6">
              {[Facebook, Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-zinc-400 hover:text-[#c9a97a] transition-all duration-300 hover:scale-125"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* 3️⃣ Opening Time */}
          <div ref={(el) => (columnsRef.current[2] = el)}>
            <h2 className="text-lg font-semibold mb-4 text-center text-[#e8dcc8] tracking-wide">
              OPENING TIME
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#a08660] to-transparent mx-auto mb-6"></div>

            <div className="space-y-3 text-sm text-center text-zinc-300">
              <p>
                Monday - Friday:{" "}
                <span className="text-zinc-400">9:00 am - 22:00 pm</span>
              </p>
              <p>
                Saturday:{" "}
                <span className="text-zinc-400">10:00 am - 23:00 pm</span>
              </p>
              <p>
                Sunday:{" "}
                <span className="text-zinc-400">5:00 pm - 23:00 pm</span>
              </p>
              <p className="pt-3 border-t border-zinc-800">
                Holidays: <span className="text-zinc-400">Closed</span>
              </p>
              <p>
                Happy Hours:{" "}
                <span className="text-zinc-400">18:00 pm - 20:00 pm</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🧡 Bottom Bar */}
      <div className="relative z-10 border-t border-zinc-800 py-6 text-center text-zinc-500 text-xs">
        <p>
          © 2025 <span className="text-zinc-300">DE KOFFIESCHENKERIJ</span> — Crafted with ☕
          by{" "}
          <span className="text-[#c9a97a] hover:underline cursor-pointer">
            Payal
          </span>
        </p>
      </div>
    </footer>
  );
};





// =========================
// 🔹 APP WITH ROUTING
// =========================
export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Common Header */}
      <Header />
      

      {/* Dynamic Pages */}
      <main className="pt-24 flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      < Footer />

      

    </div>
  );
}
