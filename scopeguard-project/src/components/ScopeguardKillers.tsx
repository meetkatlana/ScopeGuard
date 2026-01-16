import React, { useState, useEffect, useRef } from "react";

const ScopeguardKillers: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const killers = [
    {
      id: 1,
      title: "Requirement Drift",
      description:
        "Project specifications evolve without proper impact assessment. Each change cascades through systems, creating unforeseen delays and cost overruns.",
      icon:
        "M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18c-4.41-1.35-7-5.88-7-10.12V8.3l7-3.5 7 3.5v1.58c0 4.24-2.59 8.77-7 10.12z M12 8l-5 3v4l5-3 5 3v-4z",
      stat: "96 Years",
      substat: "Lost across 3 projects",
      cascadeEffect: [
        { label: "Design Changes", value: "+342" },
        { label: "Testing Cycles", value: "+28" },
        { label: "Budget Revisions", value: "+15" },
      ],
    },
    {
      id: 2,
      title: "Delayed Consequences",
      description:
        "Early decisions' impacts aren't felt until much later, obscuring root causes and making course correction nearly impossible.",
      icon:
        "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z M12 11l-3 3 1.4 1.4L12 14l1.6 1.4L15 14z",
      stat: "₹57K Crores",
      substat: "Total waste across programs",
      cascadeEffect: [
        { label: "Hidden Costs", value: "+₹2.4K Cr" },
        { label: "Delayed Detection", value: "8.3 years" },
        { label: "Correction Impact", value: "3.2x cost" },
      ],
    },
    {
      id: 3,
      title: "Absent Kill Switches",
      description:
        "No mechanisms exist to stop failing projects or critically re-evaluate them, leading to continued resource expenditure without capability gains.",
      icon:
        "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5 M18 12l-6 3-6-3v4l6 3 6-3z",
      stat: "2,800%",
      substat: "Average cost overrun",
      cascadeEffect: [
        { label: "Projects Never Stopped", value: "87%" },
        { label: "Sunk Cost Fallacy", value: "₹12K Cr" },
        { label: "Opportunity Loss", value: "45 projects" },
      ],
    },
    {
      id: 4,
      title: "User-Developer Gap",
      description:
        "Disconnect between stakeholder needs and development teams causes costly revision cycles and operational limitations at delivery.",
      icon:
        "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z M12 14l-4 4h8z",
      stat: "53",
      substat: "Major shortfalls in Tejas",
      cascadeEffect: [
        { label: "Revision Cycles", value: "12 iterations" },
        { label: "Operational Gaps", value: "23 features" },
        { label: "User Rejection", value: "68% issues" },
      ],
    },
  ];

  const CounterAnimation: React.FC<{ value: string; delay: number }> = ({
    value,
    delay,
  }) => {
    const [count, setCount] = useState(0);
    const targetValue = parseInt(value.replace(/[^\d]/g, ""));
    const prefix = value.match(/[^\d]+/)?.[0] || "";

    useEffect(() => {
      if (!isVisible) return;

      const timer = setTimeout(() => {
        let current = 0;
        const increment = targetValue / 30;
        const counter = setInterval(() => {
          current += increment;
          if (current >= targetValue) {
            setCount(targetValue);
            clearInterval(counter);
          } else {
            setCount(Math.floor(current));
          }
        }, 30);
      }, delay);

      return () => clearTimeout(timer);
    }, [isVisible, targetValue, delay]);

    return (
      <span>
        {prefix}
        {count}
      </span>
    );
  };

  return (
    <div
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#0a0e27] py-24 px-8"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#ff6b6b] rounded-full blur-[180px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#00d9ff] rounded-full blur-[180px]" />
      </div>

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto text-center mb-20">
        <div
          className="inline-block px-4 py-1 bg-[#ff6b6b]/10 border border-[#ff6b6b]/30 rounded-full mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s",
          }}
        >
          <span className="text-[#ff6b6b] text-sm font-mono uppercase tracking-wider">
            The Problem
          </span>
        </div>

        <h2
          className="text-5xl md:text-6xl font-bold text-[#e6f1ff] mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 1s 0.1s",
          }}
        >
          The Four Project Killers
        </h2>

        <p
          className="text-xl text-[#8892b0] max-w-3xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 1s 0.2s",
          }}
        >
          Hidden forces that turn{" "}
          <span className="text-[#ff6b6b] font-semibold">
            manageable changes
          </span>{" "}
          into{" "}
          <span className="text-[#ff6b6b] font-semibold">
            catastrophic failures
          </span>
        </p>
      </div>

      {/* Killer Cards */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {killers.map((killer, index) => {
          const isHovered = hoveredCard === killer.id;

          return (
            <div
              key={killer.id}
              className="relative bg-[#0f1729] rounded-lg p-8 border border-[#ff6b6b]/20 transition-all duration-500 cursor-pointer"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(50px)",
                transitionDelay: `${index * 150}ms`,
                boxShadow: isHovered
                  ? "0 0 40px rgba(255, 107, 107, 0.3)"
                  : "0 4px 20px rgba(0,0,0,0.3)",
                borderColor: isHovered ? "#ff6b6b" : "rgba(255,107,107,0.2)",
              }}
              onMouseEnter={() => setHoveredCard(killer.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Icon */}
              <div className="flex items-start justify-between mb-6">
                <div className="w-16 h-16 bg-[#ff6b6b]/10 rounded-lg flex items-center justify-center">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ff6b6b"
                    strokeWidth="2"
                  >
                    <path d={killer.icon} />
                  </svg>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#ff6b6b] font-mono">
                    {killer.stat}
                  </div>
                  <div className="text-xs text-[#8892b0] uppercase">
                    {killer.substat}
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-[#e6f1ff] mb-4">
                {killer.title}
              </h3>
              <p className="text-[#8892b0] leading-relaxed mb-6">
                {killer.description}
              </p>

              {/* Cascade Effects */}
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-wider text-[#8892b0] mb-3">
                  Cascade Effects
                </div>
                {killer.cascadeEffect.map((effect, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center py-2 px-3 bg-[#0a0e27] rounded"
                  >
                    <span className="text-sm text-[#8892b0]">
                      {effect.label}
                    </span>
                    <span className="text-sm font-bold text-[#ff6b6b] font-mono">
                      {effect.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Corner Accent */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#ff6b6b]/30" />
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div
        className="relative z-10 max-w-4xl mx-auto text-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(30px)",
          transition: "all 1s 1s",
        }}
      >
        <div className="bg-[#0f1729] border-2 border-[#ff6b6b]/30 rounded-lg p-8">
          <h3 className="text-3xl font-bold text-[#e6f1ff] mb-4">
            These aren't bugs.{" "}
            <span className="text-[#ff6b6b]">They're features</span> of the
            system.
          </h3>
          <p className="text-lg text-[#8892b0]">
            ScopeGuard is designed to detect, quantify, and neutralize them —
            before they kill your project.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScopeguardKillers;