import React, { useState, useEffect, useRef, useId, useCallback } from 'react';
import {
  RotateCcw,
  Zap,
  Volume2,
  VolumeX,
  Sparkles,
  Shield,
  Gauge,
  Timer,
  Play,
  Square,
  Activity,
  Award,
} from 'lucide-react';
import { spinnerAudio } from '../utils/lotusAudio';

type SpinnerSkin = 'sovereign' | 'lotus' | 'titanium' | 'neon';
type BearingType = 'ceramic' | 'steel' | 'magnetic';

interface FidgetSpinnerProps {
  embedded?: boolean;
}

export default function FidgetSpinner({ embedded = false }: FidgetSpinnerProps) {
  const uniqueId = useId();

  // Physics state (using refs for 60fps smooth loop)
  const angleRef = useRef<number>(0);
  const velocityRef = useRef<number>(0); // radians per second
  const isDraggingRef = useRef<boolean>(false);
  const lastPointerAngleRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);
  const lastFewVelocitiesRef = useRef<number[]>([]);
  const totalRevolutionsRef = useRef<number>(0);
  const lastAngleForRevRef = useRef<number>(0);

  // React state for UI readouts
  const [rpm, setRpm] = useState<number>(0);
  const [maxRpm, setMaxRpm] = useState<number>(0);
  const [totalSpins, setTotalSpins] = useState<number>(0);
  const [activeSkin, setActiveSkin] = useState<SpinnerSkin>('sovereign');
  const [bearingType, setBearingType] = useState<BearingType>('ceramic');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [sessionTime, setSessionTime] = useState<number>(0);

  // SVG / Canvas container ref
  const containerRef = useRef<HTMLDivElement | null>(null);
  const spinnerElementRef = useRef<SVGSVGElement | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  // Bearing friction coefficients
  const frictionMap: Record<BearingType, number> = {
    ceramic: 0.9975, // ultra-low friction, spins for very long time
    steel: 0.993,    // classic feel
    magnetic: 0.982, // higher resistance, heavy tactile stop
  };

  // Sound sync
  useEffect(() => {
    if (soundEnabled && Math.abs(rpm) > 10) {
      if (!spinnerAudio.active()) {
        spinnerAudio.start();
      }
      spinnerAudio.updateRPM(rpm, 0.85);
    } else {
      spinnerAudio.stop();
    }
  }, [rpm, soundEnabled]);

  // Clean up sound on unmount
  useEffect(() => {
    return () => {
      spinnerAudio.stop();
    };
  }, []);

  // Timer for session duration
  useEffect(() => {
    const timer = setInterval(() => {
      if (isSpinning) {
        setSessionTime((prev) => prev + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isSpinning]);

  // Main 60fps Animation & Physics Loop
  useEffect(() => {
    let lastTimestamp = performance.now();

    const loop = (currentTimestamp: number) => {
      const dt = Math.min((currentTimestamp - lastTimestamp) / 1000, 0.1);
      lastTimestamp = currentTimestamp;

      if (!isDraggingRef.current) {
        // Apply friction
        const friction = frictionMap[bearingType];
        velocityRef.current *= Math.pow(friction, dt * 60);

        // Near-zero cutoff
        if (Math.abs(velocityRef.current) < 0.05) {
          velocityRef.current = 0;
        }

        // Integrate angle
        angleRef.current += velocityRef.current * dt;
      }

      // Calculate total revolutions
      const diffAngle = Math.abs(angleRef.current - lastAngleForRevRef.current);
      if (diffAngle >= Math.PI * 2) {
        const fullSpins = Math.floor(diffAngle / (Math.PI * 2));
        totalRevolutionsRef.current += fullSpins;
        lastAngleForRevRef.current += Math.sign(angleRef.current - lastAngleForRevRef.current) * fullSpins * Math.PI * 2;
        setTotalSpins(totalRevolutionsRef.current);
      }

      // Compute current RPM
      const currentRpm = Math.round(Math.abs(velocityRef.current) * (60 / (2 * Math.PI)));
      setRpm(currentRpm);
      setIsSpinning(currentRpm > 10);

      setMaxRpm((prev) => Math.max(prev, currentRpm));

      // Apply transform directly to DOM for buttery 60/120fps hardware acceleration
      if (spinnerElementRef.current) {
        const deg = (angleRef.current * (180 / Math.PI)) % 360;
        spinnerElementRef.current.style.transform = `rotate(${deg}deg)`;
      }

      animationFrameIdRef.current = requestAnimationFrame(loop);
    };

    animationFrameIdRef.current = requestAnimationFrame(loop);

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [bearingType]);

  // Pointer Helpers: compute angle from center of container
  const getAngleFromEvent = useCallback((clientX: number, clientY: number): number => {
    if (!containerRef.current) return 0;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return Math.atan2(clientY - centerY, clientX - centerX);
  }, []);

  // Pointer Down (Mouse or Touch)
  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);

    isDraggingRef.current = true;
    const angle = getAngleFromEvent(e.clientX, e.clientY);
    lastPointerAngleRef.current = angle;
    lastPointerTimeRef.current = performance.now();
    lastFewVelocitiesRef.current = [];

    if (soundEnabled) {
      spinnerAudio.playFlickClick(0.7);
    }
  };

  // Pointer Move
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const currentAngle = getAngleFromEvent(e.clientX, e.clientY);
    const dt = (now - lastPointerTimeRef.current) / 1000;

    if (dt > 0.005) {
      let deltaAngle = currentAngle - lastPointerAngleRef.current;
      // Wrap-around normalization (-PI to PI)
      while (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
      while (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;

      // Update position immediately with pointer
      angleRef.current += deltaAngle;
      if (spinnerElementRef.current) {
        const deg = (angleRef.current * (180 / Math.PI)) % 360;
        spinnerElementRef.current.style.transform = `rotate(${deg}deg)`;
      }

      // Compute instantaneous angular velocity
      const instantVelocity = deltaAngle / dt;
      lastFewVelocitiesRef.current.push(instantVelocity);
      if (lastFewVelocitiesRef.current.length > 5) {
        lastFewVelocitiesRef.current.shift();
      }

      lastPointerAngleRef.current = currentAngle;
      lastPointerTimeRef.current = now;
    }
  };

  // Pointer Up
  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);

    // Compute release velocity as moving average of recent samples
    if (lastFewVelocitiesRef.current.length > 0) {
      const avgVelocity =
        lastFewVelocitiesRef.current.reduce((a, b) => a + b, 0) /
        lastFewVelocitiesRef.current.length;

      // Clamp max velocity to 180 rad/s (~1700 RPM)
      velocityRef.current = Math.max(-180, Math.min(180, avgVelocity));

      if (soundEnabled && Math.abs(velocityRef.current) > 5) {
        spinnerAudio.playFlickClick(1.2);
      }
    }
  };

  // Quick Action: Flick
  const triggerFlick = (boostRpm = 450, direction = 1) => {
    const boostVel = (boostRpm * (2 * Math.PI)) / 60 * direction;
    velocityRef.current = Math.max(-200, Math.min(200, velocityRef.current + boostVel));
    if (soundEnabled) {
      spinnerAudio.playFlickClick(1.5);
    }
  };

  // Quick Action: Brake
  const triggerBrake = () => {
    velocityRef.current = 0;
    if (soundEnabled) {
      spinnerAudio.playFlickClick(0.5);
    }
  };

  // Reset Session
  const resetStats = () => {
    totalRevolutionsRef.current = 0;
    lastAngleForRevRef.current = angleRef.current;
    setTotalSpins(0);
    setMaxRpm(rpm);
    setSessionTime(0);
  };

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className={`w-full ${embedded ? '' : 'p-4 sm:p-6 bg-neutral-950 border border-white/15 shadow-2xl'}`}>
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#F27D26]/10 border border-[#F27D26]/30 text-[#F27D26]">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="text-xl sm:text-2xl font-black font-display uppercase tracking-tight text-white">
              Sovereign Kinetic Fidget Spinner
            </h3>
          </div>
          <p className="text-xs text-[#E5E5E5]/70 font-mono mt-1">
            Flick, drag, or spin with natural angular momentum, bearing physics, and ceramic acoustic resonance.
          </p>
        </div>

        {/* Audio Toggle & Quick Presets */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 border transition-all cursor-pointer ${
              soundEnabled
                ? 'bg-[#F27D26]/20 border-[#F27D26] text-[#F27D26]'
                : 'bg-white/5 border-white/10 text-[#E5E5E5]/50'
            }`}
            title="Toggle ceramic ball bearing audio rush"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundEnabled ? 'Whir: On' : 'Whir: Muted'}</span>
          </button>

          <button
            onClick={resetStats}
            className="px-2.5 py-1.5 text-xs font-mono uppercase tracking-wider flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 text-[#E5E5E5]/60 hover:text-white transition-colors cursor-pointer"
            title="Reset telemetry counters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Work Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-center">
        {/* Left Column: Telemetry Gauges (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Realtime RPM Gauge Box */}
          <div className="p-5 bg-black border border-white/15 relative overflow-hidden shadow-lg">
            <div className="flex items-center justify-between text-[#E5E5E5]/60 text-[10px] font-mono uppercase tracking-widest mb-1">
              <span className="flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Angular Velocity</span>
              </span>
              <span className={rpm > 0 ? 'text-emerald-400 font-bold' : 'text-neutral-500'}>
                {rpm > 0 ? 'SPINNING' : 'RESTING'}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black font-mono text-white tracking-tight">
                {rpm}
              </span>
              <span className="text-xs font-mono font-bold text-[#F27D26] uppercase">
                RPM
              </span>
            </div>

            {/* Velocity Bar Meter */}
            <div className="w-full h-1.5 bg-white/10 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#F27D26] via-amber-400 to-rose-500 transition-all duration-75"
                style={{ width: `${Math.min(100, (rpm / 1200) * 100)}%` }}
              />
            </div>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 bg-black/60 border border-white/10">
              <span className="text-[9px] text-[#E5E5E5]/50 uppercase tracking-widest block flex items-center gap-1">
                <Award className="w-3 h-3 text-[#F27D26]" />
                Peak Velocity
              </span>
              <span className="text-lg font-bold text-white mt-0.5 block">
                {maxRpm} <span className="text-[10px] text-[#F27D26]">RPM</span>
              </span>
            </div>

            <div className="p-3 bg-black/60 border border-white/10">
              <span className="text-[9px] text-[#E5E5E5]/50 uppercase tracking-widest block flex items-center gap-1">
                <Activity className="w-3 h-3 text-emerald-400" />
                Total Spins
              </span>
              <span className="text-lg font-bold text-white mt-0.5 block">
                {totalSpins.toLocaleString()} <span className="text-[10px] text-emerald-400">Revs</span>
              </span>
            </div>

            <div className="p-3 bg-black/60 border border-white/10">
              <span className="text-[9px] text-[#E5E5E5]/50 uppercase tracking-widest block flex items-center gap-1">
                <Timer className="w-3 h-3 text-sky-400" />
                Spin Active
              </span>
              <span className="text-lg font-bold text-white mt-0.5 block">
                {formatTime(sessionTime)}
              </span>
            </div>

            <div className="p-3 bg-black/60 border border-white/10">
              <span className="text-[9px] text-[#E5E5E5]/50 uppercase tracking-widest block flex items-center gap-1">
                <Shield className="w-3 h-3 text-amber-400" />
                Bearing Type
              </span>
              <span className="text-xs font-bold text-white uppercase mt-1 block truncate">
                {bearingType}
              </span>
            </div>
          </div>

          {/* Bearing Resistance Selector */}
          <div className="p-4 bg-black border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-[#E5E5E5]/60 uppercase tracking-widest block">
              Bearing Resistance & Friction
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['ceramic', 'steel', 'magnetic'] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => setBearingType(b)}
                  className={`px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider border transition-colors cursor-pointer text-center ${
                    bearingType === b
                      ? 'bg-[#F27D26] text-black border-[#F27D26] font-black shadow-md'
                      : 'bg-neutral-900 border-white/10 text-[#E5E5E5]/70 hover:border-white/30'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center Column: The Kinetic Spinner Arena (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 sm:p-8 bg-black/90 border border-white/15 relative overflow-hidden shadow-2xl min-h-[360px]">
          {/* Background Radial Glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background: `radial-gradient(circle at center, #F27D26 0%, transparent ${Math.min(70, 30 + rpm / 25)}%)`,
            }}
          />

          {/* Interactive Touch / Drag Canvas Container */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-none"
            style={{ willChange: 'transform' }}
          >
            {/* The Rotating Fidget Spinner SVG */}
            <svg
              ref={spinnerElementRef}
              viewBox="-160 -160 320 320"
              className="w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
              style={{ transformOrigin: 'center center' }}
            >
              {/* DEF GRADIENTS & FILTERS */}
              <defs>
                <linearGradient id={`goldGrad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffb03a" />
                  <stop offset="50%" stopColor="#F27D26" />
                  <stop offset="100%" stopColor="#9a3412" />
                </linearGradient>

                <linearGradient id={`chassisDark-${uniqueId}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#262626" />
                  <stop offset="100%" stopColor="#0f0f0f" />
                </linearGradient>

                <radialGradient id={`bearingCenter-${uniqueId}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="40%" stopColor="#d4d4d4" />
                  <stop offset="70%" stopColor="#525252" />
                  <stop offset="100%" stopColor="#171717" />
                </radialGradient>
              </defs>

              {/* SKIN 1: SOVEREIGN TRI-BLADE (Classic Brass & Obsidian) */}
              {activeSkin === 'sovereign' && (
                <g>
                  {/* 3 Blades at 0, 120, 240 degrees */}
                  {[0, 120, 240].map((rot) => (
                    <g key={rot} transform={`rotate(${rot})`}>
                      {/* Blade Arm */}
                      <path
                        d="M -22 0 C -22 45 -48 70 -48 100 C -48 128 -28 142 0 142 C 28 142 48 128 48 100 C 48 70 22 45 22 0 Z"
                        fill={`url(#chassisDark-${uniqueId})`}
                        stroke="#404040"
                        strokeWidth="1.5"
                      />

                      {/* Brass Counter-Weight Ring */}
                      <circle
                        cx="0"
                        cy="100"
                        r="30"
                        fill="#171717"
                        stroke={`url(#goldGrad-${uniqueId})`}
                        strokeWidth="5"
                      />

                      {/* Inner Brass Core Weight */}
                      <circle cx="0" cy="100" r="16" fill={`url(#goldGrad-${uniqueId})`} />
                      <circle cx="0" cy="100" r="8" fill="#0a0a0a" />

                      {/* Aerodynamic Speed Slits */}
                      <line x1="-12" y1="45" x2="12" y2="45" stroke="#F27D26" strokeWidth="1.5" strokeOpacity="0.7" />
                      <line x1="-8" y1="58" x2="8" y2="58" stroke="#F27D26" strokeWidth="1.5" strokeOpacity="0.4" />
                    </g>
                  ))}

                  {/* Central Hub Outer Ring */}
                  <circle cx="0" cy="0" r="42" fill="#1c1917" stroke={`url(#goldGrad-${uniqueId})`} strokeWidth="3" />
                  {/* Central Gyroscope Cap */}
                  <circle cx="0" cy="0" r="32" fill={`url(#bearingCenter-${uniqueId})`} />
                  <circle cx="0" cy="0" r="22" fill="#000000" stroke="#F27D26" strokeWidth="2" />

                  {/* D9 Logo Inscription */}
                  <text
                    x="0"
                    y="5"
                    fill="#F27D26"
                    fontSize="13"
                    fontWeight="900"
                    fontFamily="monospace"
                    textAnchor="middle"
                    letterSpacing="1"
                  >
                    D9
                  </text>
                </g>
              )}

              {/* SKIN 2: SACRED LOTUS 6-PETAL CHAKRA MANDALA */}
              {activeSkin === 'lotus' && (
                <g>
                  {[0, 60, 120, 180, 240, 300].map((rot, idx) => (
                    <g key={rot} transform={`rotate(${rot})`}>
                      {/* Lotus Petal Curve */}
                      <path
                        d="M 0 0 C -35 40 -40 95 0 135 C 40 95 35 40 0 0 Z"
                        fill={idx % 2 === 0 ? 'rgba(242, 125, 38, 0.25)' : 'rgba(255, 255, 255, 0.12)'}
                        stroke={idx % 2 === 0 ? '#F27D26' : '#ffffff'}
                        strokeWidth="2"
                      />
                      {/* Chakra Node */}
                      <circle
                        cx="0"
                        cy="105"
                        r="12"
                        fill="#0a0a0a"
                        stroke="#F27D26"
                        strokeWidth="3"
                      />
                      <circle cx="0" cy="105" r="5" fill="#F27D26" />
                    </g>
                  ))}

                  <circle cx="0" cy="0" r="36" fill="#000000" stroke="#F27D26" strokeWidth="3" />
                  <circle cx="0" cy="0" r="24" fill="#171717" stroke="#ffffff" strokeWidth="1" />
                  <text
                    x="0"
                    y="4"
                    fill="#ffffff"
                    fontSize="9"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    432Hz
                  </text>
                </g>
              )}

              {/* SKIN 3: TITANIUM CARBON (Aeronautical Stealth) */}
              {activeSkin === 'titanium' && (
                <g>
                  {[0, 120, 240].map((rot) => (
                    <g key={rot} transform={`rotate(${rot})`}>
                      {/* Angular Stealth Geometry */}
                      <polygon
                        points="0,0 -26,30 -38,105 0,140 38,105 26,30"
                        fill="#171717"
                        stroke="#737373"
                        strokeWidth="2"
                      />
                      {/* Industrial Cutouts */}
                      <circle cx="0" cy="98" r="18" fill="#0a0a0a" stroke="#F27D26" strokeWidth="3" />
                      <circle cx="0" cy="50" r="8" fill="#262626" />
                    </g>
                  ))}
                  <circle cx="0" cy="0" r="38" fill="#0a0a0a" stroke="#a3a3a3" strokeWidth="3" />
                  <polygon
                    points="0,-22 18,10 -18,10"
                    fill="none"
                    stroke="#F27D26"
                    strokeWidth="2.5"
                  />
                </g>
              )}

              {/* SKIN 4: NEON CYBER-STROBE */}
              {activeSkin === 'neon' && (
                <g>
                  {[0, 90, 180, 270].map((rot, idx) => (
                    <g key={rot} transform={`rotate(${rot})`}>
                      <path
                        d="M 0 0 C -25 30 -35 85 0 125 C 35 85 25 30 0 0 Z"
                        fill="rgba(6, 182, 212, 0.15)"
                        stroke={idx % 2 === 0 ? '#06b6d4' : '#F27D26'}
                        strokeWidth="3"
                        strokeDasharray="6 3"
                      />
                      <circle cx="0" cy="95" r="14" fill="#080808" stroke="#06b6d4" strokeWidth="3" />
                      <circle cx="0" cy="95" r="6" fill="#F27D26" />
                    </g>
                  ))}
                  <circle cx="0" cy="0" r="34" fill="#050505" stroke="#06b6d4" strokeWidth="3" />
                  <circle cx="0" cy="0" r="14" fill="#F27D26" />
                </g>
              )}
            </svg>
          </div>

          {/* Touch instruction hint */}
          <div className="text-[10px] font-mono text-[#E5E5E5]/50 uppercase tracking-widest mt-2 flex items-center gap-1.5">
            <span>Click & Flick on Spinner to Accelerate</span>
          </div>
        </div>

        {/* Right Column: Controls & Skins Selector (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Quick Impulse Boosters */}
          <div className="p-4 bg-black border border-white/10 space-y-2.5">
            <span className="text-[10px] font-mono uppercase text-[#F27D26] font-bold tracking-wider block">
              Kinetic Impulses
            </span>

            <button
              onClick={() => triggerFlick(400, 1)}
              className="w-full py-2.5 px-3 bg-[#F27D26] hover:bg-[#ff8e38] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#F27D26] transition-all cursor-pointer shadow-md active:scale-95"
            >
              <Zap className="w-3.5 h-3.5 fill-black" />
              <span>Power Flick (+400)</span>
            </button>

            <button
              onClick={() => triggerFlick(1000, 1)}
              className="w-full py-2.5 px-3 bg-white/10 hover:bg-white/20 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/20 transition-all cursor-pointer active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Hyper-Drive (+1000)</span>
            </button>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => triggerFlick(500, -1)}
                className="py-2 px-2 bg-neutral-900 hover:bg-neutral-800 text-[#E5E5E5] text-[10px] font-mono uppercase border border-white/10 transition-colors cursor-pointer"
                title="Reverse Spin"
              >
                Reverse
              </button>

              <button
                onClick={triggerBrake}
                className="py-2 px-2 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-[10px] font-mono uppercase border border-rose-800/40 transition-colors cursor-pointer"
                title="Instant Brake"
              >
                Brake
              </button>
            </div>
          </div>

          {/* Skin / Chassis Selector */}
          <div className="p-4 bg-black border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-[#E5E5E5]/60 uppercase tracking-widest block">
              Chassis Skin
            </span>

            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'sovereign', name: 'Tri-Blade' },
                { id: 'lotus', name: 'Lotus 6P' },
                { id: 'titanium', name: 'Titanium' },
                { id: 'neon', name: 'Neon Strobe' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSkin(s.id as SpinnerSkin)}
                  className={`p-2 text-[10px] font-mono uppercase tracking-wider border transition-all cursor-pointer text-center ${
                    activeSkin === s.id
                      ? 'bg-neutral-800 border-[#F27D26] text-[#F27D26] font-bold shadow'
                      : 'bg-neutral-950 border-white/10 text-[#E5E5E5]/60 hover:text-white'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Micro Dissolution Note */}
          <div className="p-3 bg-white/5 border border-white/10 text-[10px] text-[#E5E5E5]/60 font-mono leading-relaxed">
            <strong className="text-white block mb-0.5">Tactile Dissolution:</strong>
            Fidget spinning channels excess kinetic energy, grounding attention during 6-minute D9 recovery breaks.
          </div>
        </div>
      </div>
    </div>
  );
}
