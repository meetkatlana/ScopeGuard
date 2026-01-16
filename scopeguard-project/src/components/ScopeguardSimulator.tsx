import React, { useState, useEffect, useRef } from "react";

const ScopeguardSimulator: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [projectType, setProjectType] = useState<"defense" | "infrastructure" | "aerospace">("defense");
  const [changeMagnitude, setChangeMagnitude] = useState(50);
  const [techNovelty, setTechNovelty] = useState<"new" | "existing">("new");
  const [selectedSubsystems, setSelectedSubsystems] = useState<string[]>([
    "propulsion",
    "weapons",
  ]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setShowResults(true), 800);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scenarios = {
    defense: { name: "Tejas Gen 3→4 Upgrade", baseCost: 7000, baseTimeline: 12, baseRisk: 67, subsystems: 15 },
    infrastructure: { name: "Metro Line Extension", baseCost: 340, baseTimeline: 2.3, baseRisk: 42, subsystems: 8 },
    aerospace: { name: "Satellite Payload Change", baseCost: 180, baseTimeline: 1.8, baseRisk: 38, subsystems: 6 },
  };

  const subsystems = [
    { id: "avionics", name: "Avionics", critical: true },
    { id: "propulsion", name: "Propulsion", critical: true },
    { id: "weapons", name: "Weapon Systems", critical: true },
    { id: "radar", name: "Radar", critical: false },
    { id: "navigation", name: "Navigation", critical: false },
    { id: "structure", name: "Structure", critical: false },
  ];

  const calculateImpact = () => {
    const scenario = scenarios[projectType];
    const magnitudeFactor = changeMagnitude / 50;
    const noveltyMultiplier = techNovelty === "new" ? 1.5 : 1.0;
    const subsystemFactor = selectedSubsystems.length / 3;

    return {
      cost: Math.round(scenario.baseCost * magnitudeFactor * noveltyMultiplier),
      timeline: (scenario.baseTimeline * magnitudeFactor * noveltyMultiplier).toFixed(1),
      risk: Math.min(95, Math.round(scenario.baseRisk * magnitudeFactor * subsystemFactor)),
      affected: Math.round(scenario.subsystems * subsystemFactor),
    };
  };

  const impact = calculateImpact();

  const handleInputChange = () => {
    setIsCalculating(true);
    setShowResults(false);
    setTimeout(() => {
      setIsCalculating(false);
      setShowResults(true);
    }, 400);
  };

  const toggleSubsystem = (id: string) => {
    setSelectedSubsystems((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
    handleInputChange();
  };

  const getRiskColor = (risk: number) => {
    if (risk >= 60) return "#ff6b6b";
    if (risk >= 40) return "#ffa500";
    return "#4ecdc4";
  };

  const getRiskLabel = (risk: number) => {
    if (risk >= 60) return "HIGH";
    if (risk >= 40) return "MEDIUM";
    return "LOW";
  };

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-[#0a0e27] py-24 px-8">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#00d9ff] rounded-full blur-[200px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ffa500] rounded-full blur-[200px]" />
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
            Interactive Demo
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
          Impact Simulator
        </h2>

        <p
          className="text-lg md:text-xl text-[#8892b0] max-w-3xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 1s 0.2s",
          }}
        >
          See how requirement changes cascade through real-world projects
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls Panel */}
        <div
          className="bg-[#0f1729] border border-[#00d9ff]/20 rounded-lg p-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(50px)",
            transition: "all 0.8s 0.3s",
          }}
        >
          <h3 className="text-2xl font-bold text-[#e6f1ff] mb-8">
            Configure Change Request
          </h3>

          {/* Project Type */}
          <div className="mb-8">
            <label className="block text-sm text-[#8892b0] mb-3 uppercase tracking-wider">
              Project Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(scenarios) as Array<keyof typeof scenarios>).map((type) => (
                <button
                  key={type}
                  className="py-3 px-4 rounded text-sm font-semibold transition-all"
                  style={{
                    backgroundColor: projectType === type ? "#00d9ff" : "#0a0e27",
                    color: projectType === type ? "#0a0e27" : "#8892b0",
                    border: `1px solid ${projectType === type ? "#00d9ff" : "#8892b0"}`,
                  }}
                  onClick={() => {
                    setProjectType(type);
                    handleInputChange();
                  }}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            <div className="mt-2 text-xs text-[#8892b0] italic">
              {scenarios[projectType].name}
            </div>
          </div>

          {/* Change Magnitude Slider */}
          <div className="mb-8">
            <label className="block text-sm text-[#8892b0] mb-3 uppercase tracking-wider">
              Change Magnitude: {changeMagnitude}%
            </label>
            <input
              type="range"
              min="10"
              max="100"
              value={changeMagnitude}
              onChange={(e) => {
                setChangeMagnitude(Number(e.target.value));
                handleInputChange();
              }}
              className="w-full h-2 bg-[#0a0e27] rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #00d9ff 0%, #00d9ff ${changeMagnitude}%, #0a0e27 ${changeMagnitude}%, #0a0e27 100%)`,
              }}
            />
          </div>

          {/* Technology Novelty */}
          <div className="mb-8">
            <label className="block text-sm text-[#8892b0] mb-3 uppercase tracking-wider">
              Technology Novelty
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                className="py-3 px-4 rounded text-sm font-semibold transition-all"
                style={{
                  backgroundColor: techNovelty === "new" ? "#ffa500" : "#0a0e27",
                  color: techNovelty === "new" ? "#0a0e27" : "#8892b0",
                  border: `1px solid ${techNovelty === "new" ? "#ffa500" : "#8892b0"}`,
                }}
                onClick={() => {
                  setTechNovelty("new");
                  handleInputChange();
                }}
              >
                New Technology
              </button>
              <button
                className="py-3 px-4 rounded text-sm font-semibold transition-all"
                style={{
                  backgroundColor: techNovelty === "existing" ? "#4ecdc4" : "#0a0e27",
                  color: techNovelty === "existing" ? "#0a0e27" : "#8892b0",
                  border: `1px solid ${techNovelty === "existing" ? "#4ecdc4" : "#8892b0"}`,
                }}
                onClick={() => {
                  setTechNovelty("existing");
                  handleInputChange();
                }}
              >
                Existing Technology
              </button>
            </div>
          </div>

          {/* Affected Subsystems */}
          <div>
            <label className="block text-sm text-[#8892b0] mb-3 uppercase tracking-wider">
              Affected Subsystems ({selectedSubsystems.length})
            </label>
            <div className="grid grid-cols-2 gap-2">
              {subsystems.map((subsystem) => {
                const isSelected = selectedSubsystems.includes(subsystem.id);
                return (
                  <button
                    key={subsystem.id}
                    className="py-2 px-3 rounded text-sm transition-all text-left"
                    style={{
                      backgroundColor: isSelected ? "#00d9ff20" : "#0a0e27",
                      color: isSelected ? "#00d9ff" : "#8892b0",
                      border: `1px solid ${isSelected ? "#00d9ff" : "#8892b050"}`,
                    }}
                    onClick={() => toggleSubsystem(subsystem.id)}
                  >
                    {subsystem.name}
                    {subsystem.critical && (
                      <span className="ml-1 text-xs text-[#ff6b6b]">*</span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-2 text-xs text-[#8892b0]">
              * Critical subsystems have higher impact
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div
          className="bg-[#0f1729] border border-[#00d9ff]/20 rounded-lg p-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(50px)",
            transition: "all 0.8s 0.5s",
          }}
        >
          <h3 className="text-2xl font-bold text-[#e6f1ff] mb-8">
            Projected Impact
          </h3>

          {isCalculating && (
            <div className="flex items-center justify-center h-64">
              <div className="w-16 h-16 border-4 border-[#00d9ff] border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {!isCalculating && showResults && (
            <div className="space-y-6">
              {/* Cost Impact */}
              <div className="bg-[#0a0e27] rounded-lg p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-[#8892b0] uppercase">Cost Increase</span>
                  <span className="text-xs text-[#8892b0]">₹ Crores</span>
                </div>
                <div className="text-4xl font-bold text-[#00d9ff] font-mono mb-2">
                  +₹{impact.cost.toLocaleString()}
                </div>
                <div className="h-2 bg-[#0f1729] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#00d9ff] to-[#4ecdc4] transition-all duration-1000"
                    style={{ width: `${Math.min(100, (impact.cost / 10000) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Timeline Delay */}
              <div className="bg-[#0a0e27] rounded-lg p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-[#8892b0] uppercase">Timeline Delay</span>
                  <span className="text-xs text-[#8892b0]">Years</span>
                </div>
                <div className="text-4xl font-bold text-[#ffa500] font-mono mb-2">
                  +{impact.timeline}
                </div>
                <div className="h-2 bg-[#0f1729] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#ffa500] to-[#ff6b6b] transition-all duration-1000"
                    style={{ width: `${Math.min(100, (parseFloat(impact.timeline) / 15) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Risk Level */}
              <div className="bg-[#0a0e27] rounded-lg p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-[#8892b0] uppercase">Risk Level</span>
                  <span
                    className="text-xs font-bold px-2 py-1 rounded"
                    style={{
                      backgroundColor: `${getRiskColor(impact.risk)}20`,
                      color: getRiskColor(impact.risk),
                    }}
                  >
                    {getRiskLabel(impact.risk)}
                  </span>
                </div>
                <div className="text-4xl font-bold font-mono mb-2" style={{ color: getRiskColor(impact.risk) }}>
                  {impact.risk}/100
                </div>
                <div className="h-2 bg-[#0f1729] rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-1000"
                    style={{
                      width: `${impact.risk}%`,
                      backgroundColor: getRiskColor(impact.risk),
                    }}
                  />
                </div>
              </div>

              {/* Affected Systems */}
              <div className="bg-[#0a0e27] rounded-lg p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-[#8892b0] uppercase">Affected Systems</span>
                  <span className="text-xs text-[#8892b0]">Subsystems</span>
                </div>
                <div className="text-4xl font-bold text-[#4ecdc4] font-mono">
                  {impact.affected}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Notice */}
          <div className="mt-8 p-4 bg-[#00d9ff]/10 border border-[#00d9ff]/20 rounded">
            <p className="text-xs text-[#8892b0] leading-relaxed">
              <span className="text-[#00d9ff] font-semibold">Note:</span> This is a
              simplified simulation. ScopeGuard's actual analysis considers 50+ variables,
              historical data, and dependency networks for precision forecasting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScopeguardSimulator;