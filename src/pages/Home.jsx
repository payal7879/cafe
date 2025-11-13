import React, { useState, useEffect, useCallback, useRef } from 'react';
// Assuming lucide-react is available for icons
import { Menu, X, Instagram, Facebook, Twitter, MapPin, Clock, Phone, Mail, MessageCircle,   } from 'lucide-react';
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import GallerySection from "../components/GallerySection";
import Reservation from "../components/Reservation";
import TestimonialsSection from "../components/TestimonialsSection";
import openimage from "../assets/openimage.png";
import menu2 from '../assets/menu2.jpg';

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


const GetInTouchSection = () => {
  const sectionRef = useRef(null);
  const leftImageRef = useRef(null);
  const rightMapRef = useRef(null);
  const emojiRef = useRef(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const sectionRect = sectionRef.current.getBoundingClientRect();
      const sectionCenter = window.innerHeight / 2;
      const distance = sectionRect.top - sectionCenter;
      const intensity = window.innerWidth < 768 ? 0.15 : 0.3;
      const limitedOffset = Math.max(Math.min(distance * intensity, 100), -100);
      setScrollOffset(limitedOffset);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden"
      style={{ backgroundColor: "#eae7de" }}
    >
      <div ref={sectionRef} className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 items-center justify-items-center text-center md:text-left">

          {/* LEFT — Image */}
          <div className="flex justify-center md:justify-start order-1 md:order-none">
            <div
              ref={leftImageRef}
              className="rounded-lg overflow-hidden shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md transition-transform duration-500 ease-out will-change-transform"
              style={{ transform: `translateY(${scrollOffset}px)` }}
            >
              <img
                src={menu2}
                alt="Iced coffee drink"
                className="object-cover w-full h-full aspect-square"
              />
            </div>
          </div>

          {/* CENTER — Main Info (perfectly centered & balanced) */}
          <div
            className="
              flex flex-col items-center justify-center
              text-center space-y-6 sm:space-y-8
              order-2 md:order-none px-4
            "
          >
            {/* Title + Emoji */}
            <div className="flex flex-col items-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <div
                  ref={emojiRef}
                  className="transition-transform duration-500 ease-out will-change-transform"
                  
                >
                  
                  <MessageCircle className="w-5 h-5 text-gray-900" />
                </div>
                <span className="text-sm tracking-widest text-gray-600 font-medium uppercase">
                  GET IN TOUCH
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
                CATCH US HERE
              </h1>
            </div>

            {/* Contact Number */}
            <div>
              <p className="text-gray-600 text-sm mb-2">
                Call us to book a table or delivery:
              </p>
              <p className="text-3xl sm:text-4xl font-bold text-[#171412] tracking-tight">
                978-789-89699
              </p>
            </div>

            {/* Restaurant Info */}
            <div className="space-y-3 text-sm text-gray-700 max-w-xs sm:max-w-sm">
              <h2 className="font-bold text-sm tracking-widest text-gray-800">
                RESTAURANT INFORMATION
              </h2>
              <div className="space-y-1">
                <p>Address: 6738 Washington Ave. Manchester, USA</p>
                <p>Email: support@gmail.com</p>
                <p>Hours: Mon–Fri: 9:00am–2:00pm • Holidays: Closed</p>
              </div>
            </div>

            {/* Button */}
            <button
              className="bg-black text-white hover:bg-neutral-800 font-semibold px-8 py-3 rounded-lg shadow-md transition-all"
              onClick={() => window.open("https://maps.google.com", "_blank")}
            >
              GET DIRECTION
            </button>
          </div>

          {/* RIGHT — Map */}
          <div className="flex justify-center md:justify-end order-3 md:order-none">
            <div
              ref={rightMapRef}
              className="rounded-lg overflow-hidden shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md transition-transform duration-500 ease-out will-change-transform"
              style={{
                transform: `translateY(${-scrollOffset}px)`,
              }}
            >
              <div className="w-full h-56 sm:h-64 md:h-80 lg:h-96">
                <iframe
                  title="restaurant-map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2957.1234567890!2d-71.456!3d42.456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e37a1b1b1b1b1b%3A0x1234567890abc!2s6738%20Washington%20Ave%2C%20Manchester%2C%20USA!5e0!3m2!1sen!2sus!4v1234567890"
                  width="512px"
                  height="512px"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};



/* Make sure `openimage` is imported or available in scope:
   import openimage from "../assets/your-image.jpg";
*/

const OpeningHours = () => {
  const [scrollY, setScrollY] = useState(0);
  const [vw, setVw] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY || 0);
    const handleResize = () => setVw(window.innerWidth || 1200);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    handleScroll();
    handleResize();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const days = [
    { day: "Monday", hours: "CLOSED", closed: true },
    { day: "Tuesday", hours: "06:00 to 16:00" },
    { day: "Wednesday", hours: "06:00 to 16:00" },
    { day: "Thursday", hours: "06:00 to 16:00" },
    { day: "Friday", hours: "06:00 to 16:00" },
    { day: "Saturday", hours: "06:00 to 16:00" },
    { day: "Sunday", hours: "CLOSED", closed: true },
  ];

  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${openimage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "#261f1c",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#261f1c]/55 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl px-6 py-20 flex flex-col items-center justify-center text-center">
        <h1
          className="text-5xl md:text-7xl font-extrabold text-white tracking-wider drop-shadow-xl select-none mb-12 md:mb-16"
          style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.6)" }}
        >
          OPENING
          <br />
          HOURS
        </h1>

        {/* ✅ Single Row Cards */}
        <div
          className="
            flex flex-nowrap justify-center items-center
            gap-10 sm:gap-12 md:gap-16 lg:gap-18
            overflow-x-auto
            scrollbar-none
            px-4 sm:px-6 md:px-8
          "
        >
          {days.map((dayData, index) => (
            <DayCard
              key={dayData.day}
              day={dayData.day}
              hours={dayData.hours}
              scrollY={scrollY}
              offset={index}
              vw={vw}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// ✅ Floating card (random smooth float)
function DayCard({ day, hours, scrollY, offset, vw }) {
  // each card gets a random float amplitude & speed
  const amplitude =
    vw < 640 ? 10 + offset * 2 : vw < 1024 ? 14 + offset * 3 : 20 + offset * 2;
  const speed = 0.008 + offset * 0.001; // slightly different speed
  const phase = offset * 100; // each card moves out of phase

  const floatOffset = Math.sin((scrollY + phase) * speed) * amplitude;

  return (
    <div
      className={`
        bg-[#f7f7f7] text-[#171412] rounded-2xl
        px-5 py-4 md:px-6 md:py-5
        shadow-lg backdrop-blur-sm border border-[#171412]/10
        transform will-change-transform transition-transform duration-500
        flex flex-col items-center justify-center
        hover:scale-105
        w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px]
        h-[90px] md:h-[100px] lg:h-[110px]
        flex-shrink-0
      `}
      style={{
        transform: `translateY(${floatOffset}px)`,
      }}
    >
      <div className="font-semibold text-sm md:text-base text-center">{day}</div>
      <div
        className={`mt-1 text-xs md:text-sm font-medium text-center ${
          hours === "CLOSED" ? "text-red-500 font-semibold" : "text-[#171412]"
        }`}
      >
        {hours}
      </div>
    </div>
  );
}



export default function Home() {
  return (
    <>
      <HeroSection />
      <GetInTouchSection />
      <AboutSection />
      <OpeningHours />
       <GallerySection />
      <TestimonialsSection />
      <Reservation />
      
    </>
  );
}
