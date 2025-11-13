import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";

const AboutSection = () => {
  const imagesRef = useRef([]);

  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (!gsap || !ScrollTrigger) {
      console.warn("GSAP or ScrollTrigger not loaded!");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const images = imagesRef.current;

    // Initial states
    gsap.set(images, { scale: 1.4, opacity: 0 });
    gsap.set(images[0], { opacity: 1, scale: 1 });

    // Scroll-based zoom-out transition
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about-section",
        start: "top 70%",
        end: "bottom 80%",
        scrub: true,
      },
    });

    images.forEach((img, i) => {
      if (i < images.length - 1) {
        tl.to(img, { scale: 1, opacity: 0, duration: 1 }, i);
        tl.fromTo(
          images[i + 1],
          { scale: 1.4, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1 },
          i + 0.5
        );
      }
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      className="about-section min-h-screen bg-white flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 md:px-16 lg:px-24 py-20 gap-12 md:gap-20"
    >
      {/* LEFT — Content */}
      <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6">
        <h1 className="text-[#171412] font-extrabold text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight">
          ABOUT&nbsp;US
        </h1>

        <button
          className="inline-flex items-center gap-2 bg-[#171412] text-[#f5f7e7] px-6 py-3 rounded-lg 
          font-medium hover:bg-[#171412] transition-all shadow-md hover:shadow-lg"
        >
          Learn more
          <ArrowUpRight size={18} />
        </button>

        <p className="text-[#171412] text-base sm:text-lg md:text-xl leading-relaxed max-w-md">
          We started with a simple idea: make coffee that feels like home and
          tastes like joy. Everything we serve is handmade, heartfelt, and a
          little unexpected.
          <br /> <br />
          Our passion for crafting unique brews drives everything we do —
          bringing flavor and warmth to your every sip.
        </p>
      </div>

      {/* RIGHT — Normal Flow Image Transition */}
      <div className="flex-1 relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden rounded-2xl shadow-2xl border-4 border-[#171412]">
        {[image1, image2, image3].map((src, index) => (
          <img
            key={index}
            ref={(el) => (imagesRef.current[index] = el)}
            src={src}
            alt={`about-img-${index}`}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
