import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import img1 from "../assets/gallery1.png";
import img2 from "../assets/gallery2.png";
import img3 from "../assets/gallery3.png";
import img4 from "../assets/image1.png";
import img5 from "../assets/image2.png";
import img6 from "../assets/image3.png";

const GallerySection = () => {
  const galleryImages = [img1, img2, img3, img4, img5, img6];

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".cafe-gallery",
        start: "top 90%",
        end: "bottom 10%",
        scrub: 1.2,
      },
    });

    tl.fromTo(
      ".gallery-card",
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        ease: "power2.out",
        duration: 1.2,
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      tl.kill();
    };
  }, []);

  return (
    <section className="cafe-gallery min-h-screen bg-[#f9f7f3] py-20 px-6 sm:px-10 md:px-16 lg:px-24 relative overflow-hidden">
      {/* 🔥 Moving Headline Animation */}
      

      {/* Heading */}
      <div className="relative z-10 text-center mb-16">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#1a1614] leading-tight">
          OUR <span className="text-[#c59d5f]">GALLERY</span>
        </h1>
        <p className="text-[#3c3c3c] mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          A peek inside our world of handcrafted coffee, cozy corners, and sweet aromas ☕
        </p>
      </div>

      {/* ✅ Gallery Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto">
        {galleryImages.map((src, index) => (
          <div
            key={index}
            className="gallery-card group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-[#e6dfd4] cursor-pointer"
          >
            {/* Image + Zoom-in + Depth */}
            <div className="relative w-full h-full overflow-hidden">
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="
                  w-full h-full object-cover aspect-[4/3]
                  transform transition-transform duration-[2000ms]
                  ease-[cubic-bezier(0.19,1,0.22,1)]
                  group-hover:scale-110 group-hover:translate-x-[2%] group-hover:translate-y-[2%]
                  group-hover:rotate-[1.5deg]
                "
              />

              {/* Subtle highlight lens inside image */}
              <div
                className="
                  absolute inset-0 
                  bg-gradient-to-tr from-white/10 via-transparent to-black/20
                  opacity-0 group-hover:opacity-70 
                  transition-opacity duration-700 ease-in-out
                "
              ></div>
            </div>

            {/* Overlay Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="
                  text-white text-lg sm:text-xl md:text-2xl font-semibold
                  opacity-0 group-hover:opacity-100
                  transform translate-y-3 group-hover:translate-y-0
                  transition-all duration-500 tracking-widest
                "
              >
                CAFE · MOMENT
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative bottom moving text */}
      
    </section>
  );
};
export default GallerySection;
