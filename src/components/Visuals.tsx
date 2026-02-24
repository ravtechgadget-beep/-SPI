import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'motion/react';

const VisualContainer: React.FC<{ children: React.ReactNode, title?: string }> = ({ children, title }) => (
  <div className="flex flex-col items-center p-6 bg-zinc-950 rounded-xl border border-white/5 w-full shadow-2xl relative overflow-hidden group">
    {/* Technical Grid Background */}
    <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
         style={{ backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
    
    {/* Subtle Glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

    {title && (
      <div className="w-full flex justify-between items-center mb-6 border-b border-white/5 pb-3 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.2em] font-bold">{title}</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-1 h-1 bg-white/10 rounded-full" />
          <div className="w-1 h-1 bg-white/10 rounded-full" />
        </div>
      </div>
    )}
    <div className="relative z-10 w-full flex flex-col items-center">
      {children}
    </div>
  </div>
);

export const LongitudinalWaveVisual: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(p => (p + 0.1) % (Math.PI * 2));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    const width = 400;
    const height = 150;
    const numParticles = 60;
    const spacing = width / numParticles;

    const particles = Array.from({ length: numParticles }, (_, i) => ({
      baseX: i * spacing + 20,
      y: height / 2 + (Math.random() - 0.5) * 10
    }));

    svg.selectAll('circle')
      .data(particles)
      .join('circle')
      .attr('r', 2.5)
      .attr('fill', (d, i) => {
        const displacement = Math.sin(phase - i * 0.4);
        return displacement > 0.5 ? '#10b981' : displacement < -0.5 ? '#3b82f6' : '#94a3b8';
      })
      .attr('opacity', (d, i) => {
        const displacement = Math.sin(phase - i * 0.4);
        return 0.3 + Math.abs(displacement) * 0.7;
      })
      .attr('cy', d => d.y)
      .attr('cx', (d, i) => d.baseX + Math.sin(phase - i * 0.4) * 12);

    const line = d3.line<{x: number, y: number}>()
      .x(d => d.x)
      .y(d => d.y)
      .curve(d3.curveBasis);

    const waveData = Array.from({ length: 100 }, (_, i) => ({
      x: (i / 100) * width,
      y: height / 2 + Math.sin(phase - (i / 100) * Math.PI * 8) * 40
    }));

    svg.selectAll('path.wave')
      .data([waveData])
      .join('path')
      .attr('class', 'wave')
      .attr('d', line)
      .attr('fill', 'none')
      .attr('stroke', '#10b981')
      .attr('stroke-width', 1)
      .attr('opacity', 0.2);

  }, [phase]);

  return (
    <VisualContainer title="Particle Motion Simulation">
      <svg ref={svgRef} width="400" height="150" className="overflow-visible" />
      <div className="mt-4 text-[9px] font-mono text-white/40 flex gap-6 uppercase tracking-widest">
        <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div> Compression</span>
        <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500/20 rounded-full"></div> Rarefaction</span>
      </div>
    </VisualContainer>
  );
};

export const WaveParametersVisual: React.FC = () => {
  const [freq, setFreq] = useState(2);
  const [amp, setAmp] = useState(30);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    const width = 400;
    const height = 150;
    
    const line = d3.line<{x: number, y: number}>()
      .x(d => d.x)
      .y(d => d.y);

    const data = Array.from({ length: 200 }, (_, i) => ({
      x: (i / 200) * width,
      y: height / 2 + Math.sin((i / 200) * Math.PI * 2 * freq) * amp
    }));

    svg.selectAll('path.main-wave')
      .data([data])
      .join('path')
      .attr('class', 'main-wave')
      .attr('d', line)
      .attr('fill', 'none')
      .attr('stroke', 'url(#wave-gradient)')
      .attr('stroke-width', 3)
      .attr('stroke-linecap', 'round')
      .attr('filter', 'url(#glow)');

    // Add gradient and filter definitions
    const defs = svg.selectAll('defs').data([0]).join('defs');
    
    const gradient = defs.selectAll('linearGradient#wave-gradient').data([0]).join('linearGradient')
      .attr('id', 'wave-gradient')
      .attr('x1', '0%').attr('y1', '0%').attr('x2', '100%').attr('y2', '0%');
    
    gradient.selectAll('stop').data([
      { offset: '0%', color: '#6366f1' },
      { offset: '50%', color: '#a855f7' },
      { offset: '100%', color: '#6366f1' }
    ]).join('stop')
      .attr('offset', d => d.offset)
      .attr('stop-color', d => d.color);

    const filter = defs.selectAll('filter#glow').data([0]).join('filter')
      .attr('id', 'glow')
      .attr('x', '-20%').attr('y', '-20%').attr('width', '140%').attr('height', '140%');
    
    filter.selectAll('feGaussianBlur').data([0]).join('feGaussianBlur')
      .attr('stdDeviation', '2')
      .attr('result', 'blur');
    
    filter.selectAll('feMerge').data([0]).join('feMerge')
      .selectAll('feMergeNode').data(['blur', 'SourceGraphic']).join('feMergeNode')
      .attr('in', d => d);

    // Draw amplitude markers
    svg.selectAll('line.amp')
      .data([amp])
      .join('line')
      .attr('class', 'amp')
      .attr('x1', width / 4)
      .attr('x2', width / 4)
      .attr('y1', height / 2)
      .attr('y2', height / 2 - amp)
      .attr('stroke', '#f43f5e')
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '4,4');

    svg.selectAll('text.amp-label')
      .data([amp])
      .join('text')
      .attr('class', 'amp-label')
      .attr('x', width / 4 + 10)
      .attr('y', height / 2 - amp / 2)
      .attr('fill', '#f43f5e')
      .attr('font-size', '9px')
      .attr('font-family', 'monospace')
      .text('AMP');

  }, [freq, amp]);

  return (
    <VisualContainer title="Wave Parameter Modulator">
      <svg ref={svgRef} width="400" height="150" className="overflow-visible" />
      <div className="grid grid-cols-2 gap-8 mt-6 w-full max-w-sm">
        <div className="flex flex-col">
          <div className="flex justify-between mb-2">
            <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Frequency</label>
            <span className="text-[9px] font-mono text-indigo-400">{freq.toFixed(1)} MHz</span>
          </div>
          <input type="range" min="1" max="10" step="0.1" value={freq} onChange={e => setFreq(Number(e.target.value))} className="accent-indigo-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between mb-2">
            <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Amplitude</label>
            <span className="text-[9px] font-mono text-rose-400">{amp} dB</span>
          </div>
          <input type="range" min="5" max="60" step="1" value={amp} onChange={e => setAmp(Number(e.target.value))} className="accent-rose-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
        </div>
      </div>
      <div className="mt-6 p-3 bg-white/5 border border-white/10 rounded w-full grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-[8px] text-white/30 uppercase mb-1">Period</div>
          <div className="text-xs font-mono text-white/80">{(1/freq).toFixed(2)} µs</div>
        </div>
        <div>
          <div className="text-[8px] text-white/30 uppercase mb-1">Wavelength</div>
          <div className="text-xs font-mono text-white/80">{(1.54/freq).toFixed(2)} mm</div>
        </div>
        <div>
          <div className="text-[8px] text-white/30 uppercase mb-1">Power</div>
          <div className="text-xs font-mono text-white/80">{(amp * amp / 100).toFixed(1)} mW</div>
        </div>
      </div>
    </VisualContainer>
  );
};

export const PulseEchoPrincipleVisual: React.FC = () => {
  const [depth, setDepth] = useState(5); // cm
  const [isPulsing, setIsPulsing] = useState(false);
  const [pulsePos, setPulsePos] = useState(0);
  const [echoPos, setEchoPos] = useState(-1);

  const startPulse = () => {
    if (isPulsing) return;
    setIsPulsing(true);
    setPulsePos(0);
    setEchoPos(-1);
  };

  useEffect(() => {
    if (!isPulsing) return;
    const speed = 0.4;
    const interval = setInterval(() => {
      setPulsePos(prev => {
        if (prev >= depth * 20) {
          if (echoPos === -1) setEchoPos(depth * 20);
          return prev;
        }
        return prev + speed;
      });

      if (echoPos !== -1) {
        setEchoPos(prev => {
          if (prev <= 0) {
            setIsPulsing(false);
            return -1;
          }
          return prev - speed;
        });
      }
    }, 10);
    return () => clearInterval(interval);
  }, [isPulsing, depth, echoPos]);

  return (
    <VisualContainer title="Pulse-Echo Timing Simulation">
      <div className="relative w-full h-32 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6">
        {/* Transducer */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-16 bg-zinc-700 rounded-r border-r-2 border-indigo-500 z-10 shadow-[4px_0_10px_rgba(99,102,241,0.3)]" />
        
        {/* Target */}
        <div 
          className="absolute top-1/2 -translate-y-1/2 w-2 h-16 bg-zinc-800 border-l-2 border-zinc-600 cursor-ew-resize hover:border-emerald-500 transition-colors z-10"
          style={{ left: `${depth * 20 + 20}px` }}
          onMouseDown={(e) => {
            const startX = e.clientX;
            const startDepth = depth;
            const onMouseMove = (moveEvent: MouseEvent) => {
              const delta = (moveEvent.clientX - startX) / 20;
              setDepth(Math.max(1, Math.min(15, startDepth + delta)));
            };
            const onMouseUp = () => {
              window.removeEventListener('mousemove', onMouseMove);
              window.removeEventListener('mouseup', onMouseUp);
            };
            window.addEventListener('mousemove', onMouseMove);
            window.addEventListener('mouseup', onMouseUp);
          }}
        >
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-white/30 uppercase">Reflector</div>
        </div>

        {/* Pulse */}
        {isPulsing && pulsePos < depth * 20 && (
          <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-indigo-500/50 blur-sm rounded-full" style={{ left: `${pulsePos + 20}px` }} />
        )}

        {/* Echo */}
        {echoPos !== -1 && (
          <div className="absolute top-1/2 -translate-y-1/2 w-4 h-8 bg-emerald-500/50 blur-sm rounded-full" style={{ left: `${echoPos + 20}px` }} />
        )}
        
        {/* Scale */}
        <div className="absolute bottom-2 left-20 right-4 h-px bg-white/10">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="absolute h-1 w-px bg-white/20" style={{ left: `${i * 20}px` }}>
              <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[7px] font-mono text-white/20">{i}</span>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={startPulse}
        disabled={isPulsing}
        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-white rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95"
      >
        Transmit Pulse
      </button>

      <div className="mt-6 grid grid-cols-2 gap-8 w-full max-w-sm mb-6">
        <div className="flex flex-col items-center">
          <div className="text-[8px] text-white/30 uppercase mb-1">Target Depth</div>
          <div className="text-lg font-mono text-white/90">{depth.toFixed(1)} <span className="text-[10px] opacity-50">cm</span></div>
        </div>
        <div className="flex flex-col items-center border-l border-white/10">
          <div className="text-[8px] text-white/30 uppercase mb-1">Round Trip Time</div>
          <div className="text-lg font-mono text-emerald-400">{(depth * 13).toFixed(0)} <span className="text-[10px] opacity-50">µs</span></div>
        </div>
      </div>

      {/* A-Mode Display */}
      <div className="w-full h-24 bg-zinc-950 rounded border border-white/10 relative p-4 overflow-hidden">
        <div className="absolute top-2 left-2 text-[7px] font-mono text-white/20 uppercase tracking-widest">A-Mode (Amplitude)</div>
        <svg width="100%" height="100%" viewBox="0 0 320 60" className="overflow-visible">
          {/* Baseline */}
          <line x1="0" y1="50" x2="320" y2="50" stroke="white" strokeOpacity="0.1" strokeWidth="1" />
          
          {/* Main Bang (Transmitted Pulse) */}
          <motion.path 
            d="M0,50 L5,10 L10,50" 
            fill="none" 
            stroke="#6366f1" 
            strokeWidth="2"
            animate={{ 
              opacity: isPulsing && pulsePos < 10 ? [0.3, 1, 0.3] : 0.2,
              scaleY: isPulsing && pulsePos < 10 ? [1, 1.4, 1] : 1,
              stroke: isPulsing && pulsePos < 10 ? '#818cf8' : '#6366f1'
            }}
          />

          {/* Echo Spike at Reflector Depth */}
          <motion.path 
            d={`M${depth * 20 - 5},50 L${depth * 20},15 L${depth * 20 + 5},50`} 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2"
            animate={{ 
              opacity: (echoPos !== -1 && echoPos < 10) ? 1 : 0.1,
              scaleY: (echoPos !== -1 && echoPos < 10) ? [1, 1.5, 1] : 1,
              stroke: (echoPos !== -1 && echoPos < 10) ? '#34d399' : '#10b981'
            }}
            className="transition-all duration-200"
          />

          {/* Scanning Indicator */}
          {isPulsing && (
            <motion.line 
              x1={pulsePos} y1="0" x2={pulsePos} y2="50" 
              stroke="white" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="2,2"
            />
          )}
          {echoPos !== -1 && (
            <motion.line 
              x1={echoPos} y1="0" x2={echoPos} y2="50" 
              stroke="emerald-500" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="2,2"
            />
          )}
        </svg>
        <div className="absolute bottom-2 right-2 text-[6px] font-mono text-white/10 uppercase">Time →</div>
      </div>
    </VisualContainer>
  );
};

export const DopplerPrincipleVisual: React.FC = () => {
  const [velocity, setVelocity] = useState(50);
  const [angle, setAngle] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(p => (p + 0.1) % (Math.PI * 2));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const getShiftedFreq = () => {
    const baseFreq = 2;
    const shift = (velocity / 100) * Math.cos(angle * Math.PI / 180);
    return baseFreq + shift;
  };

  const shiftedFreq = getShiftedFreq();

  return (
    <VisualContainer title="Doppler Shift Analysis">
      <div className="relative w-full h-32 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        <div className="absolute left-4 top-4 text-[8px] font-mono text-indigo-400 uppercase tracking-widest">Transducer (TX)</div>
        
        <svg width="100%" height="100%" className="overflow-visible">
          <path 
            d={d3.line<{x: number, y: number}>().x(d => d.x).y(d => d.y)(
              Array.from({ length: 150 }, (_, i) => ({
                x: i * 3,
                y: 64 + Math.sin(phase - (i / 10) * Math.PI * 2 * shiftedFreq) * 25
              }))
            ) || ''}
            fill="none"
            stroke={shiftedFreq > 2 ? '#f43f5e' : shiftedFreq < 2 ? '#3b82f6' : '#6366f1'}
            strokeWidth="2"
            className="transition-colors duration-500"
          />
        </svg>

        <div className="absolute right-4 bottom-4 text-[9px] font-mono text-white/40 uppercase tracking-widest">
          {velocity > 0 ? 'Moving Away (Redshift)' : velocity < 0 ? 'Moving Toward (Blueshift)' : 'Stationary'}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 w-full max-w-sm mb-6">
        <div className="flex flex-col">
          <div className="flex justify-between mb-2">
            <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Velocity</label>
            <span className="text-[9px] font-mono text-white/80">{velocity} cm/s</span>
          </div>
          <input type="range" min="-100" max="100" value={velocity} onChange={e => setVelocity(Number(e.target.value))} className="accent-indigo-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between mb-2">
            <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Angle (θ)</label>
            <span className="text-[9px] font-mono text-white/80">{angle}°</span>
          </div>
          <input type="range" min="0" max="90" value={angle} onChange={e => setAngle(Number(e.target.value))} className="accent-indigo-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full p-3 bg-white/5 border border-white/10 rounded">
        <div className="text-center">
          <div className="text-[8px] text-white/30 uppercase mb-1">Cosine(θ)</div>
          <div className="text-sm font-mono text-white/80">{Math.cos(angle * Math.PI / 180).toFixed(2)}</div>
        </div>
        <div className="text-center border-l border-white/10">
          <div className="text-[8px] text-white/30 uppercase mb-1">Freq Shift</div>
          <div className={`text-sm font-mono ${shiftedFreq > 2 ? 'text-rose-400' : shiftedFreq < 2 ? 'text-blue-400' : 'text-white/80'}`}>
            {(shiftedFreq - 2).toFixed(2)} <span className="text-[10px] opacity-50">kHz</span>
          </div>
        </div>
      </div>
    </VisualContainer>
  );
};

export const VisualPlaceholder: React.FC<{ id: string }> = ({ id }) => (
  <VisualContainer title="Interactive Simulation">
    <div className="flex flex-col items-center justify-center p-8 bg-zinc-900/50 rounded-lg border border-zinc-800 border-dashed aspect-video text-zinc-500 w-full">
      <div className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2 opacity-50">Component ID</div>
      <div className="text-xl font-serif italic text-white/80">{id}</div>
      <div className="mt-4 text-[10px] text-zinc-600 uppercase tracking-widest">Simulation under development</div>
    </div>
  </VisualContainer>
);

export const TissueInteractionVisual: React.FC = () => {
  const [impedance1, setImpedance1] = useState(1.5);
  const [impedance2, setImpedance2] = useState(1.6);
  
  const reflectionCoefficient = Math.pow((impedance2 - impedance1) / (impedance2 + impedance1), 2);
  const transmissionCoefficient = 1 - reflectionCoefficient;

  return (
    <VisualContainer title="Acoustic Interface Simulation">
      <div className="relative w-full h-40 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex">
        <div className="flex-1 bg-white/5 flex flex-col items-center justify-center border-r border-white/20">
          <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">Medium 1</div>
          <div className="text-xs font-mono text-white/60">{impedance1.toFixed(1)} MRayls</div>
        </div>
        <div className="flex-1 bg-white/[0.02] flex flex-col items-center justify-center">
          <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1">Medium 2</div>
          <div className="text-xs font-mono text-white/60">{impedance2.toFixed(1)} MRayls</div>
        </div>
        
        {/* Incident Beam */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-1 bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
        
        {/* Reflected Beam */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-1 bg-rose-500 origin-right transition-all" 
          style={{ 
            opacity: Math.min(1, reflectionCoefficient * 10 + 0.1),
            transform: `translateY(-12px) scaleX(-1)`,
            height: `${Math.max(1, reflectionCoefficient * 10)}px`
          }} 
        />
        
        {/* Transmitted Beam */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-y-1/2 w-1/2 h-1 bg-indigo-500 transition-all" 
          style={{ 
            opacity: transmissionCoefficient,
            height: `${Math.max(1, transmissionCoefficient * 4)}px`
          }} 
        />
      </div>

      <div className="grid grid-cols-2 gap-8 w-full max-w-sm mb-6">
        <div className="flex flex-col">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">Z1 Impedance</label>
          <input type="range" min="1" max="5" step="0.1" value={impedance1} onChange={e => setImpedance1(Number(e.target.value))} className="accent-indigo-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
        </div>
        <div className="flex flex-col">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">Z2 Impedance</label>
          <input type="range" min="1" max="5" step="0.1" value={impedance2} onChange={e => setImpedance2(Number(e.target.value))} className="accent-indigo-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full p-3 bg-white/5 border border-white/10 rounded">
        <div className="text-center">
          <div className="text-[8px] text-white/30 uppercase mb-1">Reflection (IRC)</div>
          <div className="text-sm font-mono text-rose-400">{(reflectionCoefficient * 100).toFixed(2)}%</div>
        </div>
        <div className="text-center border-l border-white/10">
          <div className="text-[8px] text-white/30 uppercase mb-1">Transmission (ITC)</div>
          <div className="text-sm font-mono text-indigo-400">{(transmissionCoefficient * 100).toFixed(2)}%</div>
        </div>
      </div>
    </VisualContainer>
  );
};

export const TransducerAnatomyVisual: React.FC = () => {
  return (
    <VisualContainer title="Transducer Internal Architecture">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        <div className="flex flex-col items-center relative">
          {/* Cable */}
          <div className="w-2 h-12 bg-zinc-700 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
          {/* Housing */}
          <div className="w-28 h-36 bg-zinc-800 border border-zinc-600 rounded-t-xl relative flex flex-col items-center p-2 shadow-2xl">
            <div className="w-full h-14 bg-zinc-700/50 rounded-sm mb-1 flex items-center justify-center border border-white/5">
              <span className="text-[7px] font-mono text-white/20 uppercase">Backing Material</span>
            </div>
            <div className="w-full h-6 bg-indigo-500 rounded-sm mb-1 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-white/20">
              <span className="text-[7px] font-mono text-white uppercase font-bold">PZT Crystal</span>
            </div>
            <div className="w-full h-3 bg-emerald-500 rounded-sm mb-1 flex items-center justify-center border border-white/20">
              <span className="text-[6px] font-mono text-white uppercase">Matching Layer</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-400 rounded-sm flex items-center justify-center">
              <span className="text-[5px] font-mono text-zinc-900 uppercase font-bold">Acoustic Lens</span>
            </div>
          </div>
        </div>
        
        <div className="absolute right-4 top-4 space-y-3">
          <div className="flex items-center gap-2 text-[8px] font-mono text-white/40 uppercase tracking-widest">
            <div className="w-2 h-2 bg-indigo-500 rounded-sm shadow-[0_0_5px_rgba(99,102,241,0.5)]"></div> Active Element
          </div>
          <div className="flex items-center gap-2 text-[8px] font-mono text-white/40 uppercase tracking-widest">
            <div className="w-2 h-2 bg-zinc-700 rounded-sm"></div> Damping Block
          </div>
          <div className="flex items-center gap-2 text-[8px] font-mono text-white/40 uppercase tracking-widest">
            <div className="w-2 h-2 bg-emerald-500 rounded-sm"></div> Impedance Match
          </div>
        </div>
      </div>
      <p className="text-[9px] font-mono text-white/30 text-center uppercase tracking-[0.15em] leading-relaxed max-w-xs">
        The matching layer is <span className="text-emerald-400">1/4 wavelength</span> thick to optimize sound transmission into the body.
      </p>
    </VisualContainer>
  );
};

export const ArrayTypesVisual: React.FC = () => {
  const [type, setType] = useState<'linear' | 'phased' | 'convex'>('linear');

  return (
    <VisualContainer title="Transducer Array Geometry">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        <svg width="240" height="160" className="overflow-visible">
          <defs>
            <linearGradient id="beamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {type === 'linear' && (
            <motion.rect 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              x="60" y="30" width="120" height="110" fill="url(#beamGrad)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,2" 
            />
          )}
          {type === 'phased' && (
            <motion.path 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              d="M120,30 L220,140 L20,140 Z" fill="url(#beamGrad)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,2" 
            />
          )}
          {type === 'convex' && (
            <motion.path 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              d="M80,30 Q120,10 160,30 L220,140 Q120,160 20,140 Z" fill="url(#beamGrad)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,2" 
            />
          )}
          
          {/* Elements */}
          <rect x="60" y="20" width="120" height="12" fill="#312e81" rx="2" />
          <div className="flex gap-1 absolute top-[22px] left-[65px] w-[110px]">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="w-1.5 h-8 bg-indigo-500/80 rounded-sm" />
            ))}
          </div>
        </svg>
      </div>

      <div className="flex gap-3 mb-6">
        {(['linear', 'phased', 'convex'] as const).map(t => (
          <button 
            key={t}
            onClick={() => setType(t)}
            className={`px-4 py-1.5 rounded-sm text-[9px] font-bold uppercase tracking-[0.2em] transition-all border ${
              type === t ? 'bg-indigo-600 text-white border-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.4)]' : 'bg-white/5 text-white/40 border-white/10 hover:bg-white/10'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="text-[9px] font-mono text-white/40 text-center uppercase tracking-widest leading-relaxed">
        {type === 'linear' && 'Linear: Rectangular format. High frequency, superficial imaging.'}
        {type === 'phased' && 'Phased: Vector format. Small footprint, cardiac applications.'}
        {type === 'convex' && 'Convex: Curved format. Large field of view, deep abdominal.'}
      </div>
    </VisualContainer>
  );
};

export const BeamFocusingVisual: React.FC = () => {
  const [focusDepth, setFocusDepth] = useState(80);

  return (
    <VisualContainer title="Beam Profile & Focal Zone">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        <svg width="320" height="160" className="overflow-visible">
          <defs>
            <radialGradient id="focalGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
            </radialGradient>
          </defs>
          
          {/* Beam Path */}
          <path 
            d={`M20,45 L${focusDepth + 20},80 L20,115 Z`} 
            fill="rgba(99, 102, 241, 0.15)" 
            stroke="#6366f1" 
            strokeWidth="1" 
            className="transition-all duration-300"
          />
          <path 
            d={`M${focusDepth + 20},80 L300,45 L300,115 Z`} 
            fill="rgba(99, 102, 241, 0.05)" 
            stroke="#6366f1" 
            strokeWidth="1" 
            strokeDasharray="4,4"
            className="transition-all duration-300"
          />
          
          {/* Focal Point Glow */}
          <circle cx={focusDepth + 20} cy={80} r="15" fill="url(#focalGlow)" className="transition-all duration-300" />
          <circle cx={focusDepth + 20} cy={80} r="3" fill="#f43f5e" className="transition-all duration-300 shadow-[0_0_10px_#f43f5e]" />
          
          {/* Transducer */}
          <rect x="0" y="40" width="20" height="80" fill="#1e1b4b" rx="2" stroke="#4338ca" strokeWidth="1" />
          
          <text x={focusDepth + 20} y="140" fill="#f43f5e" fontSize="8" fontFamily="monospace" textAnchor="middle" className="uppercase tracking-widest opacity-50">Focal Zone</text>
        </svg>
      </div>

      <div className="flex flex-col w-full max-w-xs mb-6">
        <div className="flex justify-between mb-2">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Focus Depth</label>
          <span className="text-[9px] font-mono text-rose-400">{(focusDepth/10).toFixed(1)} cm</span>
        </div>
        <input type="range" min="30" max="250" value={focusDepth} onChange={e => setFocusDepth(Number(e.target.value))} className="accent-rose-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
      </div>

      <div className="text-[9px] font-mono text-white/40 text-center uppercase tracking-widest leading-relaxed">
        Lateral resolution is <span className="text-rose-400 font-bold">optimized</span> at the focal point where the beam diameter is narrowest.
      </div>
    </VisualContainer>
  );
};

export const PropagationArtifactsVisual: React.FC = () => {
  return (
    <VisualContainer title="Propagation Artifact: Reverberation">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        {/* Strong Reflector */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-40 h-3 bg-white/80 rounded-sm shadow-[0_0_15px_rgba(255,255,255,0.5)] z-20">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-white/50 uppercase">Strong Reflector</div>
        </div>
        
        {/* Reverberation lines */}
        <div className="space-y-8 mt-12">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
            className="w-40 h-1 bg-white/40 rounded-sm border-t border-white/10" 
          />
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 0.3 }}
            className="w-40 h-1 bg-white/20 rounded-sm border-t border-white/5" 
          />
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 0.1 }}
            className="w-40 h-1 bg-white/10 rounded-sm" 
          />
        </div>
        
        <div className="absolute bottom-4 right-4 text-[9px] font-mono text-white/20 uppercase tracking-widest">False Echoes</div>
      </div>
      <p className="text-[9px] font-mono text-white/40 text-center uppercase tracking-[0.15em] leading-relaxed max-w-xs">
        Sound bouncing between two strong reflectors creates <span className="text-white/80">equally spaced</span> false interfaces.
      </p>
    </VisualContainer>
  );
};

export const AttenuationArtifactsVisual: React.FC = () => {
  return (
    <VisualContainer title="Attenuation Artifacts">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex gap-6 p-6">
        <div className="flex-1 flex flex-col items-center">
          <div className="text-[8px] font-mono text-white/30 uppercase mb-4">High Attenuator</div>
          <div className="w-14 h-14 rounded-full bg-zinc-400 border border-white/20 shadow-[0_0_10px_rgba(255,255,255,0.2)] z-10" />
          <div className="w-14 h-24 bg-black/80 blur-md -mt-2" />
          <div className="text-[9px] font-mono text-rose-400 mt-2 uppercase">Shadowing</div>
        </div>
        <div className="flex-1 flex flex-col items-center border-l border-white/5">
          <div className="text-[8px] font-mono text-white/30 uppercase mb-4">Low Attenuator</div>
          <div className="w-14 h-14 rounded-full bg-blue-400/20 border border-blue-400/50 shadow-[0_0_15px_rgba(96,165,250,0.3)] z-10" />
          <div className="w-14 h-24 bg-white/10 blur-md -mt-2" />
          <div className="text-[9px] font-mono text-emerald-400 mt-2 uppercase">Enhancement</div>
        </div>
      </div>
      <p className="text-[9px] font-mono text-white/40 text-center uppercase tracking-[0.15em] leading-relaxed max-w-xs">
        Shadowing occurs behind <span className="text-rose-400">strong absorbers</span>. Enhancement occurs behind <span className="text-emerald-400">fluid-filled</span> structures.
      </p>
    </VisualContainer>
  );
};

export const BioeffectMechanismsVisual: React.FC = () => {
  const [mode, setMode] = useState<'thermal' | 'mechanical'>('thermal');

  return (
    <VisualContainer title="Bioeffect Interaction Mechanisms">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        {mode === 'thermal' ? (
          <div className="relative w-28 h-28 bg-rose-500/10 rounded-full flex items-center justify-center">
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-rose-500/20 rounded-full blur-xl" 
            />
            <div className="w-16 h-16 bg-rose-500/40 rounded-full border border-rose-400/50 shadow-[0_0_30px_rgba(244,63,94,0.4)]" />
            <div className="absolute -top-4 text-[9px] font-mono text-rose-400 uppercase tracking-widest">Absorption → Heat</div>
          </div>
        ) : (
          <div className="relative flex gap-4 items-center">
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="w-8 h-8 bg-blue-400/40 rounded-full border border-blue-300/50 shadow-[0_0_20px_rgba(96,165,250,0.4)]" 
            />
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
              className="w-12 h-12 bg-blue-400/20 rounded-full border border-blue-300/30" 
            />
            <div className="absolute -top-12 left-0 text-[9px] font-mono text-blue-400 uppercase tracking-widest">Cavitation (Bubbles)</div>
          </div>
        )}
      </div>

      <div className="flex gap-3 mb-6">
        {(['thermal', 'mechanical'] as const).map(m => (
          <button 
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-1.5 rounded-sm text-[9px] font-bold uppercase tracking-[0.2em] transition-all border ${
              mode === m ? 'bg-indigo-600 text-white border-indigo-400' : 'bg-white/5 text-white/40 border-white/10 hover:bg-white/10'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <p className="text-[9px] font-mono text-white/40 text-center uppercase tracking-[0.15em] leading-relaxed max-w-xs">
        {mode === 'thermal' ? 'Thermal: Temperature rise from wave absorption.' : 'Mechanical: Micro-bubble formation from pressure oscillations.'}
      </p>
    </VisualContainer>
  );
};

export const SafetyIndicesVisual: React.FC = () => {
  const [power, setPower] = useState(50);
  return (
    <VisualContainer title="Real-Time Safety Monitoring">
      <div className="grid grid-cols-2 gap-6 w-full mb-6">
        <div className="p-5 bg-zinc-950 rounded border border-white/10 flex flex-col items-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-rose-500 opacity-20" />
          <div className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mb-2">Thermal Index (TI)</div>
          <div className={`text-3xl font-mono font-bold transition-colors ${power > 80 ? 'text-rose-500' : 'text-emerald-500'}`}>
            {(power / 40).toFixed(1)}
          </div>
          <div className="mt-2 text-[7px] font-mono text-white/20 uppercase">Estimated Heating</div>
        </div>
        <div className="p-5 bg-zinc-950 rounded border border-white/10 flex flex-col items-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-rose-500 opacity-20" />
          <div className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold mb-2">Mechanical Index (MI)</div>
          <div className={`text-3xl font-mono font-bold transition-colors ${power > 80 ? 'text-rose-500' : 'text-emerald-500'}`}>
            {(power / 60).toFixed(1)}
          </div>
          <div className="mt-2 text-[7px] font-mono text-white/20 uppercase">Cavitation Risk</div>
        </div>
      </div>
      <div className="flex flex-col w-full max-w-xs mb-6">
        <div className="flex justify-between mb-2">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Output Power</label>
          <span className="text-[9px] font-mono text-white/80">{power}%</span>
        </div>
        <input type="range" min="0" max="100" value={power} onChange={e => setPower(Number(e.target.value))} className="accent-indigo-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
      </div>
      <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded w-full">
        <p className="text-[9px] font-mono text-rose-400/80 text-center uppercase tracking-widest">
          ALARA Principle: Use minimum power for diagnostic quality.
        </p>
      </div>
    </VisualContainer>
  );
};

export const FlowPatternsVisual: React.FC = () => {
  const [type, setType] = useState<'laminar' | 'turbulent'>('laminar');
  return (
    <VisualContainer title="Hemodynamic Flow Dynamics">
      <div className="relative w-full h-32 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 100%' }} />
        
        {type === 'laminar' ? (
          <div className="w-full h-full flex flex-col justify-around p-4">
            {[1, 2, 3, 4, 5].map(i => {
              const speed = 1 + (3 - Math.abs(3 - i)) * 0.5;
              const colors = ['#6366f1', '#818cf8', '#a855f7', '#818cf8', '#6366f1'];
              const color = colors[i - 1];
              return (
                <motion.div 
                  key={i}
                  className="h-1 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.3)]"
                  animate={{ x: [-20, 420] }}
                  transition={{ duration: 3 / speed, repeat: Infinity, ease: "linear" }}
                  style={{ width: '30px', backgroundColor: color }}
                />
              );
            })}
          </div>
        ) : (
          <div className="w-full h-full relative">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div 
                key={i}
                className="absolute w-2 h-2 rounded-full blur-[1px]"
                animate={{ 
                  x: [Math.random() * 400, Math.random() * 400],
                  y: [Math.random() * 100, Math.random() * 100],
                  rotate: [0, 360],
                  scale: [1, 1.5, 1],
                  backgroundColor: ['#f43f5e', '#fb7185', '#fda4af', '#f43f5e'][Math.floor(Math.random() * 4)]
                }}
                transition={{ duration: 0.5 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-3 mb-6">
        {(['laminar', 'turbulent'] as const).map(t => (
          <button 
            key={t}
            onClick={() => setType(t)}
            className={`px-4 py-1.5 rounded-sm text-[9px] font-bold uppercase tracking-[0.2em] transition-all border ${
              type === t ? 'bg-indigo-600 text-white border-indigo-400' : 'bg-white/5 text-white/40 border-white/10 hover:bg-white/10'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <p className="text-[9px] font-mono text-white/40 text-center uppercase tracking-[0.15em] leading-relaxed max-w-xs">
        {type === 'laminar' ? 'Laminar: Parabolic velocity profile. Fastest in center.' : 'Turbulent: Disorganized flow with spectral broadening.'}
      </p>
    </VisualContainer>
  );
};

export const AxialResolutionVisual: React.FC = () => {
  const [freq, setFreq] = useState(5);
  return (
    <VisualContainer title="Axial (Longitudinal) Resolution">
      <div className="relative w-full h-32 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        <div className="flex gap-1 items-center">
          {Array.from({ length: Math.max(2, Math.floor(15/freq)) }).map((_, i) => {
            const colors = ['#6366f1', '#818cf8', '#a855f7', '#d946ef', '#ec4899'];
            const color = colors[Math.min(colors.length - 1, Math.floor(freq / 3))];
            return (
              <motion.div 
                key={i} 
                animate={{ opacity: [0.3, 1, 0.3], scaleY: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                className="w-1.5 h-16 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
                style={{ backgroundColor: color }}
              />
            );
          })}
        </div>
        <div className="absolute right-4 top-4 text-[8px] font-mono text-white/30 uppercase tracking-widest">Spatial Pulse Length</div>
      </div>
      <div className="flex flex-col w-full max-w-xs mb-6">
        <div className="flex justify-between mb-2">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Frequency</label>
          <span className="text-[9px] font-mono text-indigo-400">{freq} MHz</span>
        </div>
        <input type="range" min="2" max="15" step="1" value={freq} onChange={e => setFreq(Number(e.target.value))} className="accent-indigo-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
      </div>
      <div className="grid grid-cols-2 gap-4 w-full p-3 bg-white/5 border border-white/10 rounded">
        <div className="text-center">
          <div className="text-[8px] text-white/30 uppercase mb-1">SPL</div>
          <div className="text-sm font-mono text-white/80">{(10 / freq).toFixed(2)} <span className="text-[10px] opacity-50">mm</span></div>
        </div>
        <div className="text-center border-l border-white/10">
          <div className="text-[8px] text-white/30 uppercase mb-1">Axial Res</div>
          <div className="text-sm font-mono text-emerald-400">{(5 / freq).toFixed(2)} <span className="text-[10px] opacity-50">mm</span></div>
        </div>
      </div>
    </VisualContainer>
  );
};

export const ReceiverFunctionsVisual: React.FC = () => {
  const steps = [
    { name: 'Amplification', detail: 'Gain - Overall brightness' },
    { name: 'Compensation', detail: 'TGC - Depth correction' },
    { name: 'Compression', detail: 'Dynamic Range reduction' },
    { name: 'Demodulation', detail: 'Rectification & Smoothing' },
    { name: 'Rejection', detail: 'Low-level noise filter' }
  ];
  return (
    <VisualContainer title="Receiver Processing Pipeline">
      <div className="flex flex-col gap-3 w-full mb-6">
        {steps.map((step, i) => (
          <motion.div 
            key={step.name} 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4 p-3 bg-white/5 border border-white/10 rounded-sm group hover:bg-white/10 transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-500/50 flex items-center justify-center text-[10px] font-bold text-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
              {i + 1}
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-mono text-white/90 uppercase tracking-widest font-bold">{step.name}</div>
              <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest">{step.detail}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="p-3 bg-indigo-500/5 border border-indigo-500/20 rounded w-full">
        <p className="text-[9px] font-mono text-indigo-400/80 text-center uppercase tracking-[0.2em]">
          Mnemonic: <span className="text-white">G</span>et <span className="text-white">T</span>hat <span className="text-white">C</span>at <span className="text-white">D</span>runk <span className="text-white">R</span>ightaway
        </p>
      </div>
    </VisualContainer>
  );
};

export const DopplerModesVisual: React.FC = () => {
  const [mode, setMode] = useState<'PW' | 'CW' | 'Color' | 'Power'>('PW');
  return (
    <VisualContainer title="Doppler Modality Comparison">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        {mode === 'PW' && (
          <div className="flex flex-col items-center w-full px-8">
            <div className="w-full h-32 border-l border-b border-white/10 relative overflow-hidden">
              <motion.path 
                d="M0,64 Q20,10 40,64 T80,64 T120,64 T160,64 T200,64" 
                fill="none" stroke="#6366f1" strokeWidth="2"
                animate={{ pathLength: [0, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="absolute top-4 right-4 text-[7px] font-mono text-white/20 uppercase">Nyquist Limit</div>
              <div className="absolute top-8 right-0 w-full h-px bg-rose-500/20 border-t border-dashed border-rose-500/40" />
            </div>
            <div className="text-[8px] font-mono text-white/30 mt-3 uppercase tracking-widest">Spectral Trace (Gated)</div>
          </div>
        )}
        {mode === 'Color' && (
          <div className="relative">
            <motion.div 
              animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-600 via-zinc-900 to-rose-600 opacity-60 blur-xl" 
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center">
                <div className="text-[8px] font-mono text-white/40 uppercase">Flow Map</div>
              </div>
            </div>
          </div>
        )}
        {mode === 'Power' && (
          <div className="relative">
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}
              className="w-32 h-32 rounded-full bg-orange-500/30 blur-2xl" 
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-[8px] font-mono text-orange-400 uppercase tracking-[0.3em] font-bold">Amplitude Only</div>
            </div>
          </div>
        )}
        {mode === 'CW' && (
          <div className="flex gap-8 items-center h-full py-8">
            <div className="flex flex-col items-center">
              <motion.div animate={{ height: [40, 120, 40] }} transition={{ duration: 0.5, repeat: Infinity }} className="w-1.5 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              <span className="text-[7px] font-mono text-white/20 mt-2 uppercase">TX</span>
            </div>
            <div className="flex flex-col items-center">
              <motion.div animate={{ height: [120, 40, 120] }} transition={{ duration: 0.5, repeat: Infinity }} className="w-1.5 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <span className="text-[7px] font-mono text-white/20 mt-2 uppercase">RX</span>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {(['PW', 'CW', 'Color', 'Power'] as const).map(m => (
          <button 
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-sm text-[9px] font-bold uppercase tracking-[0.2em] transition-all border ${
              mode === m ? 'bg-indigo-600 text-white border-indigo-400' : 'bg-white/5 text-white/40 border-white/10 hover:bg-white/10'
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="text-[9px] font-mono text-white/40 text-center uppercase tracking-widest leading-relaxed">
        {mode === 'PW' && 'Pulsed Wave: Depth specific, aliasing occurs.'}
        {mode === 'CW' && 'Continuous Wave: No aliasing, no depth resolution.'}
        {mode === 'Color' && 'Color Flow: Mean velocity, spatial distribution.'}
        {mode === 'Power' && 'Power Doppler: High sensitivity, no direction.'}
      </div>
    </VisualContainer>
  );
};

export const PhysicalPrinciplesVisual: React.FC = () => {
  const [radius, setRadius] = useState(50);
  return (
    <VisualContainer title="Hemodynamic Principles: Poiseuille's Law">
      <div className="relative w-full h-32 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        <div className="w-full h-px bg-white/10 absolute top-1/2 -translate-y-1/2" />
        <motion.div 
          className="bg-rose-500/40 border-y border-rose-400/50 shadow-[0_0_15px_rgba(244,63,94,0.2)]" 
          animate={{ height: radius / 2 }}
          style={{ width: '100%' }} 
        />
        <div className="absolute right-4 top-4 text-[9px] font-mono text-white/40 uppercase tracking-widest">
          Flow ∝ Radius⁴
        </div>
      </div>
      <div className="flex flex-col w-full max-w-xs mb-6">
        <div className="flex justify-between mb-2">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Vessel Radius</label>
          <span className="text-[9px] font-mono text-rose-400">{radius}%</span>
        </div>
        <input type="range" min="10" max="100" value={radius} onChange={e => setRadius(Number(e.target.value))} className="accent-rose-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
      </div>
      <div className="p-3 bg-white/5 border border-white/10 rounded w-full text-center">
        <div className="text-[8px] text-white/30 uppercase mb-1">Relative Flow Rate</div>
        <div className="text-xl font-mono text-white/90">
          {Math.pow(radius/50, 4).toFixed(1)}x <span className="text-[10px] opacity-50">baseline</span>
        </div>
      </div>
    </VisualContainer>
  );
};

export const LateralResolutionVisual: React.FC = () => {
  const [width, setWidth] = useState(40);
  return (
    <VisualContainer title="Lateral Resolution & Beam Width">
      <div className="relative w-full h-40 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        <div className="flex gap-12 relative z-10">
          <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_8px_white]" />
          <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_8px_white]" />
          <div className="absolute -top-6 left-0 w-full text-center text-[7px] font-mono text-white/20 uppercase">Point Targets</div>
        </div>
        {/* Beam */}
        <motion.div 
          animate={{ width: width }}
          className="absolute top-0 bottom-0 bg-indigo-500/10 border-x border-indigo-500/40 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
        />
      </div>
      <div className="flex flex-col w-full max-w-xs mb-6">
        <div className="flex justify-between mb-2">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Beam Diameter</label>
          <span className="text-[9px] font-mono text-indigo-400">{width} mm</span>
        </div>
        <input type="range" min="5" max="120" value={width} onChange={e => setWidth(Number(e.target.value))} className="accent-indigo-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
      </div>
      <div className={`p-3 rounded w-full text-center border transition-colors ${width < 45 ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-rose-500/5 border-rose-500/20'}`}>
        <div className="text-[9px] font-mono uppercase tracking-[0.2em] font-bold">
          {width < 45 ? <span className="text-emerald-400">Resolved</span> : <span className="text-rose-400">Unresolved</span>}
        </div>
        <div className="text-[8px] font-mono text-white/30 uppercase mt-1">
          {width < 45 ? 'Targets appear distinct' : 'Targets blur into one'}
        </div>
      </div>
    </VisualContainer>
  );
};

export const DisplayModesVisual: React.FC = () => {
  const [mode, setMode] = useState<'A' | 'B' | 'M'>('B');
  return (
    <VisualContainer title="Ultrasound Display Modalities">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        {mode === 'A' && (
          <svg width="240" height="120" className="overflow-visible">
            <path d="M0,100 L40,100 L50,20 L60,100 L100,100 L110,40 L120,100 L160,100 L170,10 L180,100 L240,100" fill="none" stroke="#6366f1" strokeWidth="2" />
            <text x="200" y="115" fill="white" opacity="0.2" fontSize="8" fontFamily="monospace" className="uppercase">Depth</text>
            <text x="10" y="20" fill="white" opacity="0.2" fontSize="8" fontFamily="monospace" className="uppercase" transform="rotate(90 10 20)">Amplitude</text>
          </svg>
        )}
        {mode === 'B' && (
          <div className="flex gap-8">
            <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="w-6 h-6 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
            <motion.div animate={{ opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }} className="w-6 h-6 rounded-full bg-white/40 shadow-[0_0_10px_rgba(255,255,255,0.4)]" />
            <motion.div animate={{ opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }} className="w-6 h-6 rounded-full bg-white/10" />
          </div>
        )}
        {mode === 'M' && (
          <div className="w-full h-full flex flex-col justify-center p-6 gap-4">
            <motion.div className="h-1 bg-white/10 w-full relative overflow-hidden">
              <motion.div animate={{ x: [-20, 400] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="absolute inset-y-0 w-20 bg-indigo-500/20" />
            </motion.div>
            <motion.div className="h-1 bg-indigo-500 w-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" animate={{ y: [0, -15, 0] }} transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }} />
            <motion.div className="h-1 bg-white/10 w-full" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
          </div>
        )}
      </div>
      <div className="flex gap-3 mb-6">
        {(['A', 'B', 'M'] as const).map(m => (
          <button 
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-1.5 rounded-sm text-[9px] font-bold uppercase tracking-[0.2em] transition-all border ${
              mode === m ? 'bg-indigo-600 text-white border-indigo-400' : 'bg-white/5 text-white/40 border-white/10 hover:bg-white/10'
            }`}
          >
            {m}-Mode
          </button>
        ))}
      </div>
      <div className="text-[9px] font-mono text-white/40 text-center uppercase tracking-widest leading-relaxed">
        {mode === 'A' && 'A-Mode: Amplitude vs Depth. Used in ophthalmology.'}
        {mode === 'B' && 'B-Mode: Brightness dots. The basis for 2D imaging.'}
        {mode === 'M' && 'M-Mode: Motion over time. Used for cardiac valves.'}
      </div>
    </VisualContainer>
  );
};

export const HarmonicImagingVisual: React.FC = () => {
  const [isHarmonic, setIsHarmonic] = useState(false);
  return (
    <VisualContainer title="Tissue Harmonic Imaging (THI)">
      <div className="relative w-full h-48 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-6 flex items-center justify-center">
        <div className="relative">
          <motion.div 
            animate={{ 
              scale: isHarmonic ? [1, 1.02, 1] : 1,
              opacity: isHarmonic ? 1 : 0.4
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`w-32 h-32 rounded-full border-2 transition-all duration-500 ${isHarmonic ? 'border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)]' : 'border-white/20'}`} 
          />
          {isHarmonic ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border border-emerald-500/30 animate-ping" />
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full">
              <div className="w-full h-full bg-white/5 backdrop-blur-[2px]" />
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
            </div>
          )}
        </div>
        <div className="absolute top-4 right-4 text-[9px] font-mono text-white/40 uppercase tracking-widest">
          {isHarmonic ? <span className="text-emerald-400">Harmonic Mode</span> : 'Fundamental Mode'}
        </div>
      </div>
      <button 
        onClick={() => setIsHarmonic(!isHarmonic)}
        className={`px-6 py-2 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] transition-all border ${
          isHarmonic ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg' : 'bg-white/5 text-white/40 border-white/10 hover:bg-white/10'
        }`}
      >
        {isHarmonic ? 'Disable THI' : 'Enable THI'}
      </button>
      <p className="mt-6 text-[9px] font-mono text-white/40 text-center uppercase tracking-[0.15em] leading-relaxed max-w-xs">
        {isHarmonic 
          ? 'THI filters out fundamental noise, improving signal-to-noise ratio.' 
          : 'Fundamental imaging suffers from near-field clutter and artifacts.'}
      </p>
    </VisualContainer>
  );
};

export const QaPhantomVisual: React.FC = () => {
  return (
    <VisualContainer title="Quality Assurance Phantom">
      <div className="relative w-full h-48 bg-zinc-900/50 rounded border border-white/10 overflow-hidden flex items-center justify-center">
        <div className="w-48 h-40 bg-zinc-800 border border-zinc-700 rounded-sm relative p-4">
          {/* Vertical Targets */}
          <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-0.5 bg-white/5 border-x border-white/10 flex flex-col justify-between items-center py-4">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_5px_rgba(16,185,129,0.5)]" />
            ))}
          </div>
          {/* Dead Zone Targets */}
          <div className="absolute top-2 left-4 right-4 flex justify-around">
            {[1,2,3].map(i => (
              <div key={i} className="w-1 h-1 bg-rose-500 rounded-full opacity-50" />
            ))}
          </div>
          {/* Horizontal Targets */}
          <div className="absolute bottom-12 left-4 right-4 h-0.5 bg-white/5 flex justify-between items-center px-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            ))}
          </div>
        </div>
        
        <div className="absolute right-4 top-4 space-y-2">
          <div className="flex items-center gap-2 text-[8px] font-mono text-white/40 uppercase">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div> Vertical Accuracy
          </div>
          <div className="flex items-center gap-2 text-[8px] font-mono text-white/40 uppercase">
            <div className="w-2 h-2 bg-indigo-500 rounded-full"></div> Horizontal Accuracy
          </div>
          <div className="flex items-center gap-2 text-[8px] font-mono text-white/40 uppercase">
            <div className="w-2 h-2 bg-rose-500 rounded-full opacity-50"></div> Dead Zone
          </div>
        </div>
      </div>
      <p className="mt-4 text-[9px] font-mono text-white/30 text-center uppercase tracking-widest">
        Phantoms simulate tissue properties (1540 m/s) to test system performance.
      </p>
    </VisualContainer>
  );
};

export const PerformanceParametersVisual: React.FC = () => {
  return (
    <VisualContainer title="System Performance Metrics">
      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="p-4 bg-white/5 border border-white/10 rounded flex flex-col items-center">
          <div className="text-[8px] text-white/30 uppercase mb-3">Sensitivity</div>
          <div className="relative w-full h-20 bg-black/40 rounded flex items-center justify-center">
            <div className="w-1 h-1 bg-white/80 rounded-full shadow-[0_0_10px_white]" />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent" />
          </div>
          <div className="mt-2 text-[9px] font-mono text-white/60">Minimum Echo Detection</div>
        </div>
        <div className="p-4 bg-white/5 border border-white/10 rounded flex flex-col items-center">
          <div className="text-[8px] text-white/30 uppercase mb-3">Registration</div>
          <div className="relative w-full h-20 bg-black/40 rounded flex items-center justify-center">
            <div className="w-12 h-12 border border-white/20 rounded-sm flex items-center justify-center">
              <div className="w-8 h-8 border border-white/10 border-dashed" />
            </div>
          </div>
          <div className="mt-2 text-[9px] font-mono text-white/60">Distance Accuracy</div>
        </div>
      </div>
    </VisualContainer>
  );
};

export const NonLinearPropagationVisual: React.FC = () => {
  const [distance, setDistance] = useState(0);

  return (
    <VisualContainer title="Non-Linear Wave Distortion">
      <div className="relative w-full h-40 bg-zinc-950 rounded border border-white/10 overflow-hidden mb-4 flex items-center justify-center">
        <svg width="400" height="150" className="overflow-visible">
          <path 
            d={d3.line<{x: number, y: number}>().x(d => d.x).y(d => d.y).curve(d3.curveBasis)(
              Array.from({ length: 100 }, (_, i) => {
                const x = (i / 100) * 400;
                const baseWave = Math.sin((i / 100) * Math.PI * 4);
                // Distort based on distance
                const distortion = (distance / 100) * Math.pow(baseWave, 2) * (baseWave > 0 ? 1 : -0.5);
                return {
                  x: x + distortion * 20,
                  y: 75 + baseWave * 40
                };
              })
            ) || ''}
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            className="transition-all duration-300"
          />
          {/* Reference Wave */}
          <path 
            d={d3.line<{x: number, y: number}>().x(d => d.x).y(d => d.y).curve(d3.curveBasis)(
              Array.from({ length: 100 }, (_, i) => ({
                x: (i / 100) * 400,
                y: 75 + Math.sin((i / 100) * Math.PI * 4) * 40
              }))
            ) || ''}
            fill="none"
            stroke="white"
            strokeWidth="1"
            strokeDasharray="4,4"
            opacity="0.1"
          />
        </svg>
        <div className="absolute top-4 right-4 text-[9px] font-mono text-white/40 uppercase">
          {distance > 50 ? 'Harmonic Rich' : 'Fundamental'}
        </div>
      </div>
      <div className="flex flex-col w-full max-w-xs">
        <div className="flex justify-between mb-2">
          <label className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Propagation Distance</label>
          <span className="text-[9px] font-mono text-emerald-400">{distance}%</span>
        </div>
        <input type="range" min="0" max="100" value={distance} onChange={e => setDistance(Number(e.target.value))} className="accent-emerald-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" />
      </div>
      <p className="mt-4 text-[9px] font-mono text-white/30 text-center uppercase tracking-widest">
        Sound travels faster in compression than rarefaction, causing wave distortion.
      </p>
    </VisualContainer>
  );
};

export const VisualFactory: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'LongitudinalWaveVisual': return <LongitudinalWaveVisual />;
    case 'WaveParametersVisual': return <WaveParametersVisual />;
    case 'PulseEchoPrincipleVisual': return <PulseEchoPrincipleVisual />;
    case 'DopplerPrincipleVisual': return <DopplerPrincipleVisual />;
    case 'TissueInteractionVisual': return <TissueInteractionVisual />;
    case 'TransducerAnatomyVisual': return <TransducerAnatomyVisual />;
    case 'ArrayTypesVisual': return <ArrayTypesVisual />;
    case 'BeamFocusingVisual': return <BeamFocusingVisual />;
    case 'PropagationArtifactsVisual': return <PropagationArtifactsVisual />;
    case 'AttenuationArtifactsVisual': return <AttenuationArtifactsVisual />;
    case 'BioeffectMechanismsVisual': return <BioeffectMechanismsVisual />;
    case 'SafetyIndicesVisual': return <SafetyIndicesVisual />;
    case 'FlowPatternsVisual': return <FlowPatternsVisual />;
    case 'AxialResolutionVisual': return <AxialResolutionVisual />;
    case 'ReceiverFunctionsVisual': return <ReceiverFunctionsVisual />;
    case 'DopplerModesVisual': return <DopplerModesVisual />;
    case 'PhysicalPrinciplesVisual': return <PhysicalPrinciplesVisual />;
    case 'LateralResolutionVisual': return <LateralResolutionVisual />;
    case 'DisplayModesVisual': return <DisplayModesVisual />;
    case 'HarmonicImagingVisual': return <HarmonicImagingVisual />;
    case 'QaPhantomVisual': return <QaPhantomVisual />;
    case 'PerformanceParametersVisual': return <PerformanceParametersVisual />;
    case 'NonLinearPropagationVisual': return <NonLinearPropagationVisual />;
    default: return <VisualPlaceholder id={id} />;
  }
};
