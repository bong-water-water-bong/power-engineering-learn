'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback } from 'react';

// --- Step Controls (shared) ---
export function StepControls({ step, totalSteps, onStepChange, labels }: {
  step: number; totalSteps: number; onStepChange: (s: number) => void;
  labels?: string[];
}) {
  return (
    <div className="flex items-center gap-2 mt-4">
      <button
        onClick={() => onStepChange(Math.max(0, step - 1))}
        disabled={step === 0}
        className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-sm"
      >
        ← Prev
      </button>
      <div className="flex gap-1 flex-1 justify-center">
        {Array.from({ length: totalSteps }, (_, i) => (
          <button
            key={i}
            onClick={() => onStepChange(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === step ? 'bg-amber-400 scale-125' : 'bg-slate-600 hover:bg-slate-500'}`}
          />
        ))}
      </div>
      <button
        onClick={() => onStepChange(Math.min(totalSteps - 1, step + 1))}
        disabled={step >= totalSteps - 1}
        className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-sm"
      >
        Next →
      </button>
      {labels && (
        <span className="text-xs text-slate-400 ml-2 hidden sm:inline">{labels[step]}</span>
      )}
    </div>
  );
}

// --- Watertube Boiler Diagram ---
export function WatertubeBoilerDiagram({ step, totalSteps, onStepChange, className }: {
  step: number; totalSteps: number; onStepChange: (s: number) => void; className?: string;
}) {
  const labels = ['Overview', 'Water Path', 'Steam Generation', 'Combustion', 'Heat Transfer'];
  return (
    <div className={`bg-slate-800/80 rounded-xl p-4 border border-slate-700 ${className}`}>
      <h4 className="text-sm font-semibold text-amber-400 mb-2">Watertube Boiler — Interactive Diagram</h4>
      <svg viewBox="0 0 600 400" className="w-full max-w-2xl mx-auto">
        {/* Furnace */}
        <rect x="50" y="200" width="500" height="160" fill="#1a1a2e" stroke="#334" strokeWidth="2" rx="4" />
        
        {/* Steam Drum */}
        <motion.ellipse 
          cx="300" cy="70" rx="120" ry="35" 
          fill="#2d3748" stroke="#4a5568" strokeWidth="2"
          animate={{ fill: step >= 2 ? '#2d4a3e' : '#2d3748' }}
        />
        <text x="300" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="bold">STEAM DRUM</text>
        
        {/* Mud Drum */}
        <motion.ellipse 
          cx="300" cy="370" rx="100" ry="25" 
          fill="#2d3748" stroke="#4a5568" strokeWidth="2"
        />
        <text x="300" y="374" textAnchor="middle" fill="#94a3b8" fontSize="10">MUD DRUM</text>

        {/* Water tubes */}
        {[0,1,2,3,4,5,6].map(i => (
          <motion.line 
            key={i}
            x1={180 + i * 40} y1="105" x2={190 + i * 38} y2="345"
            stroke={step >= 1 ? "#60a5fa" : "#475569"} 
            strokeWidth="4" strokeLinecap="round"
            animate={{ opacity: step >= 1 ? 1 : 0.4 }}
          />
        ))}

        {/* Downcomer tubes (back) */}
        <motion.line x1="410" y1="95" x2="390" y2="345" 
          stroke={step >= 1 ? "#3b82f6" : "#475569"} strokeWidth="6"
          animate={{ opacity: step >= 1 ? 0.7 : 0.3 }}
        />

        {/* Water flow arrows in tubes */}
        {step >= 1 && (
          <>
            {/* Upward flow arrows */}
            {[0,1,2,3,4,5,6].map(i => (
              <motion.text 
                key={`up-${i}`}
                x={180 + i * 40} y={220} fontSize="16" fill="#60a5fa"
                animate={{ y: [220, 200, 220] }} 
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
              >↑</motion.text>
            ))}
            <motion.text 
              x="400" y="220" fontSize="16" fill="#3b82f6"
              animate={{ y: [220, 240, 220] }} 
              transition={{ duration: 1.5, repeat: Infinity }}
            >↓</motion.text>
          </>
        )}

        {/* Burner flame */}
        {step >= 3 && (
          <motion.g>
            <rect x="50" y="300" width="30" height="20" rx="2" fill="#78350f" />
            {[0,1,2,3].map(i => (
              <motion.ellipse
                key={i}
                cx={80 + i * 80} cy={290}
                rx={30} ry={15 + i * 10}
                fill="#f59e0b" opacity={0.6 - i * 0.12}
                animate={{ scaleY: [1, 1.3, 1], opacity: [0.5 - i * 0.1, 0.7 - i * 0.1, 0.5 - i * 0.1] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </motion.g>
        )}

        {/* Heat transfer radiation */}
        {step >= 4 && (
          <motion.g>
            {[0,1,2,3,4,5].map(i => (
              <motion.line
                key={i}
                x1={100 + i * 80} y1={200} x2={120 + i * 60} y2={100}
                stroke="#fbbf24" strokeWidth="1" opacity={0.3}
                animate={{ opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.12 }}
              />
            ))}
          </motion.g>
        )}

        {/* Steam outlet */}
        <motion.line x1="300" y1="35" x2="300" y2="10" stroke="#94a3b8" strokeWidth="3"
          animate={{ stroke: step >= 2 ? "#fbbf24" : "#475569" }}
        />
        <text x="310" y="18" fill={step >= 2 ? "#fbbf24" : "#64748b"} fontSize="10">Steam Out</text>

        {/* Feedwater inlet */}
        <line x1="300" y1="105" x2="480" y2="105" stroke="#475569" strokeWidth="2" />
        <text x="440" y="100" fill="#64748b" fontSize="10">Feedwater In</text>

        {/* Flue gas exit */}
        <text x="500" y="195" fill="#64748b" fontSize="10">Flue Gas →</text>
      </svg>
      <StepControls step={step} totalSteps={totalSteps} onStepChange={onStepChange} labels={labels} />
      <StepDescription step={step} descriptions={[
        'A watertube boiler circulates water through tubes heated externally by combustion gases. Water flows from the steam drum through downcomers to the mud drum.',
        'Feedwater enters the steam drum and flows down through downcomer tubes (blue arrows) to the mud drum at the bottom.',
        'Heated water rises through the generating tubes, turning into a steam-water mixture. Steam separates in the steam drum and exits to the process.',
        'Fuel burns in the furnace. Flames and hot combustion gases pass over the water-filled tubes, transferring heat.',
        'Heat transfers via radiation from the flame and convection from hot gases to the tube walls, boiling the water inside.'
      ]} />
    </div>
  );
}

// --- Centrifugal Pump ---
export function CentrifugalPumpDiagram({ step, totalSteps, onStepChange, className }: {
  step: number; totalSteps: number; onStepChange: (s: number) => void; className?: string;
}) {
  const labels = ['Components', 'Priming', 'Impeller Action', 'Discharge'];
  return (
    <div className={`bg-slate-800/80 rounded-xl p-4 border border-slate-700 ${className}`}>
      <h4 className="text-sm font-semibold text-amber-400 mb-2">Centrifugal Pump — Interactive Diagram</h4>
      <svg viewBox="0 0 600 350" className="w-full max-w-2xl mx-auto">
        {/* Casing */}
        <motion.path 
          d="M 100,175 Q 100,80 300,80 Q 500,80 500,175 Q 500,270 430,270 L 170,270 Q 100,270 100,175 Z" 
          fill="none" stroke="#4a5568" strokeWidth="3"
        />
        
        {/* Volute casing fill */}
        <motion.path 
          d="M 120,175 Q 120,100 300,100 Q 480,100 480,175 Q 480,250 420,250 L 180,250 Q 120,250 120,175 Z" 
          fill={step >= 2 ? "#1e3a5f" : "#1a1a2e"} opacity={0.5}
        />

        {/* Impeller */}
        <motion.g
          animate={{ rotate: step >= 2 ? 360 : 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ originX: '300px', originY: '175px' }}
        >
          <circle cx="300" cy="175" r="45" fill="#2d3748" stroke="#60a5fa" strokeWidth="2" />
          {[0,1,2,3,4,5].map(i => {
            const angle = (i * 60) * Math.PI / 180;
            return (
              <motion.line 
                key={i}
                x1={300 + Math.cos(angle) * 15} y1={175 + Math.sin(angle) * 15}
                x2={300 + Math.cos(angle) * 42} y2={175 + Math.sin(angle) * 42}
                stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round"
              />
            );
          })}
          <circle cx="300" cy="175" r="12" fill="#1a1a2e" stroke="#60a5fa" strokeWidth="2" />
        </motion.g>

        {/* Suction */}
        <rect x="60" y="165" width="40" height="20" fill="#475569" rx="2" />
        <motion.text x="55" y="180" fontSize="10" fill="#60a5fa" textAnchor="end">Suction</motion.text>
        
        {/* Discharge */}
        <rect x="470" y="250" width="20" height="40" fill="#475569" rx="2" />
        <text x="495" y="275" fontSize="10" fill="#94a3b8">Discharge</text>

        {/* Flow animation */}
        {step >= 2 && (
          <>
            <motion.circle r="4" fill="#60a5fa" 
              animate={{ 
                cx: [80, 200, 300, 400, 480, 480],
                cy: [175, 140, 100, 140, 260, 290],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle r="4" fill="#3b82f6" 
              animate={{ 
                cx: [80, 200, 300, 400, 480, 480],
                cy: [175, 140, 100, 140, 260, 290],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />
          </>
        )}

        {/* Labels */}
        <text x="300" y="300" textAnchor="middle" fill="#94a3b8" fontSize="10">Volute Casing</text>
        <line x1="220" y1="130" x2="260" y2="155" stroke="#64748b" strokeWidth="0.5" />
        <text x="170" y="125" fill="#64748b" fontSize="9">Impeller</text>
      </svg>
      <StepControls step={step} totalSteps={totalSteps} onStepChange={onStepChange} labels={labels} />
      <StepDescription step={step} descriptions={[
        'A centrifugal pump uses a rotating impeller inside a volute casing. Key components: impeller, volute casing, suction inlet, and discharge outlet.',
        'The pump must be primed — the casing and suction line filled with liquid before startup. A dry pump cannot create suction.',
        'As the impeller spins, centrifugal force throws liquid outward. This creates low pressure at the eye (center), drawing more liquid in.',
        'Liquid exits the impeller at high velocity. The volute casing converts this velocity into pressure, discharging high-pressure liquid.'
      ]} />
    </div>
  );
}

// --- Steam Turbine ---
export function SteamTurbineDiagram({ step, totalSteps, onStepChange, className }: {
  step: number; totalSteps: number; onStepChange: (s: number) => void; className?: string;
}) {
  const labels = ['Steam Path', 'Blade Action', 'Stages', 'Condenser'];
  return (
    <div className={`bg-slate-800/80 rounded-xl p-4 border border-slate-700 ${className}`}>
      <h4 className="text-sm font-semibold text-amber-400 mb-2">Steam Turbine — Interactive Diagram</h4>
      <svg viewBox="0 0 600 300" className="w-full max-w-2xl mx-auto">
        {/* Casing */}
        <rect x="40" y="60" width="520" height="170" rx="20" fill="none" stroke="#4a5568" strokeWidth="2" />
        
        {/* Rotor shaft */}
        <motion.line x1="50" y1="145" x2="550" y2="145" stroke="#94a3b8" strokeWidth="3"
          animate={{ rotate: step >= 1 ? 0 : 0 }}
        />
        
        {/* Fixed blades (stators) */}
        {[0,1,2,3].map(i => (
          <g key={`stator-${i}`}>
            <motion.path 
              d={`M ${120 + i*110},90 L ${130 + i*110},200`} 
              stroke="#64748b" strokeWidth="3"
              animate={{ opacity: step >= 2 ? 1 : 0.4 }}
            />
            <text x={110 + i*110} y="85" fontSize="8" fill="#64748b">Nozzle</text>
          </g>
        ))}

        {/* Moving blades (rotors) */}
        {[0,1,2,3].map(i => (
          <motion.g key={`rotor-${i}`}>
            <motion.path 
              d={`M ${170 + i*110},90 L ${180 + i*110},200`} 
              stroke="#60a5fa" strokeWidth="3"
              animate={{ 
                opacity: step >= 1 ? [1, 0.6, 1] : 0.4,
              }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
            />
            <text x={160 + i*110} y="85" fontSize="8" fill="#60a5fa">Blade</text>
          </motion.g>
        ))}

        {/* Steam flow arrows */}
        {step >= 0 && (
          <motion.g>
            <motion.text x="70" y="100" fontSize="20" fill="#fbbf24"
              animate={{ x: [70, 520], opacity: [1, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >☁</motion.text>
          </motion.g>
        )}

        {/* Inlet label */}
        <text x="30" y="55" fill="#fbbf24" fontSize="11" fontWeight="bold">HP Steam In</text>
        <motion.circle cx="40" cy="145" r="5" fill="#f59e0b"
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />

        {/* Exhaust */}
        <text x="530" y="55" fill="#94a3b8" fontSize="11">Exhaust →</text>
        {step >= 3 && (
          <motion.text x="560" y="145" fontSize="10" fill="#60a5fa"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          >Condenser</motion.text>
        )}

        {/* Stage labels */}
        {step >= 2 && (
          <>
            {['HP', 'IP', 'LP', 'LP'].map((label, i) => (
              <text key={i} x={145 + i*110} y="230" fontSize="9" fill="#64748b" textAnchor="middle">
                {label} Stage
              </text>
            ))}
          </>
        )}
      </svg>
      <StepControls step={step} totalSteps={totalSteps} onStepChange={onStepChange} labels={labels} />
      <StepDescription step={step} descriptions={[
        'High-pressure, high-temperature steam enters the turbine casing and expands through a series of stages, converting thermal energy to mechanical work.',
        'Steam jets from stationary nozzles strike the moving blades mounted on the rotor. The impulse force spins the rotor at high speed (3600 or 1800 RPM).',
        'Multi-stage turbines use alternating rows of stationary nozzles (stators) and moving blades (rotors). Each stage extracts energy, dropping pressure and temperature.',
        'Exhaust steam enters the condenser where it\'s cooled back to liquid water, creating a vacuum that improves turbine efficiency.'
      ]} />
    </div>
  );
}

// --- Refrigeration Cycle ---
export function RefrigerationCycleDiagram({ step, totalSteps, onStepChange, className }: {
  step: number; totalSteps: number; onStepChange: (s: number) => void; className?: string;
}) {
  const labels = ['Cycle Overview', 'Compression', 'Condensation', 'Expansion', 'Evaporation'];
  return (
    <div className={`bg-slate-800/80 rounded-xl p-4 border border-slate-700 ${className}`}>
      <h4 className="text-sm font-semibold text-amber-400 mb-2">Refrigeration Cycle — Interactive Diagram</h4>
      <svg viewBox="0 0 500 350" className="w-full max-w-lg mx-auto">
        {/* Rectangular layout */}
        {/* Compressor (top-left) */}
        <motion.rect x="30" y="30" width="80" height="60" rx="8" fill="#2d3748" stroke="#ef4444" strokeWidth="2"
          animate={{ scale: step === 1 ? [1, 1.05, 1] : 1 }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
        <text x="70" y="55" textAnchor="middle" fill="#fca5a5" fontSize="9">COMPRESSOR</text>
        <text x="70" y="75" textAnchor="middle" fill="#94a3b8" fontSize="8">High Pressure</text>

        {/* Condenser (top-right) */}
        <rect x="340" y="30" width="130" height="60" rx="8" fill="#2d3748" stroke="#f59e0b" strokeWidth="2" />
        <text x="405" y="55" textAnchor="middle" fill="#fcd34d" fontSize="9">CONDENSER</text>
        <text x="405" y="75" textAnchor="middle" fill="#94a3b8" fontSize="8">Heat Rejected</text>

        {/* Expansion Valve (bottom-right) */}
        <rect x="370" y="240" width="80" height="40" rx="8" fill="#2d3748" stroke="#3b82f6" strokeWidth="2" />
        <text x="410" y="258" textAnchor="middle" fill="#93c5fd" fontSize="8">EXPANSION</text>
        <text x="410" y="272" textAnchor="middle" fill="#93c5fd" fontSize="8">VALVE</text>

        {/* Evaporator (bottom-left) */}
        <rect x="30" y="240" width="130" height="60" rx="8" fill="#2d3748" stroke="#22c55e" strokeWidth="2" />
        <text x="95" y="265" textAnchor="middle" fill="#86efac" fontSize="9">EVAPORATOR</text>
        <text x="95" y="285" textAnchor="middle" fill="#94a3b8" fontSize="8">Heat Absorbed</text>

        {/* Pipes connecting components */}
        {/* Compressor → Condenser (high pressure gas) */}
        <motion.line x1="110" y1="60" x2="340" y2="60" stroke="#ef4444" strokeWidth="3"
          animate={{ strokeDashoffset: step >= 1 ? [0, -20] : 0 }}
          style={{ strokeDasharray: '5,5' }}
        />
        
        {/* Condenser → Expansion (high pressure liquid) */}
        <line x1="405" y1="90" x2="405" y2="130" stroke="#f59e0b" strokeWidth="3" />
        <line x1="405" y1="130" x2="410" y2="240" stroke="#f59e0b" strokeWidth="3" />
        
        {/* Expansion → Evaporator (low pressure mixture) */}
        <line x1="370" y1="260" x2="160" y2="270" stroke="#3b82f6" strokeWidth="3" />
        
        {/* Evaporator → Compressor (low pressure gas) */}
        <motion.line x1="30" y1="270" x2="30" y2="60" stroke="#22c55e" strokeWidth="3" />

        {/* Animated refrigerant dots */}
        {step >= 0 && (
          <motion.circle r="5" fill={step === 1 ? "#fca5a5" : step === 2 ? "#fcd34d" : "#86efac"}
            animate={{
              cx: [70, 300, 400, 400, 160, 70],
              cy: [60, 60, 100, 260, 270, 60],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* State labels */}
        <text x="200" y="50" fill="#ef4444" fontSize="9">Hot Gas →</text>
        <text x="415" y="150" fill="#f59e0b" fontSize="9">Warm Liquid ↓</text>
        <text x="220" y="290" fill="#3b82f6" fontSize="9">← Cold Mix</text>
        <text x="10" y="170" fill="#22c55e" fontSize="9">↑ Cool Gas</text>
      </svg>
      <StepControls step={step} totalSteps={totalSteps} onStepChange={onStepChange} labels={labels} />
      <StepDescription step={step} descriptions={[
        'The vapor-compression refrigeration cycle uses a refrigerant that changes state between liquid and gas, moving heat from a cold space to a warm space.',
        'The compressor raises refrigerant pressure and temperature, turning cool low-pressure gas into hot high-pressure gas (superheated vapor).',
        'In the condenser, hot refrigerant gas rejects heat to the environment (air or water) and condenses into a high-pressure liquid.',
        'The expansion valve creates a pressure drop, causing the liquid refrigerant to flash into a cold, low-pressure liquid-vapor mixture.',
        'In the evaporator, the cold refrigerant absorbs heat from the space being cooled, boiling back into a low-pressure gas, completing the cycle.'
      ]} />
    </div>
  );
}

// --- Shared step description ---
function StepDescription({ step, descriptions }: { step: number; descriptions: string[] }) {
  return (
    <AnimatePresence mode="wait">
      <motion.p
        key={step}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        className="text-sm text-slate-300 mt-3 leading-relaxed"
      >
        {descriptions[step]}
      </motion.p>
    </AnimatePresence>
  );
}
