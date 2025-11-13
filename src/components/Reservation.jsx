import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import orderImage from "../assets/menu1.jpg";

gsap.registerPlugin(ScrollTrigger);

const Reservation = () => {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left content animation (fade + slide from left)
      gsap.from(leftRef.current, {
        x: -80,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 50%",
          scrub: 1.2,
        },
      });

      // Right form animation (fade + slide from right)
      gsap.from(rightRef.current, {
        x: 80,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 50%",
          scrub: 1.2,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f9f7f3] py-20 sm:py-24 md:py-28 overflow-hidden"
    >
      <div
        className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-24 
        grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center"
      >
        {/* ✅ LEFT CONTENT (animated) */}
        <div ref={leftRef} className="flex flex-col justify-between space-y-10">
          {/* Label */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-7 h-7 rounded-full bg-[#d8c9b5] flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#806c56"
                viewBox="0 0 24 24"
                className="w-3 h-3"
              >
                <path d="M12 3C9.79 3 7.65 3.79 6 5.1C6.34 7.44 7.62 10.2 10 12C12.38 13.8 15.14 15.08 17.5 15.42C18.8 13.77 19.58 11.63 19.58 9.41C19.58 6.32 16.86 3 12 3Z" />
              </svg>
            </div>
            <span className="uppercase text-sm text-gray-600 font-semibold tracking-wide">
              ORDER YOUR COFFEE
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#1a1614] leading-tight mb-6">
            MAKE YOUR ORDER
            <br />
            FROM HERE
          </h2>

          {/* Description */}
          <p className="text-[#5c5246] mb-6 max-w-md text-base sm:text-lg leading-relaxed">
            Choose your favorite brew, add your special requests, and place your order with a single click. 
            Crafted fresh, delivered with love ☕
          </p>

          {/* Image */}
          <div className="relative">
            <img
              src={orderImage}
              alt="Coffee cup and beans"
              className="w-72 sm:w-80 md:w-96 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
            />
            {/* subtle reflection effect */}
            
          </div>
        </div>

        {/* ✅ RIGHT FORM CARD (animated) */}
        <div
          ref={rightRef}
          className="bg-[#eae5dc] rounded-2xl p-8 sm:p-10 shadow-lg backdrop-blur-sm border border-[#d8c9b5]/40"
        >
          <form className="space-y-6">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  placeholder="Enter here"
                  className="w-full px-4 py-3 rounded-md bg-white border border-transparent focus:ring-2 focus:ring-[#b8a289] outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  placeholder="Enter here"
                  className="w-full px-4 py-3 rounded-md bg-white border border-transparent focus:ring-2 focus:ring-[#b8a289] outline-none transition-all"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  TYPE OF COFFEE
                </label>
                <select className="w-full px-4 py-3 rounded-md bg-white border border-transparent focus:ring-2 focus:ring-[#b8a289] outline-none transition-all">
                  <option>Latte</option>
                  <option>Espresso</option>
                  <option>Cappuccino</option>
                  <option>Americano</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  HOW MANY CUP?
                </label>
                <input
                  type="number"
                  placeholder="Enter here"
                  min="1"
                  className="w-full px-4 py-3 rounded-md bg-white border border-transparent focus:ring-2 focus:ring-[#b8a289] outline-none transition-all"
                />
              </div>
            </div>

            {/* Row 3 */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                EXTRA NEED
              </label>
              <textarea
                rows={5}
                placeholder="Enter here"
                className="w-full px-4 py-3 rounded-md bg-white border border-transparent focus:ring-2 focus:ring-[#b8a289] outline-none transition-all"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#171412] text-white text-sm sm:text-base font-semibold py-4 rounded-md hover:bg-[#2a221d] transition-all duration-300 tracking-wide shadow-md hover:shadow-lg"
            >
              MAKE ORDER DONE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Reservation;