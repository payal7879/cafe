import React, { useEffect, useRef } from "react";
import "../App.css";
import coffeeSplash from "../assets/coffedesign.png";
import hcv from "../assets/hcv.mp4";

const HeroSection = () => {
  const videoRef = useRef(null);
  const introRef = useRef(null);
  const cupRef = useRef(null);
  const headlineRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (!gsap || !ScrollTrigger) {
      console.warn("GSAP or ScrollTrigger not loaded properly");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Entrance animation
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      [videoRef.current, introRef.current],
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    )
      .fromTo(
        cupRef.current,
        { scale: 0.7, opacity: 0, rotation: 5 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 1.2,
          ease: "elastic.out(1, 0.5)",
        },
        "-=0.8"
      )
      .fromTo(
        [headlineRef.current, btnRef.current],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.6"
      );

    // Floating loop (cup)
    gsap.to(cupRef.current, {
      y: -15,
      duration: 4,
      rotation: -3,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    // Scroll-based fade-out
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top+=300",
        scrub: 1.2,
      },
    });

    scrollTl.to(
      [videoRef.current, introRef.current, headlineRef.current, btnRef.current],
      { opacity: 0, yPercent: -10, ease: "none" },
      0
    );
    scrollTl.to(cupRef.current, { scale: 0.7, yPercent: 20, ease: "none" }, 0);

    return () => {
      tl.kill();
      scrollTl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="hero-section relative overflow-hidden bg-white min-h-screen flex items-center">
      {/* Background Title */}
      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 text-center pointer-events-none select-none z-0">
        <h1
    className="
      font-sans font-extrabold text-gray-600 opacity-30
      tracking-[0.15em] [transform:scaleY(2.5)]
      whitespace-nowrap leading-[1]
      text-[clamp(1rem,6vw,7.5rem)]
      max-w-[90vw] text-center
    "
  >
          DE KOFFIESCHENKERIJ
        </h1>
      </div>

      {/* Container Grid */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14 items-center  py-12">
          {/* LEFT — Video & Intro */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 md:translate-x-5 lg:translate-x-14 transition-transform order-3 md:order-1
   ">
            <div
              ref={videoRef}
              className="
                relative aspect-video w-[240px] sm:w-[300px] md:w-[340px] lg:w-[360px]
                rounded-xl overflow-hidden shadow-lg
                /* responsive left shift on md+ and lg+ */
                
              "
            >
              <video
                src={hcv}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div ref={introRef} className="max-w-[380px] ">
              <h4 className="font-bold text-xl md:text-2xl mb-1 ">
                STARTED IN 1996
              </h4>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg">
                Enjoy the aroma, savor the taste, and make yourself at home.
              </p>
            </div>
          </div>

          {/* MIDDLE — Coffee Cup */}
          <div className="flex justify-center items-center order-1 md:order-2 md:translate-y-15 lg:translate-y-23  transition-all duration-500 ">
            <img
  ref={cupRef}
  src={coffeeSplash}
  alt="Coffee splash"
  className="
    object-contain drop-shadow-xl
    w-auto 
    h-[280px] sm:h-[320px] md:h-[700px] lg:h-[780px] xl:h-[840px]
    
  "
/>
          </div>

          {/* RIGHT — Headline & Button */}
          <div
            className="
              flex flex-col items-center md:items-start text-center md:text-left gap-6
              /* move this block a bit lower on md+ and lg+ screens */
              md:mt-8 lg:mt-12 order-2 md:order-3 md:translate-y-30 lg:translate-y-34  transition-all duration-500
            "
          >
            <h1
              ref={headlineRef}
              className="
                text-3xl sm:text-4xl md:text-[42px] lg:text-[52px] xl:text-[64px]
                font-extrabold leading-tight uppercase tracking-tight
              "
            >
              A BREWING <br /> COFFEE SHOP
            </h1>

            <button
              ref={btnRef}
              className="px-6 py-3 bg-black text-white font-semibold rounded-lg hover:bg-neutral-900 transition uppercase tracking-wide text-sm sm:text-base shadow-md"
            >
              Make Your Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;