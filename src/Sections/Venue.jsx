import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";

import { MapPin, Sparkles, Clock } from "lucide-react";
import reception from "../assets/Images/reception.jpg";

const SPARKLE_COLORS = [
  "#D6BF87",
  "#F3D078",
  "#9EC4C0",
  "#E5EFEB",
  "#7FA6A2",
];

function seededRandom(seed) {
  const x = Math.sin(seed * 9999.13) * 10000;
  return x - Math.floor(x);
}

export default function Venues() {
  const [sparkles, setSparkles] = useState([]);

  const sectionRef = useRef(null);

  const receptionData = {
    date: "19 December 2026",
    heading: "The Reception",
    name: "Param Prime Hills",
    city: "Evening Celebration • 7:30 PM Onwards",
    photoSrc: reception,
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Param+Prime+Hills",
  };

  // Google Fonts
  useEffect(() => {
    const fontId = "wedding-glitter-fonts";

    if (!document.getElementById(fontId)) {
      const link = document.createElement("link");

      link.id = fontId;
      link.rel = "stylesheet";

      link.href =
        "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap";

      document.head.appendChild(link);
    }
  }, []);

  // Teal & Champagne Gold Background Glitter
  const glitterParticles = useMemo(() => {
    return Array.from({ length: 160 }, (_, i) => {
      const r1 = seededRandom(i + 17);
      const r2 = seededRandom(i + 113);
      const r3 = seededRandom(i + 227);
      const r4 = seededRandom(i + 331);
      const r5 = seededRandom(i + 449);

      return {
        id: i,
        x: r1 * 100,
        y: r2 * 100,
        size: 1 + r3 * 3,
        isStar: r4 > 0.86,
        color:
          r5 > 0.85
            ? "#D6BF87"
            : r5 > 0.45
            ? "#9EC4C0"
            : "#5E8F8B",
        opacity: 0.2 + r3 * 0.45,
        duration: 2 + r4 * 3,
        delay: r5 * 4,
      };
    });
  }, []);

  // Scroll Based Reveal Animation
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(
      "[data-venue-reveal]"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("venue-visible");

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Button Sparkle Effect
  const spawnSparkles = useCallback((count = 20) => {
    const burst = Array.from({ length: count }, (_, idx) => {
      const angle =
        (Math.PI * 2 * idx) / count +
        (Math.random() - 0.5) * 0.45;

      const distance = 36 + Math.random() * 48;

      return {
        id: `${Date.now()}-${idx}-${Math.random()}`,
        tx: `${Math.cos(angle) * distance}px`,
        ty: `${Math.sin(angle) * distance - 14}px`,
        size: 4 + Math.random() * 5,
        color:
          SPARKLE_COLORS[
            Math.floor(Math.random() * SPARKLE_COLORS.length)
          ],
        delay: `${Math.random() * 90}ms`,
      };
    });

    setSparkles((prev) => [...prev.slice(-28), ...burst]);
  }, []);

  useEffect(() => {
    if (!sparkles.length) return;

    const timer = setTimeout(() => {
      setSparkles([]);
    }, 850);

    return () => clearTimeout(timer);
  }, [sparkles]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-between px-6 py-12 sm:py-16 select-none bg-[#091717]"
    >
      <style>{`

        /* General Scroll Reveal */

        [data-venue-reveal] {
          opacity: 0;
          transform: translateY(35px);
          filter: blur(5px);

          transition:
            opacity 1.2s cubic-bezier(0.22, 1, 0.36, 1),
            transform 1.2s cubic-bezier(0.22, 1, 0.36, 1),
            filter 1.2s ease;

          transition-delay: var(--venue-delay, 0ms);
        }

        [data-venue-reveal].venue-visible {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        /* Cinematic Background Photo */

        [data-venue-reveal="background"] {
          opacity: 0;
          transform: scale(1.12);
          filter: none;

          transition:
            opacity 1.8s ease,
            transform 2.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        [data-venue-reveal="background"].venue-visible {
          opacity: 1;
          transform: scale(1);
        }

        /* Golden Frame Reveal */

        [data-venue-reveal="frame"] {
          transform: scale(0.96);
          filter: none;
        }

        [data-venue-reveal="frame"].venue-visible {
          transform: scale(1);
        }

        /* Date Animation */

        [data-venue-reveal="date"] {
          transform: translateY(-25px);
        }

        [data-venue-reveal="date"].venue-visible {
          transform: translateY(0);
        }

        /* Reception Heading Animation */

        [data-venue-reveal="heading"] {
          transform: translateY(-20px);
        }

        [data-venue-reveal="heading"].venue-visible {
          transform: translateY(0);
        }

        /* Location Button Animation */

        [data-venue-reveal="button"] {
          transform: translateY(20px) scale(0.85);
        }

        [data-venue-reveal="button"].venue-visible {
          transform: translateY(0) scale(1);
        }

        /* Background Glitter Animation */

        @keyframes venueGlitterTwinkle {
          0%, 100% {
            opacity: 0.15;
            transform: scale(0.8);
          }

          50% {
            opacity: 0.7;
            transform: scale(1.2);
          }
        }

        .venue-glitter {
          animation-name: venueGlitterTwinkle;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        /* Button Sparkle Burst */

        @keyframes buttonSparkleBurst {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%)
              scale(0.3) rotate(0deg);
          }

          65% {
            opacity: 1;
          }

          100% {
            opacity: 0;
            transform: translate(
              calc(-50% + var(--tx)),
              calc(-50% + var(--ty))
            ) scale(1.25) rotate(135deg);
          }
        }

        .animate-sparkle-burst {
          animation: buttonSparkleBurst 760ms
            cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* Reduced Motion Accessibility */

        @media (prefers-reduced-motion: reduce) {
          [data-venue-reveal] {
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
            transition: none !important;
          }

          .animate-sparkle-burst {
            animation: none;
            opacity: 0;
          }

          .venue-glitter {
            animation: none;
          }
        }

      `}</style>

      {/* 01 — Cinematic Background Photograph */}

      <img
        data-venue-reveal="background"
        src={receptionData.photoSrc}
        alt={receptionData.name}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* 02 — Dark Teal Gradient Overlay */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(
              180deg,
              rgba(9, 23, 23, 0.94) 0%,
              rgba(15, 42, 41, 0.68) 20%,
              rgba(21, 51, 50, 0.28) 42%,
              rgba(21, 51, 50, 0.38) 60%,
              rgba(9, 23, 23, 0.85) 85%,
              rgba(9, 23, 23, 0.98) 100%
            )
          `,
        }}
      />

      {/* 03 — Teal Mist Effect */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse at center,
              rgba(94, 143, 139, 0.16) 0%,
              rgba(21, 51, 50, 0.08) 45%,
              rgba(9, 23, 23, 0.45) 100%
            )
          `,
        }}
      />

      {/* 04 — Background Glitter Particles */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        {glitterParticles.map((particle) => (
          <div
            key={particle.id}
            className="absolute"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              opacity: particle.opacity,
            }}
          >
            {particle.isStar ? (
              <svg
                viewBox="0 0 24 24"
                fill={particle.color}
                className="venue-glitter"
                style={{
                  width: particle.size * 2,
                  height: particle.size * 2,
                  animationDuration: `${particle.duration}s`,
                  animationDelay: `${particle.delay}s`,
                  filter: `drop-shadow(0 0 3px ${particle.color})`,
                }}
              >
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            ) : (
              <span
                className="venue-glitter block rounded-full"
                style={{
                  width: particle.size,
                  height: particle.size,
                  background: particle.color,
                  animationDuration: `${particle.duration}s`,
                  animationDelay: `${particle.delay}s`,
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* 05 — Champagne Gold Outer Frame */}

      <div
        data-venue-reveal="frame"
        style={{ "--venue-delay": "200ms" }}
        className="pointer-events-none absolute z-[2] inset-3 sm:inset-5 rounded-[24px] border border-[#D6BF87]/45"
      />

      {/* Top Heading Section */}

      <div className="relative z-10 flex flex-col items-center text-center mt-2 sm:mt-4">

        {/* Reception Date */}

        <div
          data-venue-reveal="date"
          className="text-sm sm:text-lg font-semibold tracking-[0.2em] uppercase text-[#D6BF87] mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
          style={{
            fontFamily: "'Cinzel', serif",
            "--venue-delay": "350ms",
          }}
        >
          {receptionData.date}
        </div>

        {/* The Reception Heading */}

        <h1
          data-venue-reveal="heading"
          className="text-[30px] sm:text-5xl font-semibold tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#E5EFEB] drop-shadow-[0_4px_18px_rgba(9,23,23,0.95)]"
          style={{
            fontFamily: "'Cinzel', serif",
            "--venue-delay": "600ms",
          }}
        >
          {receptionData.heading}
        </h1>

        {/* Decorative Golden Divider */}

        <div
          data-venue-reveal="divider"
          style={{ "--venue-delay": "800ms" }}
          className="flex items-center justify-center gap-3 mt-4"
        >
          <div className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#D6BF87]" />

          <Sparkles className="w-4 h-4 text-[#D6BF87]" />

          <div className="w-12 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#D6BF87]" />
        </div>

      </div>

      {/* Bottom Venue Details */}

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto mb-2 sm:mb-4">

        {/* Venue Name */}

        <h2
          data-venue-reveal="name"
          className="text-[46px] sm:text-6xl md:text-7xl text-[#E5EFEB] drop-shadow-[0_4px_18px_rgba(9,23,23,0.95)] leading-tight"
          style={{
            fontFamily: "'Great Vibes', cursive",
            textTransform: "none",
            "--venue-delay": "300ms",
          }}
        >
          {receptionData.name}
        </h2>

        {/* Reception Timing */}

        <p
          data-venue-reveal="timing"
          className="mt-4 inline-flex items-center justify-center gap-2 text-[10px] sm:text-sm tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#D6BF87] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
          style={{
            fontFamily: "'Cinzel', serif",
            "--venue-delay": "550ms",
          }}
        >
          <Clock className="w-4 h-4 shrink-0 text-[#D6BF87]" />

          <span>{receptionData.city}</span>
        </p>

        {/* Get Location Button */}

        <div
          data-venue-reveal="button"
          style={{ "--venue-delay": "800ms" }}
          className="relative mt-8 flex items-center justify-center"
        >

          {/* Button Sparkles */}

          <div className="pointer-events-none absolute inset-0 overflow-visible">

            {sparkles.map((sp) => (
              <span
                key={sp.id}
                className="animate-sparkle-burst absolute left-1/2 top-1/2 block"
                style={{
                  "--tx": sp.tx,
                  "--ty": sp.ty,
                  width: `${sp.size}px`,
                  height: `${sp.size}px`,
                  animationDelay: sp.delay,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill={sp.color}
                  className="w-full h-full drop-shadow-[0_0_6px_rgba(214,191,135,0.8)]"
                >
                  <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
                </svg>
              </span>
            ))}

          </div>

          {/* Dark Teal & Gold Location Button */}

          <a
            href={receptionData.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => spawnSparkles(20)}
            onTouchStart={() => spawnSparkles(20)}
            className="
              relative z-10
              inline-flex items-center justify-center gap-2
              px-7 py-3.5
              rounded-full
              border border-[#D6BF87]/70
              bg-gradient-to-r
              from-[#102827]
              via-[#244745]
              to-[#102827]
              text-[#D6BF87]
              font-semibold
              text-[11px] sm:text-xs
              tracking-[0.2em]
              uppercase
              shadow-[0_8px_28px_rgba(0,0,0,0.45)]
              hover:shadow-[0_0_24px_rgba(214,191,135,0.25)]
              hover:border-[#D6BF87]
              hover:scale-105
              hover:brightness-110
              active:scale-95
              transition-all duration-300
            "
            style={{
              fontFamily: "'Cinzel', serif",
            }}
          >
            <MapPin className="w-4 h-4" />

            <span>Get Location</span>

            <Sparkles className="w-3.5 h-3.5" />
          </a>

        </div>

      </div>

    </section>
  );
}