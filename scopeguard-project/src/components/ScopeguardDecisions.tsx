import React, { useState, useEffect, useRef } from "react";

const ScopeguardDecisions: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedDecision, setSelectedDecision] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const decisions = [
    {
      id: "approve",
      title: "APPROVE",
      subtitle: "Accept Full Change",
      color: "#ff6b6b",
      icon: (
        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
      ),
      metrics: {
        cost: "+₹2,347 Cr",
        costPercent: "+23%",
        timeline: "+8.4 years",
        risk: "67",
        riskLabel: "HIGH",
        confidence: "±15%",
        affected: "12 subsystems",
        outcome: "Full capability as requested, maximum delay and cost",
      },
    },
    {
      id: "modify",
      title: "MODIFY",
      subtitle: "Partial Implementation",
      color: "#ffa500",
      icon: (
        <path
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
      metrics: {
        cost: "+₹890 Cr",
        costPercent: "+9%",
        timeline: "+3.2 years",
        risk: "42",
        riskLabel: "MEDIUM",
        confidence: "±20%",
        affected: "7 subsystems",
        outcome: "Reduced scope with core capabilities, balanced trade-offs",
      },
    },
    {
      id: "reject",
      title: "REJECT",
      subtitle: "Maintain Current Specs",
      color: "#4ecdc4",
      icon: (
        <path
          d="M6 18L18 6M6 6l12 12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
      metrics: {
        cost: "₹0",
        costPercent: "0%",
        timeline: "No delay",
        risk: "15",
        riskLabel: "LOW",
        confidence: "±5%",
        affected: "0 subsystems",
        outcome: "Original timeline and budget maintained, limited capability",
      },
    },
  ];

  return (
    <div
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#0a0e27] py-24 px-4 md:px-8"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#ff6b6b] rounded-full blur-[200px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#4ecdc4] rounded-full blur-[200px]" />
      </div>

      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto text-center mb-16">
        <div
          className="inline-block px-4 py-1 bg-[#00d9ff]/10 border border-[#00d9ff]/30 rounded-full mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s",
          }}
        >
          <span className="text-[#00d9ff] text-sm font-mono uppercase tracking-wider">
            Impact Analysis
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
          Decision Intelligence
        </h2>

        <p
          className="text-lg md:text-xl text-[#8892b0] max-w-3xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 1s 0.2s",
          }}
        >
          Every requirement change analyzed across three strategic options
        </p>
      </div>

      {/* Decision Cards */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {decisions.map((decision, index) => {
          const isSelected = selectedDecision === decision.id;

          return (
            <div
              key={decision.id}
              className="cursor-pointer"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(50px)",
                transition: `all 0.8s ${0.3 + index * 0.2}s`,
              }}
              onClick={() =>
                setSelectedDecision(isSelected ? null : decision.id)
              }
            >
              <div
                className="bg-[#0f1729] rounded-lg p-8 border-2 h-full"
                style={{
                  borderColor: isSelected
                    ? decision.color
                    : "rgba(136,146,176,0.2)",
                  boxShadow: isSelected
                    ? `0 0 40px ${decision.color}40`
                    : "0 4px 20px rgba(0,0,0,0.3)",
                  transform: isSelected ? "scale(1.05)" : "scale(1)",
                  transition: "all 0.5s",
                }}
              >
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto"
                  style={{
                    backgroundColor: `${decision.color}20`,
                  }}
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={decision.color}
                    strokeWidth="2"
                  >
                    {decision.icon}
                  </svg>
                </div>

                {/* Title */}
                <h3
                  className="text-2xl md:text-3xl font-bold text-center mb-2"
                  style={{ color: decision.color }}
                >
                  {decision.title}
                </h3>
                <p className="text-sm text-[#8892b0] text-center mb-8">
                  {decision.subtitle}
                </p>

                {/* Metrics */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#8892b0]">Cost Impact</span>
                    <span className="text-lg font-bold" style={{ color: decision.color }}>
                      {decision.metrics.cost}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#8892b0]">Timeline</span>
                    <span className="text-lg font-bold text-[#e6f1ff]">
                      {decision.metrics.timeline}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#8892b0]">Risk Level</span>
                    <span
                      className="text-sm font-bold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `${decision.color}20`,
                        color: decision.color,
                      }}
                    >
                      {decision.metrics.riskLabel}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#8892b0]">Affected</span>
                    <span className="text-sm text-[#e6f1ff]">
                      {decision.metrics.affected}
                    </span>
                  </div>
                </div>

                {/* Outcome (shown when selected) */}
                {isSelected && (
                  <div
                    className="mt-6 pt-6 border-t border-[#8892b0]/20"
                    style={{
                      animation: "fadeIn 0.5s",
                    }}
                  >
                    <p className="text-sm text-[#8892b0] leading-relaxed">
                      {decision.metrics.outcome}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to Action */}
      <div
        className="relative z-10 max-w-4xl mx-auto text-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(30px)",
          transition: "all 1s 1s",
        }}
      >
        <div className="bg-[#0f1729] border border-[#00d9ff]/30 rounded-lg p-8">
          <p className="text-xl text-[#e6f1ff] mb-4">
            <span className="text-[#00d9ff] font-bold">ScopeGuard</span> doesn't
            make the decision for you
          </p>
          <p className="text-lg text-[#8892b0]">
            It gives you the data to make it confidently
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ScopeguardDecisions;