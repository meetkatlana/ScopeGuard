import React, { useEffect, useRef, useState } from "react";

const ScopeGuardHero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsAnimated(true), 100);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x: xPos, y: yPos });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const splitText = (text: string) => {
    return text.split("").map((char: string, i: number) => (
      <span
        key={i}
        className="char inline-block"
        style={{
          opacity: isAnimated ? 1 : 0,
          transform: isAnimated ? "translateY(0)" : "translateY(30px)",
          transition: `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${
            i * 0.03
          }s`,
        }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <div
      ref={heroRef}
      className="relative w-full h-screen bg-[#0a0e27] overflow-hidden flex items-center justify-center"
    >
      {/* Animated Background Grid */}
      <div
        ref={gridRef}
        className="absolute inset-0 opacity-20 transition-transform duration-[2000ms] ease-out"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 217, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 217, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          transform: `perspective(500px) rotateX(60deg) scale(2) translate(${mousePos.x}px, ${mousePos.y}px)`,
          transformOrigin: "center center",
        }}
      />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#0a0e27]/50 to-[#0a0e27]" />

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-5xl">
        <div
          ref={glowRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00d9ff] rounded-full blur-[120px]"
          style={{ animation: "pulse 3s ease-in-out infinite" }}
        />

        <h1
          ref={titleRef}
          className="relative text-[5.5rem] md:text-[7rem] font-bold tracking-tight mb-6"
          style={{
            fontFamily: "'Space Grotesk', 'Inter', sans-serif",
            color: "#e6f1ff",
            textShadow: "0 0 40px rgba(0, 217, 255, 0.3)",
          }}
        >
          {splitText("SCOPEGUARD")}
        </h1>

        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl text-[#8892b0] font-light tracking-wide max-w-3xl mx-auto transition-all duration-1000 delay-700"
          style={{
            fontFamily: "'Inter', sans-serif",
            opacity: isAnimated ? 1 : 0,
            transform: isAnimated ? "translateY(0)" : "translateY(30px)",
          }}
        >
          Decision Intelligence for Requirement Change Management
        </p>

        <div
          className="mt-12 mx-auto w-24 h-[2px] bg-gradient-to-r from-transparent via-[#00d9ff] to-transparent transition-opacity duration-1000 delay-1000"
          style={{ opacity: isAnimated ? 0.6 : 0 }}
        />
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-all duration-800 delay-1000"
        style={{
          opacity: isAnimated ? 1 : 0,
          transform: `translate(-50%, ${isAnimated ? "0" : "30px"})`,
        }}
      >
        <span className="text-[#8892b0] text-sm tracking-widest uppercase font-light">
          Scroll
        </span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00d9ff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ animation: "bounce 2.4s ease-in-out infinite" }}
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>

      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-[#00d9ff] rounded-full opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); opacity: 0.4; }
          50% { transform: translate(10px, -10px); opacity: 0.8; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.1); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
};

export default ScopeGuardHero;
