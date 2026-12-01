import React, { useState, useEffect, useMemo } from "react";
import { Heart, Phone } from "lucide-react";

function seededRandom(seed) {
  const x = Math.sin(seed * 9999.13) * 10000;
  return x - Math.floor(x);
}

export default function Closing({
  firstName = "Somyaprakash",
  secondName = "Aditi",
  dateText = "December 14, 2026",
  venueText = "The Ananta Hotel, Udaipur",
  contacts = [
    { name: "Contact 1", phone: "+91 9425053650" },
    { name: "Contact 2", phone: "+91 9971515014" },
  ],
}) {
  const [isTied, setIsTied] = useState(false);

  useEffect(() => {
    const fontId = "wedding-closing-teal-fonts";

    if (!document.getElementById(fontId)) {
      const link = document.createElement("link");
      link.id = fontId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,500&family=Great+Vibes&family=Dancing+Script:wght@500;600;700&display=swap";

      document.head.appendChild(link);
    }
  }, []);

  // Background shimmer particles
  const shimmerParticles = useMemo(() => {
    const items = [];
    const total = 140;

    for (let i = 0; i < total; i++) {
      const r1 = seededRandom(i + 17);
      const r2 = seededRandom(i + 113);
      const r3 = seededRandom(i + 227);
      const r4 = seededRandom(i + 331);
      const r5 = seededRandom(i + 449);

      const isStar = r1 > 0.78;
      const isGold = r2 > 0.72;
      const isMistMint = r2 > 0.36;

      items.push({
        id: i,
        x: r1 * 100,
        y: r2 * 100,
        size: isStar ? 7 + r3 * 8 : 4 + r3 * 8,
        isStar,
        color: isGold
          ? "rgba(243, 208, 120, 0.82)"
          : isMistMint
          ? "rgba(158, 196, 192, 0.65)"
          : "rgba(94, 143, 139, 0.58)",
        dur: 1.8 + r4 * 2.4,
        delay: r5 * 2.5,
      });
    }

    return items;
  }, []);

  return (
    <section className="min-h-screen w-full bg-[#091717] flex flex-col items-center justify-between px-5 pt-16 sm:pt-20 pb-6 relative overflow-hidden select-none">
      <style>{`
        @keyframes shimmerTwinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.85);
          }
          50% {
            opacity: 0.95;
            transform: scale(1.15);
          }
        }

        @keyframes threadPulse {
          0%, 100% {
            filter: drop-shadow(0 0 8px rgba(243, 208, 120, 0.45));
            opacity: 0.82;
          }
          50% {
            filter: drop-shadow(0 0 18px rgba(255, 224, 130, 0.88));
            opacity: 1;
          }
        }

        @keyframes knotPop {
          0% {
            opacity: 0;
            transform: scale(0.5);
          }
          70% {
            transform: scale(1.12);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes textReveal {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .shimmer-particle {
          animation-name: shimmerTwinkle;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        .animate-thread {
          animation: threadPulse 3.6s ease-in-out infinite;
        }

        .animate-knot {
          animation: knotPop 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .animate-reveal {
          animation: textReveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 46%, rgba(73, 120, 116, 0.38) 0%, rgba(21, 46, 45, 0.92) 58%, rgba(9, 23, 23, 1) 100%)",
        }}
      />

      {/* Shimmer Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        {shimmerParticles.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
          >
            {p.isStar ? (
              <svg
                width={p.size}
                height={p.size}
                viewBox="0 0 24 24"
                fill={p.color}
                className="shimmer-particle"
                style={{
                  animationDuration: `${p.dur}s`,
                  animationDelay: `${p.delay}s`,
                  filter: `drop-shadow(0 0 6px ${p.color})`,
                }}
              >
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            ) : (
              <span
                className="shimmer-particle block rounded-full"
                style={{
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  background: p.color,
                  boxShadow: `0 0 ${p.size * 1.4}px ${p.color}`,
                  animationDuration: `${p.dur}s`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Top Spacer */}
      <div className="hidden sm:block" />

      {/* Main Content */}
      <div className="relative z-10 max-w-[470px] w-full my-auto flex flex-col items-center text-center">

        {/* Small Heading */}
        <p
          className="text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] uppercase text-[#f3d078]"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          With Love & Gratitude
        </p>

        {/* Main Heading */}
        <h2
          className="mt-5 text-[38px] sm:text-5xl text-[#f5fdfa] leading-[1.2] drop-shadow-[0_2px_14px_rgba(243,208,120,0.42)]"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Forever Starts With
          <br />
          Your Blessings
        </h2>

        {/* Short Invitation Message */}
        <p
          className="mt-5 text-[17px] sm:text-[19px] italic text-[#f8e6be]/90 max-w-[300px] leading-relaxed"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Your presence and blessings will make our celebration truly special.
        </p>

        {/* Golden Thread & Interactive Knot */}
        <div className="relative w-full h-14 my-5 flex items-center justify-center">
          <svg
            viewBox="0 0 400 80"
            fill="none"
            className="w-full h-full animate-thread"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="goldThreadGrad"
                x1="0%"
                y1="50%"
                x2="100%"
                y2="50%"
              >
                <stop
                  offset="0%"
                  stopColor="#f3d078"
                  stopOpacity="0.05"
                />

                <stop
                  offset="25%"
                  stopColor="#f3d078"
                  stopOpacity="0.75"
                />

                <stop
                  offset="50%"
                  stopColor="#fff3c4"
                  stopOpacity="1"
                />

                <stop
                  offset="75%"
                  stopColor="#f3d078"
                  stopOpacity="0.75"
                />

                <stop
                  offset="100%"
                  stopColor="#f3d078"
                  stopOpacity="0.05"
                />
              </linearGradient>
            </defs>

            <path
              d="M 10 42 Q 105 14, 200 40 T 390 38"
              stroke="url(#goldThreadGrad)"
              strokeWidth={isTied ? "2.4" : "1.6"}
              strokeLinecap="round"
            />
          </svg>

          {isTied && (
            <div className="animate-knot absolute w-11 h-11 rounded-full bg-[#152e2d] border border-[#f3d078] shadow-[0_0_24px_rgba(243,208,120,0.85)] flex items-center justify-center">
              <Heart className="w-4 h-4 text-[#f3d078] fill-[#f3d078]" />
            </div>
          )}
        </div>

        {/* Couple Names */}
        <div className="flex flex-col items-center">

          <span
            className="text-[36px] sm:text-5xl leading-tight text-[#f5fdfa] drop-shadow-[0_2px_12px_rgba(243,208,120,0.4)]"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            {firstName} & {secondName}
          </span>

          {/* Wedding Date */}
          <span
            className="mt-4 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#f3d078]"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            {dateText}
          </span>

          {/* Wedding Venue */}
          <span
            className="mt-2 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#f8e6be]/90"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            {venueText}
          </span>

        </div>

        {/* Family Name */}
        <div className="mt-9 flex flex-col items-center">

          <p
            className="text-lg italic text-[#f8e6be]/90"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            With Love,
          </p>

          <h3
            className="mt-2 text-[16px] sm:text-xl font-semibold tracking-[0.08em] text-[#f3d078]"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            Rambabu Agrawal Family
          </h3>

        </div>

        {/* RSVP & Contact Section */}
        <div className="mt-6 w-full max-w-[390px] rounded-2xl border border-[#f3d078]/35 bg-[#152e2d]/60 backdrop-blur-sm px-3 sm:px-4 py-4 shadow-[0_10px_28px_rgba(0,0,0,0.4)]">

          <p
            className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#f3d078] mb-3"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            RSVP & Assistance
          </p>

          <div className="grid grid-cols-2 gap-2 sm:gap-3">

            {contacts.map((person, idx) => (
              <a
                key={idx}
                href={`tel:${person.phone.replace(/\s+/g, "")}`}
                className="flex flex-col items-center justify-center rounded-xl border border-[#f3d078]/25 bg-[#0d1f1e]/75 hover:border-[#f3d078]/70 px-1.5 sm:px-3 py-3 transition-colors"
              >

                <span
                  className="text-[9px] sm:text-[11px] font-medium tracking-[0.12em] uppercase text-[#f8e6be]"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  {person.name}
                </span>

                <span
                  className="mt-2 inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold tracking-[0.03em] text-[#f5fdfa] whitespace-nowrap"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  <Phone className="w-3 h-3 shrink-0 text-[#f3d078]" />

                  {person.phone}
                </span>

              </a>
            ))}

          </div>
        </div>

        {/* Blessings Button */}
        <div className="mt-8 flex flex-col items-center">

          <button
            type="button"
            onClick={() => setIsTied((prev) => !prev)}
            className="px-7 py-3 rounded-full border border-[#f3d078]/65 bg-[#152e2d]/80 hover:bg-[#f3d078]/20 active:scale-95 text-[#f3d078] text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase transition-all cursor-pointer shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            {isTied ? "Blessings Received" : "Send Your Blessings"}
          </button>

          {isTied && (
            <p
              className="animate-reveal mt-4 text-lg italic text-[#f5fdfa] max-w-[280px]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Thank you for your love and blessings!
            </p>
          )}

        </div>

      </div>

      {/* Footer */}
      <footer className="relative z-30 mt-12 pt-4 flex flex-col items-center text-center">

        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#f3d078]/40 to-transparent mb-4" />

        <p
          className="text-[9px] sm:text-[11px] tracking-[0.2em] uppercase text-[#f8e6be]/75"
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          Design By{" "}

          <span className="text-[#f3d078] font-semibold">
            PROFILES
          </span>{" "}

          <span className="mx-1.5 text-[#f3d078]/50">
            •
          </span>

          <a
            href="tel:9425064293"
            className="text-[#f5fdfa]/85 hover:text-[#f3d078] transition-colors tracking-[0.18em]"
          >
            9425064293
          </a>

        </p>

      </footer>

    </section>
  );
}