import React, { useState, useEffect, useRef } from "react";
import { Star } from "lucide-react";
import img1 from "../assets/test1.jpg";
import img2 from "../assets/test2.jpg";
import img3 from "../assets/test3.jpg";

/**
 * TestimonialsSection — responsive, animated, accessible
 * - Uses the review images you provided (paths like "/professional-headshot-man-indoor.jpg")
 * - Autoplay (8s) that pauses on hover/focus
 * - Click avatars or dots to switch reviews; arrow keys work too
 * - Scroll reveal using IntersectionObserver (simple, no GSAP required)
 */

const reviews = [
  {
    id: 1,
    quote:
      "I've happily sampled many coffee blends through the years, but none ever truly rival the bold aromatic flavor and luxuriously velvety finish of these premium organic beans. Each delightful sip feels like pure comforting indulgence.",
    author: "BRIAN MALONE",
    title: "Operations Manager, Cybery Agency",
    rating: 5,
    image: img1,
  },
  {
    id: 2,
    quote:
      "Absolutely exceptional quality! The attention to detail in sourcing these organic beans is evident in every cup. The flavor profile is complex yet smooth, creating the most satisfying coffee experience I've ever had.",
    author: "JAMES RODRIGUEZ",
    title: "Creative Director, Design Studio",
    rating: 5,
    image: img2,
  },
  {
    id: 3,
    quote:
      "These premium beans have completely transformed my morning routine. The rich, full-bodied taste is unmatched, and knowing they're ethically sourced makes every purchase feel meaningful. Highly recommend to any coffee enthusiast!",
    author: "MICHAEL CHEN",
    title: "Founder, Tech Ventures",
    rating: 5,
    image: img3,
  },
];

const placeholder = "https://placehold.co/400x400?text=Profile";

export default function TestimonialsSection() {
  const [selected, setSelected] = useState(reviews[0].id);
  const [isAnimating, setIsAnimating] = useState(false);
  const [lastUpdatedAt, setLastUpdatedAt] = useState(new Date());
  const autoplayRef = useRef(null);
  const containerRef = useRef(null);
  const avatarsRef = useRef([]);
  const hoverRef = useRef(false);
  const headingRef = useRef(null);


  // scroll reveal: add class when section is visible
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0");
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    el.classList.add("opacity-0", "translate-y-6"); // initial
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // autoplay (advance every 8s), pauses on hover/focus
  useEffect(() => {
    const start = () => {
      clearInterval(autoplayRef.current);
      autoplayRef.current = setInterval(() => {
        setSelected((prev) => {
          const idx = reviews.findIndex((r) => r.id === prev);
          const next = (idx + 1) % reviews.length;
          return reviews[next].id;
        });
        setLastUpdatedAt(new Date());
      }, 8000);
    };

    start();
    return () => clearInterval(autoplayRef.current);
  }, []);

  // Pause autoplay when hovering/focusing the testimonial area
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const onEnter = () => {
      hoverRef.current = true;
      clearInterval(autoplayRef.current);
    };
    const onLeave = () => {
      hoverRef.current = false;
      // restart autoplay after small delay
      clearInterval(autoplayRef.current);
      autoplayRef.current = setInterval(() => {
        setSelected((prev) => {
          const idx = reviews.findIndex((r) => r.id === prev);
          const next = (idx + 1) % reviews.length;
          return reviews[next].id;
        });
        setLastUpdatedAt(new Date());
      }, 8000);
    };

    node.addEventListener("mouseenter", onEnter);
    node.addEventListener("mouseleave", onLeave);
    node.addEventListener("focusin", onEnter);
    node.addEventListener("focusout", onLeave);

    return () => {
      node.removeEventListener("mouseenter", onEnter);
      node.removeEventListener("mouseleave", onLeave);
      node.removeEventListener("focusin", onEnter);
      node.removeEventListener("focusout", onLeave);
    };
  }, []);

  // keyboard navigation: left / right
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") {
        setSelected((prev) => {
          const idx = reviews.findIndex((r) => r.id === prev);
          return reviews[(idx + 1) % reviews.length].id;
        });
      } else if (e.key === "ArrowLeft") {
        setSelected((prev) => {
          const idx = reviews.findIndex((r) => r.id === prev);
          return reviews[(idx - 1 + reviews.length) % reviews.length].id;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const current = reviews.find((r) => r.id === selected) || reviews[0];

  // click handler with micro animation
  const handleSelect = (id) => {
    if (id === selected) return;
    setIsAnimating(true);
    // micro delay for crossfade
    setTimeout(() => {
      setSelected(id);
      setLastUpdatedAt(new Date());
    }, 160);
    setTimeout(() => setIsAnimating(false), 420);
  };

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-[#171412] flex items-center justify-center px-6 py-12 transition-all duration-700"
      aria-labelledby="testimonials-heading"
    >
      <div className="w-full max-w-6xl space-y-10">
        {/* header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="text-amber-500">⭐</div>
            <span className="text-sm font-semibold tracking-widest text-amber-300">
              USER REVIEWS
            </span>
          </div>

          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight"
          >
            12K+ HAPPY USERS SAY
          </h2>

          <p className="mt-4 text-sm sm:text-base text-amber-200 max-w-2xl mx-auto">
            Real feedback from people who live for good coffee and cozy spaces.
          </p>
        </div>

        {/* content: card + avatars/dots */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* testimonial card */}
          <article
            className={`flex-1 bg-amber-100/10 rounded-xl p-6 md:p-8 lg:p-10 min-h-[260px] transition-all duration-400 transform ${
              isAnimating ? "opacity-60 scale-[0.995]" : "opacity-100 scale-100"
            }`}
            role="region"
            aria-live="polite"
          >
            <blockquote
              className={`text-white/95 text-base sm:text-lg lg:text-[1.05rem] leading-relaxed italic transition-opacity duration-300 ${
                isAnimating ? "opacity-0" : "opacity-100"
              }`}
            >
              “{current.quote}”
            </blockquote>

            <footer className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between flex-col sm:flex-row gap-4">
              <div>
                <div className="font-semibold text-white uppercase tracking-wide">
                  {current.author}
                </div>
                <div className="text-sm text-amber-200">{current.title}</div>

                <div className="flex items-center gap-1 mt-2">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-amber-400 stroke-amber-400"
                    />
                  ))}
                </div>
              </div>

              <div className="text-xs text-amber-300/80">
                Updated{" "}
                {Math.floor((new Date().getTime() - lastUpdatedAt.getTime()) / 1000)}
                s ago
              </div>
            </footer>
          </article>

          {/* avatars + dots: right column on desktop, horizontal strip on mobile */}
          <aside className="w-full lg:w-[260px] flex flex-col items-center lg:items-start gap-6">
            {/* mobile horizontal avatar strip */}
            <div className="w-full lg:hidden flex gap-4 overflow-x-auto py-1 px-1">
              {reviews.map((r, idx) => (
                <button
                  key={r.id}
                  onClick={() => handleSelect(r.id)}
                  className={`flex-none rounded-lg overflow-hidden ring-0 transition transform duration-300 ${
                    selected === r.id
                      ? "ring-2 ring-amber-500 scale-105 shadow-lg"
                      : "hover:scale-[1.03] hover:shadow-md"
                  }`}
                  aria-label={`View review by ${r.author}`}
                >
                  <img
                    src={r.image || placeholder}
                    alt={r.author}
                    className="w-20 h-20 object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>

            {/* desktop avatar column */}
            <div className="hidden lg:flex flex-col gap-4 w-full">
              {reviews.map((r, idx) => (
                <button
                  key={r.id}
                  onClick={() => handleSelect(r.id)}
                  ref={(el) => (avatarsRef.current[idx] = el)}
                  className={`flex items-center gap-3 w-full text-left rounded-lg p-2 transition-transform duration-200 ${
                    selected === r.id
                      ? "bg-white/6 ring-2 ring-amber-500 scale-102 shadow-md"
                      : "hover:bg-white/3"
                  }`}
                  aria-pressed={selected === r.id}
                >
                  <img
                    src={r.image || placeholder}
                    alt={r.author}
                    className="w-14 h-14 rounded-md object-cover flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">
                      {r.author}
                    </div>
                    <div className="text-xs text-amber-200/90">{r.title}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* pagination dots (desktop + mobile) */}
            <div className="flex items-center gap-3 mt-2">
              {reviews.map((r) => (
                <button
                  key={r.id}
                  onClick={() => handleSelect(r.id)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    selected === r.id ? "bg-amber-400 w-8 rounded-full" : "bg-white/30"
                  }`}
                  aria-label={`Go to ${r.author} review`}
                />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
