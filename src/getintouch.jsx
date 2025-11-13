"use client"

import { MessageCircle } from "lucide-react"
import { useEffect, useRef } from "react"

export default function touch() {
  const bgTextRef = useRef(null)
  const sectionRef = useRef(null)
  const leftImageRef = useRef(null)
  const rightMapRef = useRef(null)
  const emojiRef = useRef(null)
  const headerRef = useRef(null)
  const titleRef = useRef(null)
  const infoRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    const gsap = window.gsap
    const ScrollTrigger = window.ScrollTrigger

    if (!gsap || !ScrollTrigger) {
      console.warn("GSAP or ScrollTrigger not loaded properly")
      return
    }

    gsap.registerPlugin(ScrollTrigger)

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    tl.fromTo(bgTextRef.current, { y: 120, opacity: 0 }, { y: 0, opacity: 0.1, duration: 1.2 })
      .fromTo(headerRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=0.6")
      .fromTo(titleRef.current, { scale: 1.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 1 }, "-=0.7")
      .fromTo(
        [leftImageRef.current, rightMapRef.current],
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1.2 },
        "-=0.8",
      )
      .fromTo([infoRef.current, buttonRef.current], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 }, "-=0.7")

    gsap.to(emojiRef.current, {
      y: -15,
      rotation: -3,
      duration: 4,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
    })

    const heroEl = sectionRef.current

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: heroEl,
        start: "top top",
        end: "bottom top+=400",
        scrub: 1,
      },
    })

    // All content fades & moves up together
    scrollTl.to(
      [headerRef.current, titleRef.current, infoRef.current, buttonRef.current],
      { opacity: 0, yPercent: -40, ease: "none" },
      0,
    )

    // Left image floats down on scroll up
    scrollTl.to(leftImageRef.current, { yPercent: 40, ease: "none" }, 0)

    // Right map floats up on scroll up (reverse animation)
    scrollTl.to(rightMapRef.current, { yPercent: -40, ease: "none" }, 0)

    // Emoji moves with scroll
    scrollTl.to(emojiRef.current, { yPercent: 50, ease: "none" }, 0)

    return () => {
      tl.kill()
      scrollTl.kill()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 py-12">
      {/* Background Text */}
      <div
        ref={bgTextRef}
        className="absolute top-[20%] left-1/2 -translate-x-1/2 select-none pointer-events-none z-0 text-center"
      >
        <span className="font-sans text-[40vw] sm:text-[21vw] md:text-[13vw] lg:text-[9vw] xl:text-[6vw] font-extrabold tracking-[0.18em] text-gray-700 [transform:scaleY(1.9)] origin-center leading-none block">
          CONTACT US
        </span>
      </div>

      <section ref={sectionRef} className="w-full max-w-6xl relative overflow-hidden z-20">
        {/* Header with Icon */}
        <div ref={headerRef} className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div ref={emojiRef} className="transition-transform duration-500">
              <MessageCircle className="w-5 h-5 text-amber-600" />
            </div>
            <span className="text-sm tracking-widest text-gray-300 font-medium">GET IN TOUCH</span>
          </div>
        </div>

        <h1 ref={titleRef} className="text-5xl md:text-6xl font-bold text-white mb-16 text-center">
          CATCH US HERE
        </h1>

        {/* Main Content Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          {/* Left Column - Coffee Cup Image */}
          <div className="flex justify-center">
            <div ref={leftImageRef} className="rounded-lg overflow-hidden shadow-2xl w-full max-w-xs">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20090945-4yKrdfbAT6bLLSnBEpZdHC5V1NpbN0.png"
                alt="Iced coffee drink"
                className="w-full h-auto object-cover aspect-square"
              />
            </div>
          </div>

          {/* Center Column - Contact Information */}
          <div ref={infoRef} className="text-center space-y-8">
            {/* Phone Number Section */}
            <div>
              <p className="text-gray-400 text-sm mb-3">Call us book a table & delivery:</p>
              <p className="text-4xl font-bold text-amber-600 tracking-tight">978-789-89699</p>
            </div>

            {/* Restaurant Info Section */}
            <div className="space-y-4">
              <h2 className="text-white font-bold text-sm tracking-widest">INFORMATION RESTAURANT:</h2>
              <div className="space-y-2 text-sm text-gray-300">
                <p>Address: 6738 Washington Ave. Manchester, USA</p>
                <p>Mail: support@gmail.com</p>
                <p>Opening Hour: Mon - Fri : 9:00am - 2:00pm, Holidays : Close</p>
              </div>
            </div>

            {/* Get Direction Button */}
            <button
              ref={buttonRef}
              className="bg-white text-black hover:bg-gray-100 font-bold px-8 py-6 rounded-lg transition-colors"
              onClick={() => window.open("https://maps.google.com", "_blank")}
            >
              GET DIRECTION
            </button>
          </div>

          {/* Right Column - Google Map */}
          <div className="flex justify-center">
            <div ref={rightMapRef} className="rounded-lg overflow-hidden shadow-2xl w-full max-w-xs h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2957.1234567890!2d-71.456!3d42.456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e37a1b1b1b1b1b%3A0x1234567890abc!2s6738%20Washington%20Ave%2C%20Manchester%2C%20USA!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
