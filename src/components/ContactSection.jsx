import React, { useState, useEffect, useCallback, useRef } from 'react';
// Assuming lucide-react is available for icons
import { Menu, X, Instagram, Facebook, Twitter, MapPin, Clock, Phone, Mail, ArrowUpRight } from 'lucide-react';
const CAFE_NAME = "The Artisan Bean";
const LOGO_TEXT = "Artisan Bean";
const PHONE_NUMBER = "+1 (555) 123-4567";
const EMAIL = "hello@artisanbean.com";

const PrimaryButton = ({ children, href = "#" }) => (
    <a href={href} className="
        inline-block py-4 px-8 text-lg font-semibold uppercase tracking-wider 
        bg-accent text-white rounded-lg border-2 border-accent transition duration-300
        hover:bg-accent-dark hover:scale-[1.03] hover:shadow-xl active:scale-[0.98]
        shadow-lg
    ">
        {children}
    </a>
);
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


const ContactSection = () => {
   return (
    <section className="min-h-screen bg-[#794c39] flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 ">
      {/* Left Content */}
      <div className="flex-1 mb-12 md:mb-0">
        <h1 className="text-[#0a3a25] font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-tight mb-8">
          ABOUT US
        </h1>

        <button className="inline-flex items-center gap-2 bg-[#0a3a25] text-[#f5f7e7] px-5 py-2.5 rounded-lg font-medium hover:bg-[#094d30] transition-all mb-8">
          Learn more
          <ArrowUpRight size={18} />
        </button>

        <p className="text-[#0a3a25] text-lg leading-relaxed max-w-xl">
          We started with a simple idea: make coffee that feels like home and tastes like joy.
          Everything we serve is handmade, heartfelt, and a little unexpected.
        </p>
      </div>

      {/* Right Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-[#0a3a25] max-w-md">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20120855-fLHEefENz0Xlt8fW9qUmJLoNNXD0oT.png"
            alt="Barista making coffee"
            className="object-cover w-full h-full"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;