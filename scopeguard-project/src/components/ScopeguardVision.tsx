import React, { useState, useEffect, useRef } from "react";

const ScopeguardVision: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activePhase, setActivePhase] = useState<string | null>(null);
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

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const phases = [
    {
      id: "today",
      title: "TODAY",
      subtitle: "Year 1-2",
      color: "#00d9ff",
      sector: "Defense Systems",
      projects: "5 DRDO/HAL Projects",
      savings: "₹500–1,000 Cr",
      description: "Pilot with major defense programs",
    },
    {
      id: "tomorrow",
      title: "TOMORROW",
      subtitle: "Year 3-5",
      color: "#4ecdc4",
      sector: "Infrastructure & Aerospace",
      projects: "100+ Active Projects",
      savings: "₹25,000–40,000 Cr",
      description: "Scale across sectors nationwide",
    },
    {
      id: "future",
      title: "FUTURE",
      subtitle: "Year 5+",
      color: "#ffa500",
      sector: "Industry Standard",
      projects: "Every ₹1L+ Cr Project",
      savings: "₹35,000–58,000 Cr/year",
      description: "Mandatory governance tool",
    },
  ];

  return (
    <div
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#0a0e27] py-24 px-4 md:px-8"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#00d9ff] rounded-full blur-[200px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ffa500] rounded-full blur-[200px]" />
      </div>

      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto mb-16 text-center">
        <div
          className="inline-block px-4 py-1 bg-[#00d9ff]/10 border border-[#00d9ff]/30 rounded-full mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s",
          }}
        >
          <span className="text-[#00d9ff] text-sm font-mono uppercase tracking-wider">
            The Path Forward
          </span>
        </div>

        <h2
          className="text-4xl md:text-6xl font-bold text-[#e6f1ff] mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 1s 0.1s",
          }}
        >
          Vision & Scale
        </h2>

        <p
          className="text-lg md:text-xl text-[#8892b0] max-w-3xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 1s 0.2s",
          }}
        >
          From defense pilot to national infrastructure — making every major
          project predictable
        </p>
      </div>

      {/* Timeline */}
      <div className="relative z-10 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {phases.map((phase, index) => {
            const isActive = activePhase === phase.id;

            return (
              <div
                key={phase.id}
                className="cursor-pointer"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible
                    ? "translateY(0)"
                    : "translateY(50px)",
                  transition: `all 0.8s ${0.3 + index * 0.2}s`,
                }}
                onClick={() =>
                  setActivePhase(isActive ? null : phase.id)
                }
              >
                <div
                  className="bg-[#0f1729] rounded-lg p-8 border-2 h-full"
                  style={{
                    borderColor: isActive
                      ? phase.color
                      : "rgba(136,146,176,0.2)",
                    boxShadow: isActive
                      ? `0 0 40px ${phase.color}40`
                      : "0 4px 20px rgba(0,0,0,0.3)",
                    transform: isActive ? "scale(1.05)" : "scale(1)",
                    transition: "all 0.5s",
                  }}
                >
                  <div className="text-center mb-6">
                    <div
                      className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4"
                      style={{
                        backgroundColor: isActive
                          ? phase.color
                          : `${phase.color}20`,
                      }}
                    >
                      <span
                        className="text-3xl font-bold"
                        style={{
                          color: isActive ? "#0a0e27" : phase.color,
                        }}
                      >
                        {index + 1}
                      </span>
                    </div>

                    <h3
                      className="text-3xl font-bold mb-1"
                      style={{
                        color: isActive
                          ? phase.color
                          : "#e6f1ff",
                      }}
                    >
                      {phase.title}
                    </h3>
                    <p className="text-sm text-[#8892b0] uppercase">
                      {phase.subtitle}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[#8892b0] text-sm">
                      <strong className="text-[#e6f1ff]">
                        {phase.sector}
                      </strong>{" "}
                      — {phase.projects}
                    </p>
                    <p
                      className="text-2xl font-bold font-mono"
                      style={{ color: phase.color }}
                    >
                      {phase.savings}
                    </p>
                    <p className="text-sm text-[#8892b0]">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Final Message */}
      <div
        className="relative z-10 max-w-4xl mx-auto text-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: "all 1s 1.2s",
        }}
      >
        <div className="bg-[#0f1729] border-2 border-[#00d9ff]/30 rounded-lg p-8 md:p-12">
          <h2 className="text-3xl md:text-5xl font-bold text-[#00d9ff] mb-6">
            ScopeGuard doesn’t stop change.
          </h2>
          <p className="text-2xl md:text-3xl text-[#e6f1ff] font-light">
            It makes change{" "}
            <span className="font-bold text-[#4ecdc4]">
              intelligent
            </span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScopeguardVision;
