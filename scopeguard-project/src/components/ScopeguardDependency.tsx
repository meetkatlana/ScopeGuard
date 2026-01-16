import React, { useEffect, useRef, useState } from "react";

const ScopeguardDependencies: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const dependencies = [
    {
      id: 1,
      title: "Hidden Inter-Module Links",
      description:
        "Subsystems evolve independently, but undocumented links silently propagate failures across architecture.",
      impact: "Cascade Failures",
      severity: 85,
    },
    {
      id: 2,
      title: "Temporal Dependencies",
      description:
        "Decisions made early lock future design space, causing late-stage rework and irreversible delays.",
      impact: "Schedule Slippage",
      severity: 72,
    },
    {
      id: 3,
      title: "Organizational Dependencies",
      description:
        "Teams operate in silos while sharing invisible constraints, multiplying coordination cost.",
      impact: "Cost Escalation",
      severity: 64,
    },
    {
      id: 4,
      title: "Technology Stack Coupling",
      description:
        "Legacy and new systems intertwine, increasing fragility with every incremental change.",
      impact: "Risk Amplification",
      severity: 78,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#0a0e27] py-24 px-8"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#00d9ff] rounded-full blur-[180px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ff6b6b] rounded-full blur-[180px]" />
      </div>

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto text-center mb-20">
        <h2
          className="text-5xl md:text-6xl font-bold text-[#e6f1ff] mb-6 transition-all duration-1000"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          Dependency Intelligence
        </h2>
        <p
          className="text-xl text-[#8892b0] max-w-3xl mx-auto transition-all duration-1000 delay-200"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          Most failures are not caused by components — but by the
          <span className="text-[#00d9ff] font-semibold">
            {" "}
            invisible dependencies between them
          </span>.
        </p>
      </div>

      {/* Dependency Cards */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {dependencies.map((dep, index) => (
          <div
            key={dep.id}
            className="relative bg-[#0f1729] border border-[#00d9ff]/20 rounded-lg p-8 transition-all duration-700"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible
                ? "translateY(0)"
                : "translateY(40px)",
              transitionDelay: `${index * 150}ms`,
            }}
          >
            {/* Title */}
            <h3 className="text-2xl font-bold text-[#e6f1ff] mb-4">
              {dep.title}
            </h3>

            {/* Description */}
            <p className="text-[#8892b0] mb-6 leading-relaxed">
              {dep.description}
            </p>

            {/* Impact */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm uppercase tracking-wide text-[#8892b0]">
                Impact
              </span>
              <span className="text-sm font-semibold text-[#ff6b6b]">
                {dep.impact}
              </span>
            </div>

            {/* Severity bar */}
            <div className="h-3 bg-[#0a0e27] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#00d9ff] to-[#ff6b6b] transition-all duration-1000"
                style={{
                  width: isVisible ? `${dep.severity}%` : "0%",
                  transitionDelay: `${400 + index * 150}ms`,
                }}
              />
            </div>

            <div className="mt-2 text-xs text-[#8892b0] text-right">
              Severity: {dep.severity}%
            </div>

            {/* Corner accent */}
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#00d9ff]/30" />
          </div>
        ))}
      </div>

      {/* Bottom Insight */}
      <div
        className="relative z-10 max-w-4xl mx-auto mt-20 text-center transition-all duration-1000 delay-700"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(30px)",
        }}
      >
        <div className="inline-block px-6 py-3 bg-[#0f1729] border border-[#00d9ff]/30 rounded-full">
          <p className="text-[#8892b0] text-sm">
            ScopeGuard maps these dependencies
            <span className="text-[#00d9ff] font-semibold">
              {" "}
              before they explode
            </span>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ScopeguardDependencies;
