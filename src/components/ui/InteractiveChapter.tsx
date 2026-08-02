'use client';

import { useState } from 'react';
import { getChapter } from '@/data/course-structure';
import {
  WatertubeBoilerDiagram,
  CentrifugalPumpDiagram,
  SteamTurbineDiagram,
  RefrigerationCycleDiagram,
} from '@/components/diagrams/EquipmentDiagrams';

interface InteractiveChapterProps {
  slug: string;
}

export function InteractiveChapter({ slug }: InteractiveChapterProps) {
  const result = getChapter(slug);
  if (!result) return <p>Chapter not found.</p>;

  const { chapter } = result;

  // Render specific interactive content based on slug
  switch (slug) {
    // --- BOILERS ---
    case 'watertube-boilers':
      return <WatertubeBoilersContent />;
    case 'introduction-to-boilers':
      return <IntroductionBoilersContent />;
    case 'firetube-boilers':
      return <FiretubeBoilersContent />;
    case 'boiler-draft-equipment':
      return <BoilerDraftContent />;
    case 'boiler-startup-shutdown':
      return <BoilerStartupContent />;
    case 'routine-emergency-boiler-operation':
      return <BoilerEmergencyContent />;
    case 'introduction-boiler-combustion':
      return <CombustionContent />;
    case 'safety-relief-valves':
      return <SafetyValvesContent />;

    // --- PUMPS ---
    case 'types-of-pumps':
      return <PumpTypesContent />;
    case 'pump-operation-maintenance':
      return <PumpOperationContent />;
    case 'pump-designs-operation':
      return <PumpDesignsContent />;

    // --- TURBINES ---
    case 'steam-turbines-4':
    case 'steam-turbines-design':
      return <SteamTurbineContent />;
    case 'steam-turbines-operation':
      return <SteamTurbineOpContent />;
    case 'gas-turbines-4':
    case 'gas-turbine-design':
      return <GasTurbineContent />;
    case 'gas-turbine-operation':
      return <GasTurbineOpContent />;

    // --- COMPRESSORS ---
    case 'air-compression':
    case 'compressor-theory':
      return <CompressorContent />;
    case 'compressor-operation':
      return <CompressorOpContent />;

    // --- REFRIGERATION ---
    case 'compression-refrigeration-systems':
    case 'refrigeration-principles-3':
      return <RefrigerationContent />;
    case 'refrigeration-compressors':
      return <RefrigerationCompContent />;

    // --- ENGINES ---
    case 'internal-combustion-engines-4':
    case 'internal-combustion-engines-3':
      return <EngineContent />;

    // --- CONTROLS ---
    case 'control-loops':
      return <ControlLoopsContent />;
    case 'boiler-control-systems-3':
    case 'boiler-water-level-combustion-controls':
      return <BoilerControlsContent />;

    // --- WATER TREATMENT ---
    case 'external-feedwater-treatment':
      return <FeedwaterContent />;
    case 'boiler-water-treatment-3':
      return <BoilerWaterTreatmentContent />;

    // --- MECHANICS ---
    case 'forces-and-friction-3':
    case 'forces-and-moments':
      return <ForcesContent />;
    case 'introduction-thermodynamics':
      return <ThermoIntroContent />;
    case 'thermodynamics-of-steam':
      return <SteamThermoContent />;
    case 'gas-laws-calculations':
      return <GasLawsContent />;
    case 'thermal-expansion-heat-transfer':
      return <HeatTransferContent />;

    // --- ELECTRICAL ---
    case 'basic-electricity':
      return <BasicElectricityContent />;
    case 'motors-generators':
      return <MotorsContent />;
    case 'transformers':
      return <TransformersContent />;

    // --- COOLING ---
    case 'cooling-towers':
    case 'heat-exchangers-cooling-towers-3':
      return <CoolingTowersContent />;

    // --- GENERIC fallback ---
    default:
      return <GenericChapterContent chapter={chapter} />;
  }
}

// ======================================================================
// SPECIFIC CHAPTER CONTENT WITH INTERACTIVE DIAGRAMS
// ======================================================================

function WatertubeBoilersContent() {
  const [step, setStep] = useState(0);
  return (
    <div className="space-y-6">
      <h2>Watertube Boilers</h2>

      <WatertubeBoilerDiagram step={step} totalSteps={5} onStepChange={setStep} />

      <h3>How a Watertube Boiler Works</h3>
      <p>
        In a watertube boiler, water circulates inside tubes that are heated externally by hot combustion gases.
        This is the opposite of a firetube boiler where hot gases flow through tubes submerged in water.
        Watertube boilers are used for high-pressure, high-capacity applications.
      </p>

      <h3>Key Components</h3>
      <ul>
        <li><strong>Steam Drum</strong> — The upper drum where steam separates from water. Provides steam storage and a water reservoir for natural circulation.</li>
        <li><strong>Mud Drum</strong> — The lower drum that collects sediment and sludge. Connected to the steam drum by generating tubes and downcomers.</li>
        <li><strong>Generating Tubes</strong> — Water-filled tubes exposed to the hottest combustion gases. Water boils inside these tubes, creating a steam-water mixture that rises to the steam drum.</li>
        <li><strong>Downcomers</strong> — Larger, unheated tubes that return water from the steam drum to the mud drum, completing the circulation loop.</li>
        <li><strong>Burner/Furnace</strong> — Where fuel is burned, producing hot gases that flow over the tubes.</li>
      </ul>

      <h3>Natural vs. Forced Circulation</h3>
      <p>
        <strong>Natural circulation</strong> relies on density difference: heated water in the generating tubes becomes less dense and rises,
        while cooler water in the downcomers is denser and sinks. This creates a thermosiphon effect.
      </p>
      <p>
        <strong>Forced circulation</strong> uses pumps to force water through the tubes. Used in high-pressure boilers
        where natural circulation is insufficient.
      </p>

      <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
        <h4 className="text-amber-400 font-semibold mb-2">💡 Exam Tip</h4>
        <p className="text-sm text-slate-300">
          Remember: <strong>Water IN the tubes, combustion gases AROUND the tubes.</strong> Watertube boilers
          handle higher pressures than firetube boilers because the pressure vessel (drum) is smaller relative to output.
        </p>
      </div>
    </div>
  );
}

function IntroductionBoilersContent() {
  return (
    <div className="space-y-6">
      <h2>Introduction to Boilers</h2>
      <p>
        A <strong>boiler</strong> is a closed pressure vessel in which water or other fluid is heated to produce
        steam or hot water under pressure. The heat source is typically combustion of fuel (natural gas, oil, coal, biomass)
        or electrical resistance.
      </p>

      <h3>What is a Power Engineer?</h3>
      <p>
        A Power Engineer (also called Operating Engineer or Stationary Engineer) is a certified professional responsible for:
      </p>
      <ul>
        <li>Safe operation of boilers, pressure vessels, and refrigeration plants</li>
        <li>Monitoring combustion, water treatment, and emissions</li>
        <li>Performing routine maintenance and emergency procedures</li>
        <li>Ensuring compliance with safety codes and regulations</li>
      </ul>

      <h3>Boiler Classification by Design</h3>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th>Type</th><th>Description</th><th>Typical Use</th></tr></thead>
          <tbody>
            <tr><td>Firetube</td><td>Hot gases pass through tubes submerged in water</td><td>Low to medium pressure, heating</td></tr>
            <tr><td>Watertube</td><td>Water passes through tubes heated externally by gases</td><td>High pressure, power generation</td></tr>
            <tr><td>Cast Iron Sectional</td><td>Assembled from sections, low capacity</td><td>Residential/commercial heating</td></tr>
            <tr><td>Electric</td><td>Uses electric resistance elements to heat water</td><td>Small scale, zero emissions</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Boiler Classification by Pressure</h3>
      <ul>
        <li><strong>Low Pressure:</strong> Up to 15 PSI steam / 30 PSI hot water (4th Class typically)</li>
        <li><strong>Medium Pressure:</strong> 15-150 PSI</li>
        <li><strong>High Pressure:</strong> Above 150 PSI (3rd Class +)</li>
      </ul>
    </div>
  );
}

function FiretubeBoilersContent() {
  return (
    <div className="space-y-6">
      <h2>Firetube Boilers</h2>
      <p>
        In a <strong>firetube boiler</strong>, hot combustion gases pass through tubes that are surrounded by water.
        The heat transfers from the gases through the tube walls into the water. Firetube boilers are simpler
        and less expensive than watertube boilers, but limited to lower pressures.
      </p>

      <h3>Common Firetube Boiler Types</h3>
      <ul>
        <li><strong>HRT (Horizontal Return Tubular):</strong> Long horizontal shell with tubes running end to end. Combustion gases make multiple passes.</li>
        <li><strong>Scotch Marine:</strong> Compact design with a large furnace tube (Morrison tube) surrounded by smaller firetubes. Common in marine and industrial applications.</li>
        <li><strong>Vertical Firetube:</strong> Compact, small footprint. Used where floor space is limited.</li>
      </ul>

      <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
        <h4 className="text-amber-400 font-semibold mb-2">💡 Key Point</h4>
        <p className="text-sm text-slate-300">
          Firetube boilers are <strong>gas IN the tubes, water AROUND the tubes.</strong> The water surrounds
          the tubes. This limits pressure because the large shell must contain the pressure.
        </p>
      </div>
    </div>
  );
}

function BoilerDraftContent() {
  return (
    <div className="space-y-6">
      <h2>Boiler Draft Equipment</h2>
      <p>
        <strong>Draft</strong> is the pressure difference that causes air and combustion gases to flow through the boiler.
        Without proper draft, combustion is inefficient or impossible.
      </p>

      <h3>Types of Draft</h3>
      <ul>
        <li><strong>Natural Draft:</strong> Created by the stack (chimney) effect — hot gases rise, pulling fresh air into the furnace. Height of the stack determines draft strength.</li>
        <li><strong>Mechanical Draft:</strong> Uses fans to force or induce air/gas flow.</li>
      </ul>

      <h3>Mechanical Draft Types</h3>
      <ul>
        <li><strong>Forced Draft (FD Fan):</strong> Fan pushes air INTO the furnace. The furnace operates under positive pressure.</li>
        <li><strong>Induced Draft (ID Fan):</strong> Fan pulls gases OUT of the furnace, located after the boiler. Furnace operates under negative pressure.</li>
        <li><strong>Balanced Draft:</strong> Uses both FD and ID fans to maintain the furnace at slightly negative pressure. Most common in large power boilers.</li>
      </ul>

      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
        <h4 className="text-green-400 font-semibold mb-2">⚡ Operational Note</h4>
        <p className="text-sm text-slate-300">
          Balanced draft is the safest — it prevents flame and hot gases from blowing out (FD only)
          and minimizes air infiltration (ID only). Furnace pressure is kept slightly below atmospheric
          (about -0.1" w.c. or -25 Pa).
        </p>
      </div>
    </div>
  );
}

function BoilerStartupContent() {
  return (
    <div className="space-y-6">
      <h2>Boiler Preparation, Start-up & Shutdown</h2>

      <h3>Pre-Startup Checklist</h3>
      <ol>
        <li>Verify boiler is isolated and tagged from all energy sources (fuel, steam, water, electrical)</li>
        <li>Inspect all manhole and handhole covers are properly sealed</li>
        <li>Check water level in gauge glass — fill to normal operating level</li>
        <li>Verify safety valves are not gagged or obstructed</li>
        <li>Open vent valve on top of boiler drum to allow air to escape during filling</li>
        <li>Check that all drains and blowdown valves are closed</li>
        <li>Verify fuel supply is available and burner controls are operational</li>
        <li>Test low water cutoff by performing an evaporation test</li>
      </ol>

      <h3>Cold Start Sequence</h3>
      <ol>
        <li><strong>Fill:</strong> Slowly fill boiler with treated water to normal level. Watch for leaks.</li>
        <li><strong>Purge:</strong> Run FD fan for 4-5 volume air changes to clear any combustible gases from the furnace</li>
        <li><strong>Light-off:</strong> Establish pilot flame, then main flame. Monitor flame scanner for stability.</li>
        <li><strong>Warm-up:</strong> Gradually raise pressure. Thermal expansion must be slow and uniform to prevent stress.</li>
        <li><strong>Close vent:</strong> When steam issues from the vent, close the vent valve.</li>
        <li><strong>Bring online:</strong> At operating pressure, slowly open main steam stop valve to connect to header.</li>
      </ol>

      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
        <h4 className="text-red-400 font-semibold mb-2">⚠️ Safety Warning</h4>
        <p className="text-sm text-slate-300">
          <strong>Never</strong> attempt to start a boiler with a low water condition. Always verify water level
          in the gauge glass. A furnace explosion from unburned fuel accumulation can be catastrophic.
          The pre-purge step is critical.
        </p>
      </div>
    </div>
  );
}

function BoilerEmergencyContent() {
  return (
    <div className="space-y-6">
      <h2>Routine & Emergency Boiler Operation</h2>

      <h3>Routine Checks (Every Shift)</h3>
      <ul>
        <li>Water level in gauge glass — blow down gauge glass to verify it is clear</li>
        <li>Steam pressure — maintain within design limits</li>
        <li>Flame condition — check flame scanner and visual inspection</li>
        <li>Fuel pressure and flow</li>
        <li>Feedwater pressure and flow</li>
        <li>Stack temperature and opacity</li>
        <li>Blowdown as per water treatment schedule</li>
      </ul>

      <h3>Emergency Conditions & Responses</h3>

      <h4>Low Water</h4>
      <p className="text-red-400"><strong>Most dangerous boiler condition.</strong></p>
      <ul>
        <li>If water is NOT visible in the gauge glass: <strong>SHUT DOWN IMMEDIATELY.</strong></li>
        <li>Cut fuel supply first, then close steam stop valve.</li>
        <li><strong>DO NOT ADD WATER</strong> — water contacting hot, dry metal causes violent steam generation and possible explosion.</li>
        <li>Allow boiler to cool naturally before inspection.</li>
      </ul>

      <h4>High Water</h4>
      <ul>
        <li>Reduce feedwater flow.</li>
        <li>Open blowdown to drop level to normal.</li>
        <li>Check feedwater control system for malfunction.</li>
      </ul>

      <h4>Furnace Explosion (Fuel Explosion)</h4>
      <ul>
        <li>Immediately trip boiler (emergency stop).</li>
        <li>Shut off all fuel supply at source.</li>
        <li>Isolate electrical power.</li>
        <li>Evacuate if structural damage occurred.</li>
      </ul>

      <h4>Tube Failure</h4>
      <ul>
        <li>Listen for rushing steam sound in furnace.</li>
        <li>Watch for sudden drop in steam pressure with increased fuel input.</li>
        <li>Shut down boiler in a controlled manner if possible.</li>
      </ul>
    </div>
  );
}

function CombustionContent() {
  return (
    <div className="space-y-6">
      <h2>Introduction to Boiler Combustion</h2>
      <p>
        <strong>Combustion</strong> is a rapid chemical reaction between fuel and oxygen that releases heat.
        The combustion triangle requires three elements: fuel, oxygen (air), and heat (ignition source).
      </p>

      <h3>The Combustion Triangle</h3>
      <ul>
        <li><strong>Fuel:</strong> Natural gas, oil, coal, biomass, propane</li>
        <li><strong>Oxygen:</strong> From air (21% O₂ by volume)</li>
        <li><strong>Heat:</strong> Ignition source — spark, pilot flame, hot surface</li>
      </ul>

      <h3>Complete vs. Incomplete Combustion</h3>
      <ul>
        <li><strong>Complete combustion:</strong> Fuel + sufficient O₂ → CO₂ + H₂O + Heat. Produces a blue flame (gas) or bright yellow/white flame (oil). Maximum efficiency.</li>
        <li><strong>Incomplete combustion:</strong> Insufficient O₂ → CO (carbon monoxide) + soot + unburned fuel. Yellow smoky flame. Dangerous — CO is toxic, soot fouls heat transfer surfaces.</li>
      </ul>

      <h3>Excess Air</h3>
      <p>
        More air than theoretically required is always used to ensure complete combustion.
        Typical excess air: <strong>10-15% for natural gas, 15-30% for oil.</strong> Too much excess air
        reduces efficiency because it carries heat up the stack.
      </p>

      <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
        <h4 className="text-amber-400 font-semibold mb-2">💡 Exam Tip</h4>
        <p className="text-sm text-slate-300">
          The ultimate CO₂ percentage in flue gas indicates combustion quality.
          Natural gas: ~12% CO₂ maximum for complete combustion. Oil: ~14-15% CO₂ maximum.
        </p>
      </div>
    </div>
  );
}

function SafetyValvesContent() {
  return (
    <div className="space-y-6">
      <h2>Safety & Relief Valves</h2>
      <p>
        <strong>Safety valves</strong> are the last line of defense against overpressure in a boiler.
        They must open automatically at a set pressure and have sufficient capacity to discharge
        all steam the boiler can generate at maximum firing rate — without allowing pressure to rise
        more than 6% above the set pressure.
      </p>

      <h3>Safety Valve vs. Relief Valve</h3>
      <ul>
        <li><strong>Safety Valve:</strong> Full-opening (pops fully open). Used for compressible fluids (steam, air, gas).</li>
        <li><strong>Relief Valve:</strong> Gradual opening proportional to pressure rise. Used for incompressible fluids (liquids).</li>
      </ul>

      <h3>Key Requirements (ASME Code)</h3>
      <ul>
        <li>At least one safety valve on every boiler</li>
        <li>Total relieving capacity ≥ maximum steaming capacity of boiler</li>
        <li>Set pressure ≤ MAWP (Maximum Allowable Working Pressure)</li>
        <li>Valves must be tested regularly — typically annually for steam</li>
        <li>Never gag or block a safety valve</li>
      </ul>
    </div>
  );
}

function PumpTypesContent() {
  const [step, setStep] = useState(0);
  return (
    <div className="space-y-6">
      <h2>Types of Pumps</h2>

      <CentrifugalPumpDiagram step={step} totalSteps={4} onStepChange={setStep} />

      <h3>Two Main Categories</h3>
      <ul>
        <li><strong>Centrifugal (Kinetic) Pumps:</strong> Use a rotating impeller to add velocity to fluid, then convert velocity to pressure in the volute. Most common type in power plants.</li>
        <li><strong>Positive Displacement Pumps:</strong> Trap a fixed volume of fluid and force it through the discharge. Used for high-pressure, low-flow, or viscous fluid applications.</li>
      </ul>

      <h3>Centrifugal Pump Types</h3>
      <ul>
        <li>Single-stage — one impeller, low to medium head</li>
        <li>Multi-stage — multiple impellers in series, high head (boiler feed pumps)</li>
        <li>Axial flow — propeller type, high flow, low head (cooling water)</li>
      </ul>

      <h3>Positive Displacement Pump Types</h3>
      <ul>
        <li>Reciprocating (piston, plunger)</li>
        <li>Rotary (gear, lobe, screw, vane)</li>
        <li>Diaphragm</li>
      </ul>
    </div>
  );
}

function PumpOperationContent() {
  return (
    <div className="space-y-6">
      <h2>Pump Operation & Maintenance</h2>

      <h3>Centrifugal Pump Start-up Procedure</h3>
      <ol>
        <li>Verify pump is primed — casing and suction line full of liquid</li>
        <li>Open suction valve fully</li>
        <li>Close discharge valve (or crack open slightly)</li>
        <li>Start pump motor</li>
        <li>Once pump reaches full speed, slowly open discharge valve</li>
        <li>Check for: proper flow, pressure, no cavitation noise, no excessive vibration</li>
      </ol>

      <h3>Common Problems</h3>
      <ul>
        <li><strong>Cavitation:</strong> Vapor bubbles form at impeller eye due to low NPSH. Sounds like gravel. Damages impeller. Fix: increase suction pressure, reduce flow, clean strainer.</li>
        <li><strong>Air binding:</strong> Air trapped in casing prevents priming. Fix: vent air from pump casing.</li>
        <li><strong>Mechanical seal failure:</strong> Leaking at shaft. Fix: replace seal, check for shaft misalignment.</li>
        <li><strong>Bearing failure:</strong> Overheating, noise. Fix: lubricate or replace bearings.</li>
      </ul>
    </div>
  );
}

function PumpDesignsContent() {
  return (
    <div className="space-y-6">
      <h2>Pump Designs and Operation (3rd Class)</h2>

      <h3>NPSH (Net Positive Suction Head)</h3>
      <p>
        NPSH Available must exceed NPSH Required by the pump manufacturer. If NPSHa {'<'} NPSHr,
        cavitation occurs. NPSHa = suction pressure (absolute) + velocity head - vapor pressure of liquid.
      </p>

      <h3>Pump Curves</h3>
      <p>A centrifugal pump performance curve shows:</p>
      <ul>
        <li><strong>Head vs. Flow:</strong> Head decreases as flow increases</li>
        <li><strong>Efficiency vs. Flow:</strong> Best Efficiency Point (BEP) — operate pump near BEP</li>
        <li><strong>Power vs. Flow:</strong> Brake horsepower curve</li>
        <li><strong>NPSH Required vs. Flow:</strong> Increases with flow</li>
      </ul>

      <h3>Pump Affinity Laws</h3>
      <p>For centrifugal pumps with varying speed (N):</p>
      <ul>
        <li>Q₁/Q₂ = N₁/N₂ (Flow is proportional to speed)</li>
        <li>H₁/H₂ = (N₁/N₂)² (Head is proportional to speed squared)</li>
        <li>P₁/P₂ = (N₁/N₂)³ (Power is proportional to speed cubed)</li>
      </ul>
    </div>
  );
}

// --- Turbine Content ---

function SteamTurbineContent() {
  const [step, setStep] = useState(0);
  return (
    <div className="space-y-6">
      <h2>Steam Turbines</h2>

      <SteamTurbineDiagram step={step} totalSteps={4} onStepChange={setStep} />

      <h3>Operating Principle</h3>
      <p>
        A steam turbine converts the thermal energy of high-pressure steam into mechanical work (shaft rotation).
        Steam expands through a series of stages, each consisting of stationary nozzles and moving blades.
      </p>

      <h3>Impulse vs. Reaction Turbines</h3>
      <ul>
        <li><strong>Impulse (Rateau):</strong> Steam expands in nozzles only. Pressure drop occurs in stationary nozzles, not in moving blades. Pressure is constant across blades.</li>
        <li><strong>Reaction (Parsons):</strong> Steam expands in both stationary and moving blades. Pressure drops across both. 50% reaction means equal pressure drop in stator and rotor.</li>
      </ul>

      <h3>Speed Control</h3>
      <p>
        Turbines driving generators must maintain constant speed (typically 3600 RPM for 60 Hz or 1800 RPM for large units).
        The governor controls steam flow to maintain speed under varying load.
      </p>
    </div>
  );
}

function SteamTurbineOpContent() {
  return (
    <div className="space-y-6">
      <h2>Steam Turbine — Auxiliaries & Operation</h2>

      <h3>Lubrication System</h3>
      <p>
        Turbine bearings require continuous oil supply. The lube oil system includes: oil reservoir, main oil pump
        (shaft-driven), auxiliary oil pump (electric, for start/stop), oil cooler, and filters.
        <strong> Never start a turbine without lube oil flow established.</strong>
      </p>

      <h3>Gland Sealing</h3>
      <p>
        Labyrinth-type gland seals prevent steam leakage where the shaft exits the casing.
        Seal steam is supplied to the glands to maintain a positive seal. During startup,
        low-pressure steam or air may be used until the turbine develops its own seal steam.
      </p>

      <h3>Startup Sequence</h3>
      <ol>
        <li>Establish lube oil system — check pressure and flow</li>
        <li>Establish gland steam</li>
        <li>Start condenser circulating water and air ejectors to establish vacuum</li>
        <li>Put turbine on turning gear (slow roll) to prevent rotor sag</li>
        <li>Open main steam stop valve bypass to warm the steam chest</li>
        <li>Gradually admit steam — bring turbine up to speed per manufacturer&apos;s warm-up curve</li>
        <li>Once at operating speed, synchronize generator to grid (if power generation)</li>
      </ol>
    </div>
  );
}

function GasTurbineContent() {
  return (
    <div className="space-y-6">
      <h2>Gas Turbines — Principles and Design</h2>

      <h3>The Brayton Cycle</h3>
      <p>A gas turbine operates on the Brayton cycle (continuous combustion):</p>
      <ol>
        <li><strong>Compression:</strong> Air is compressed by the compressor (axial or centrifugal) to 15-30:1 pressure ratio</li>
        <li><strong>Combustion:</strong> Compressed air mixes with fuel in the combustor. Temperature rises to 1200-1500°C</li>
        <li><strong>Expansion:</strong> Hot combustion gases expand through the turbine section, driving both the compressor and the output shaft/generator</li>
      </ol>

      <h3>Key Components</h3>
      <ul>
        <li>Compressor section (axial flow, multi-stage)</li>
        <li>Combustion chambers (can, annular, or can-annular type)</li>
        <li>Turbine section (high-temperature alloy blades with internal cooling)</li>
        <li>About 60-70% of turbine power drives the compressor — only 30-40% is available as output</li>
      </ul>
    </div>
  );
}

function GasTurbineOpContent() {
  return (
    <div className="space-y-6">
      <h2>Gas Turbine — Auxiliaries and Operation</h2>

      <h3>Starting System</h3>
      <p>
        Gas turbines require an external starting motor (diesel engine, electric motor, or steam turbine)
        to bring the unit to firing speed (~20-30% of rated speed) before ignition can occur.
      </p>

      <h3>Startup Sequence</h3>
      <ol>
        <li>Start lube oil pump, verify oil pressure</li>
        <li>Engage starting motor, bring unit to crank speed for purge cycle</li>
        <li>Purge — several volume air changes through the unit to clear any fuel</li>
        <li>At firing speed, ignite — establish flame, monitor exhaust temperature spread</li>
        <li>Accelerate to operating speed — watch for vibration, temperature excursions</li>
        <li>Synchronize generator and load up</li>
      </ol>

      <h3>Emissions Control</h3>
      <p>
        NOx (nitrogen oxides) are the primary emission concern. Controlled by:
        water/steam injection, Dry Low NOx (DLN) combustors, or post-combustion SCR.
      </p>
    </div>
  );
}

// --- Compressor Content ---
function CompressorContent() {
  return (
    <div className="space-y-6">
      <h2>Air Compression</h2>

      <h3>Compressor Types</h3>
      <ul>
        <li><strong>Reciprocating:</strong> Piston-cylinder. High pressure, lower flow. Single or multi-stage.</li>
        <li><strong>Rotary Screw:</strong> Two meshing helical screws. Continuous flow. Common in industrial plants.</li>
        <li><strong>Centrifugal:</strong> High-speed impeller. Very high flow, moderate pressure. Similar to centrifugal pump.</li>
      </ul>

      <h3>Multi-Stage Compression</h3>
      <p>
        Compressing gas in stages with intercooling between stages reduces power consumption
        and keeps discharge temperatures within safe limits. Each stage typically has a
        3:1 to 4:1 compression ratio.
      </p>

      <h3>Compressed Air System Components</h3>
      <ul>
        <li>Compressor + motor/driver</li>
        <li>Aftercooler — cools discharged air, condenses moisture</li>
        <li>Receiver tank — stores compressed air, dampens pulsations</li>
        <li>Dryer — removes remaining moisture (refrigerated, desiccant, or membrane)</li>
        <li>Filters and pressure regulators</li>
      </ul>
    </div>
  );
}

function CompressorOpContent() {
  return (
    <div className="space-y-6">
      <h2>Compressor Auxiliaries and Operation</h2>

      <h3>Reciprocating Compressor Start-up</h3>
      <ol>
        <li>Check oil level in crankcase</li>
        <li>Open cylinder drain valves (to prevent liquid slugging)</li>
        <li>Open cooling water to cylinders and intercoolers</li>
        <li>Ensure discharge valve is open (never start against closed discharge)</li>
        <li>Start motor, run briefly with drains open to clear condensation</li>
        <li>Close drains, check for unusual vibration or noise</li>
      </ol>

      <h3>Common Issues</h3>
      <ul>
        <li><strong>Liquid slugging:</strong> Incompressible liquid in cylinder can break valves, bend rods. Always drain before start.</li>
        <li><strong>Valve failure:</strong> Broken valve plates or springs. Indicated by reduced capacity, abnormal sound.</li>
        <li><strong>Overheating:</strong> Check intercooler effectiveness, cooling water flow.</li>
      </ul>
    </div>
  );
}

// --- Refrigeration Content ---
function RefrigerationContent() {
  const [step, setStep] = useState(0);
  return (
    <div className="space-y-6">
      <h2>Compression Refrigeration Systems</h2>

      <RefrigerationCycleDiagram step={step} totalSteps={5} onStepChange={setStep} />

      <h3>The Vapor Compression Cycle</h3>
      <p>The standard refrigeration cycle has four main components:</p>
      <ol>
        <li><strong>Compressor:</strong> Raises refrigerant pressure and temperature</li>
        <li><strong>Condenser:</strong> Rejects heat, condenses refrigerant to liquid</li>
        <li><strong>Expansion Valve (TXV):</strong> Creates pressure drop, controls refrigerant flow</li>
        <li><strong>Evaporator:</strong> Absorbs heat from space being cooled</li>
      </ol>

      <h3>COP (Coefficient of Performance)</h3>
      <p>COP = Cooling Effect (kW) / Power Input (kW). Higher COP = more efficient. Typical air conditioning COP: 3-5.</p>

      <h3>Superheat and Subcooling</h3>
      <ul>
        <li><strong>Superheat:</strong> Extra heat added to refrigerant vapor above its saturation temperature (at evaporator outlet). Ensures no liquid enters compressor.</li>
        <li><strong>Subcooling:</strong> Cooling refrigerant liquid below its saturation temperature (at condenser outlet). Improves efficiency.</li>
      </ul>
    </div>
  );
}

function RefrigerationCompContent() {
  return (
    <div className="space-y-6">
      <h2>Refrigeration Compressors</h2>
      <ul>
        <li><strong>Reciprocating:</strong> Piston type. Used in small to medium systems. Can be hermetic (motor sealed inside) or open-drive.</li>
        <li><strong>Screw:</strong> Twin helical rotors. Continuous compression. Large capacity, fewer moving parts.</li>
        <li><strong>Scroll:</strong> Two interleaving scrolls — one fixed, one orbiting. Smooth, quiet, efficient. Common in chillers.</li>
        <li><strong>Centrifugal:</strong> High-speed impeller. Very large capacity (thousands of tons). Used in large building chillers.</li>
      </ul>
    </div>
  );
}

// --- Engine Content ---
function EngineContent() {
  return (
    <div className="space-y-6">
      <h2>Internal Combustion Engines</h2>

      <h3>4-Stroke Cycle (Otto & Diesel)</h3>
      <ol>
        <li><strong>Intake:</strong> Piston moves down, intake valve open. Air (diesel) or air-fuel mixture (gas) enters.</li>
        <li><strong>Compression:</strong> Both valves closed, piston moves up. Compresses charge to high pressure/temperature.</li>
        <li><strong>Power:</strong> Fuel ignites. Diesel: fuel injected, auto-ignites from compression heat. Gas: spark plug ignites. Piston forced down.</li>
        <li><strong>Exhaust:</strong> Exhaust valve opens, piston moves up, expels combustion gases.</li>
      </ol>

      <h3>2-Stroke Cycle</h3>
      <p>Completes the cycle in two piston strokes (one revolution). Uses ports instead of valves. More power per displacement but less efficient and higher emissions.</p>

      <h3>Diesel vs. Gas</h3>
      <ul>
        <li><strong>Diesel:</strong> Compression ignition, high compression ratio (14:1 to 25:1), more efficient, higher torque. Common in standby generators.</li>
        <li><strong>Gas (Otto):</strong> Spark ignition, lower compression ratio (8:1 to 12:1). Used in smaller engines.</li>
      </ul>
    </div>
  );
}

// --- Controls Content ---
function ControlLoopsContent() {
  return (
    <div className="space-y-6">
      <h2>Control Loops</h2>

      <h3>PID Control — The Standard</h3>
      <ul>
        <li><strong>P (Proportional):</strong> Output proportional to error. Larger error = larger correction. Can result in steady-state offset.</li>
        <li><strong>I (Integral):</strong> Corrects based on accumulated past error. Eliminates offset but can cause overshoot.</li>
        <li><strong>D (Derivative):</strong> Corrects based on rate of change. Anticipates future error, dampens oscillations.</li>
      </ul>

      <h3>Control Modes</h3>
      <ul>
        <li><strong>On-Off (Bang-Bang):</strong> Simplest. Full on or full off. Used for simple level or temperature control.</li>
        <li><strong>Modulating:</strong> Proportional output. Used for most process control.</li>
        <li><strong>Cascade:</strong> Two controllers — primary (outer loop) sets setpoint for secondary (inner loop). Faster response.</li>
        <li><strong>Feedforward:</strong> Measures disturbance and adjusts before error occurs. Combined with feedback for best results.</li>
      </ul>
    </div>
  );
}

function BoilerControlsContent() {
  return (
    <div className="space-y-6">
      <h2>Boiler Control Systems</h2>

      <h3>3-Element Feedwater Control</h3>
      <p>Uses three measurements to control feedwater flow:</p>
      <ol>
        <li><strong>Drum Level:</strong> Primary controlled variable</li>
        <li><strong>Steam Flow:</strong> Feedforward — anticipates changes in demand</li>
        <li><strong>Feedwater Flow:</strong> Inner loop — ensures actual flow matches demand</li>
      </ol>
      <p>This compensates for the &ldquo;shrink and swell&rdquo; effect where drum level initially drops when demand increases (due to steam bubble collapse under pressure drop) then rises.</p>

      <h3>Combustion Controls</h3>
      <ul>
        <li><strong>Parallel positioning:</strong> Fuel and air valves positioned together based on steam demand signal</li>
        <li><strong>Full metering:</strong> Fuel and air flows measured and ratio controlled</li>
        <li><strong>Cross-limiting:</strong> Air leads on load increase, fuel leads on load decrease — prevents fuel-rich conditions</li>
        <li><strong>O₂ trim:</strong> Flue gas oxygen measurement trims air/fuel ratio for efficiency</li>
      </ul>
    </div>
  );
}

// --- Other Content Sections ---

function FeedwaterContent() {
  return (
    <div className="space-y-6">
      <h2>External Feedwater Treatment</h2>

      <h3>Why Treat Feedwater?</h3>
      <p>Untreated water causes: scale formation on tubes (reduces heat transfer, causes overheating), corrosion, carryover of solids into steam, and foaming in the boiler drum.</p>

      <h3>Treatment Methods</h3>
      <ul>
        <li><strong>Filtration:</strong> Removes suspended solids — sand filters, cartridge filters, multi-media</li>
        <li><strong>Softening (Ion Exchange):</strong> Removes calcium and magnesium hardness. Sodium zeolite softener exchanges Ca²⁺/Mg²⁺ for Na⁺</li>
        <li><strong>Demineralization:</strong> Removes all ions using cation + anion exchange resins. Produces very pure water for high-pressure boilers</li>
        <li><strong>Reverse Osmosis (RO):</strong> Membrane process; removes 95-99% of dissolved solids. Pre-treatment for demineralizers</li>
        <li><strong>Deaeration:</strong> Removes dissolved oxygen and CO₂ — major causes of corrosion. Uses steam to strip gases</li>
      </ul>
    </div>
  );
}

function BoilerWaterTreatmentContent() {
  return (
    <div className="space-y-6">
      <h2>Boiler Water Treatment (3rd Class)</h2>

      <h3>Internal Treatment Chemicals</h3>
      <ul>
        <li><strong>Phosphates:</strong> Precipitate calcium as soft sludge (not scale). Maintain phosphate residual.</li>
        <li><strong>Sulfites (Sodium Sulfite):</strong> Oxygen scavenger — reacts with dissolved O₂. Catalyzed by cobalt or elevated temperature.</li>
        <li><strong>Caustic Soda (NaOH):</strong> Raises pH to 10.5-11.5 to minimize corrosion.</li>
        <li><strong>Amines:</strong> Neutralize CO₂ in condensate return lines, raising pH to prevent carbonic acid corrosion.</li>
      </ul>

      <h3>Key Water Tests</h3>
      <ul>
        <li>pH (10.5-11.5 for boiler water)</li>
        <li>Total Dissolved Solids (TDS) — conductivity</li>
        <li>Hardness (should be near zero)</li>
        <li>Phosphate residual</li>
        <li>Sulfite residual (oxygen scavenger)</li>
        <li>Total alkalinity</li>
        <li>Silica (causes glassy deposits, carryover into steam)</li>
      </ul>
    </div>
  );
}

function ForcesContent() {
  return (
    <div className="space-y-6">
      <h2>Forces and Moments</h2>

      <h3>Scalar vs. Vector Quantities</h3>
      <ul>
        <li><strong>Scalar:</strong> Has magnitude only. Examples: mass (kg), volume (m³), time (s), temperature (°C).</li>
        <li><strong>Vector:</strong> Has magnitude AND direction. Examples: force (N), velocity (m/s), displacement (m).</li>
      </ul>

      <h3>Force Systems</h3>
      <ul>
        <li><strong>Concurrent:</strong> All forces pass through a common point.</li>
        <li><strong>Coplanar:</strong> All forces lie in the same plane.</li>
        <li><strong>Resultant:</strong> A single force that has the same effect as all forces combined.</li>
        <li><strong>Equilibrant:</strong> Equal and opposite to the resultant. Brings system into equilibrium.</li>
      </ul>

      <h3>Resolution of Forces</h3>
      <p>For a force F at angle θ from horizontal:</p>
      <ul>
        <li>Horizontal component: Fx = F × cos(θ)</li>
        <li>Vertical component: Fy = F × sin(θ)</li>
        <li>Resultant: R = √(Fx² + Fy²)</li>
        <li>Angle: θ = tan⁻¹(Fy/Fx)</li>
      </ul>

      <h3>Moments</h3>
      <p>Moment = Force × Perpendicular distance. Clockwise moments = Counterclockwise moments at equilibrium.</p>
    </div>
  );
}

function ThermoIntroContent() {
  return (
    <div className="space-y-6">
      <h2>Introduction to Thermodynamics</h2>

      <h3>Laws of Thermodynamics</h3>
      <ol>
        <li><strong>Zeroth Law:</strong> If A = B and B = C in temperature, then A = C. Foundation for temperature measurement.</li>
        <li><strong>First Law:</strong> Energy cannot be created or destroyed — only converted. ΔU = Q - W (Change in internal energy = Heat added - Work done).</li>
        <li><strong>Second Law:</strong> Heat flows naturally from hot to cold. No heat engine can be 100% efficient.</li>
      </ol>

      <h3>Heat Transfer Mechanisms</h3>
      <ul>
        <li><strong>Conduction:</strong> Heat transfer through a solid material or between objects in direct contact.</li>
        <li><strong>Convection:</strong> Heat transfer by fluid movement. Natural (density-driven) or forced (fan/pump).</li>
        <li><strong>Radiation:</strong> Heat transfer by electromagnetic waves. No medium required. Dominant in boiler furnaces.</li>
      </ul>

      <h3>Key Formulas</h3>
      <ul>
        <li>Conduction: Q = kA(ΔT)/L (Fourier&apos;s Law)</li>
        <li>Convection: Q = hA(ΔT)</li>
        <li>Radiation: Q = εσAT⁴ (Stefan-Boltzmann)</li>
        <li>Sensible Heat: Q = mcΔT</li>
        <li>Latent Heat: Q = mL</li>
      </ul>
    </div>
  );
}

function SteamThermoContent() {
  return (
    <div className="space-y-6">
      <h2>Thermodynamics of Steam</h2>

      <h3>States of Steam</h3>
      <ul>
        <li><strong>Saturated Liquid:</strong> Water at its boiling point but still 100% liquid.</li>
        <li><strong>Wet Steam:</strong> Mixture of saturated liquid and saturated vapor. Defined by quality/dryness fraction (x).</li>
        <li><strong>Saturated Vapor (Dry Saturated):</strong> 100% vapor at boiling point. No liquid droplets.</li>
        <li><strong>Superheated Steam:</strong> Steam heated above saturation temperature at constant pressure. Has more energy and is invisible.</li>
      </ul>

      <h3>Steam Tables</h3>
      <p>Steam tables provide thermodynamic properties: saturation temperature, specific volume (vf, vg), enthalpy (hf, hfg, hg), and entropy (sf, sg).</p>

      <h3>Key Calculations</h3>
      <ul>
        <li>Enthalpy of wet steam: h = hf + x × hfg</li>
        <li>Specific volume of wet steam: v = vf + x × vfg</li>
        <li>Where x = dryness fraction (0 for saturated liquid, 1 for dry saturated)</li>
      </ul>
    </div>
  );
}

function GasLawsContent() {
  return (
    <div className="space-y-6">
      <h2>Gas Laws and Calculations</h2>

      <h3>Fundamental Gas Laws</h3>
      <ul>
        <li><strong>Boyle&apos;s Law:</strong> P₁V₁ = P₂V₂ (at constant T). Pressure and volume are inversely proportional.</li>
        <li><strong>Charles&apos; Law:</strong> V₁/T₁ = V₂/T₂ (at constant P). Volume is proportional to absolute temperature.</li>
        <li><strong>Gay-Lussac&apos;s Law:</strong> P₁/T₁ = P₂/T₂ (at constant V). Pressure is proportional to absolute temperature.</li>
      </ul>

      <h3>Combined Gas Law</h3>
      <p>P₁V₁/T₁ = P₂V₂/T₂ (with T in Kelvin: K = °C + 273.15)</p>

      <h3>Ideal Gas Law</h3>
      <p>PV = nRT where R = 8.314 J/(mol·K)</p>

      <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
        <h4 className="text-amber-400 font-semibold mb-2">💡 Always use Absolute Values</h4>
        <p className="text-sm text-slate-300">
          Temperature must be in Kelvin (K = °C + 273.15) and pressure must be absolute (gauge pressure + atmospheric pressure).
        </p>
      </div>
    </div>
  );
}

function HeatTransferContent() {
  return (
    <div className="space-y-6">
      <h2>Thermal Expansion and Heat Transfer</h2>

      <h3>Thermal Expansion</h3>
      <ul>
        <li><strong>Linear expansion:</strong> ΔL = L₀ × α × ΔT where α is the coefficient of linear expansion.</li>
        <li>Steel: α ≈ 12 × 10⁻⁶ /°C (expands ~1.2mm per meter per 100°C rise)</li>
        <li>This is why boilers have expansion joints, sliding feet, and why piping needs expansion loops.</li>
      </ul>

      <h3>Heat Exchanger Calculations</h3>
      <ul>
        <li><strong>LMTD (Log Mean Temperature Difference):</strong> ΔTm = (ΔT₁ - ΔT₂) / ln(ΔT₁/ΔT₂)</li>
        <li><strong>Heat Transfer:</strong> Q = U × A × ΔTm where U = overall heat transfer coefficient</li>
      </ul>

      <h3>Parallel vs. Counter Flow</h3>
      <ul>
        <li><strong>Parallel flow:</strong> Both fluids enter at same end. Lower LMTD. Used when materials can&apos;t handle high temperatures.</li>
        <li><strong>Counter flow:</strong> Fluids enter at opposite ends. Higher LMTD = more efficient heat transfer. Most common.</li>
      </ul>
    </div>
  );
}

function BasicElectricityContent() {
  return (
    <div className="space-y-6">
      <h2>Basic Electricity</h2>

      <h3>Ohm&apos;s Law</h3>
      <p>V = I × R where V = voltage (volts), I = current (amperes), R = resistance (ohms)</p>

      <h3>Power in DC Circuits</h3>
      <ul>
        <li>P = V × I</li>
        <li>P = I²R</li>
        <li>P = V²/R</li>
      </ul>

      <h3>Series vs. Parallel Circuits</h3>
      <ul>
        <li><strong>Series:</strong> R_total = R₁ + R₂ + R₃... Current same through all. Voltage divides.</li>
        <li><strong>Parallel:</strong> 1/R_total = 1/R₁ + 1/R₂ + 1/R₃... Voltage same across all. Current divides.</li>
      </ul>

      <h3>AC Power</h3>
      <ul>
        <li><strong>Real Power (P):</strong> V × I × cos(φ) — watts (W). Does actual work.</li>
        <li><strong>Reactive Power (Q):</strong> V × I × sin(φ) — volt-amperes reactive (VAR). Stored in magnetic/electric fields.</li>
        <li><strong>Apparent Power (S):</strong> V × I — volt-amperes (VA). Total power supplied.</li>
        <li><strong>Power Factor:</strong> cos(φ) = P/S. Goal: as close to 1.0 as possible.</li>
      </ul>
    </div>
  );
}

function MotorsContent() {
  return (
    <div className="space-y-6">
      <h2>Motors & Generators</h2>

      <h3>Induction Motors — The Workhorse</h3>
      <p>Most common industrial motor. Stator creates rotating magnetic field. Rotor (squirrel cage) is dragged along by the field at slightly less than synchronous speed.</p>

      <h3>Synchronous Speed</h3>
      <p>Ns = 120f/P where: f = frequency (Hz), P = number of poles.</p>
      <p>60 Hz: 2-pole = 3600 RPM, 4-pole = 1800 RPM, 6-pole = 1200 RPM.</p>

      <h3>Slip</h3>
      <p>Slip = (Ns - Nr)/Ns × 100%. The rotor must run slightly slower than synchronous speed to induce current. Typical slip: 2-5%.</p>

      <h3>Motor Protection</h3>
      <ul>
        <li>Overload (thermal) — protects against sustained overcurrent</li>
        <li>Short circuit (magnetic breaker/fuses)</li>
        <li>Phase failure/phase reversal</li>
        <li>Undervoltage</li>
        <li>Ground fault</li>
      </ul>
    </div>
  );
}

function TransformersContent() {
  return (
    <div className="space-y-6">
      <h2>Transformers</h2>

      <h3>Operating Principle</h3>
      <p>A transformer transfers electrical energy between circuits through electromagnetic induction. Alternating current in the primary winding creates a varying magnetic flux in the core, which induces voltage in the secondary winding.</p>

      <h3>Turns Ratio</h3>
      <p>Vp/Vs = Np/Ns = Is/Ip</p>
      <ul>
        <li>Step-up: Ns {'>'} Np → Vs {'>'} Vp</li>
        <li>Step-down: Ns {'<'} Np → Vs {'<'} Vp</li>
      </ul>

      <h3>Transformer Types</h3>
      <ul>
        <li><strong>Core type:</strong> Windings surround the core. Most common.</li>
        <li><strong>Shell type:</strong> Core surrounds the windings. Better short-circuit strength.</li>
      </ul>

      <h3>Cooling Methods</h3>
      <ul>
        <li>Dry type (air cooled) — indoor, smaller sizes</li>
        <li>Oil immersed (ONAN) — oil natural, air natural. Most common.</li>
        <li>Oil immersed with forced cooling (ONAF, OFAF)</li>
      </ul>
    </div>
  );
}

function CoolingTowersContent() {
  return (
    <div className="space-y-6">
      <h2>Cooling Towers</h2>

      <h3>Purpose</h3>
      <p>Rejects waste heat from industrial processes or HVAC systems to the atmosphere through evaporative cooling of water.</p>

      <h3>Types</h3>
      <ul>
        <li><strong>Natural Draft:</strong> Hyperbolic shape creates draft. Very large. Used in power plants. No fan power needed.</li>
        <li><strong>Mechanical Draft — Forced:</strong> Fan at intake pushes air in. Subject to recirculation.</li>
        <li><strong>Mechanical Draft — Induced:</strong> Fan at outlet pulls air through. Better air distribution. Most common industrial type.</li>
      </ul>

      <h3>Cooling Tower Terms</h3>
      <ul>
        <li><strong>Approach:</strong> Leaving water temperature minus wet bulb temperature. Smaller approach = better performance.</li>
        <li><strong>Range:</strong> Entering water temperature minus leaving water temperature. Heat load indicator.</li>
        <li><strong>Drift:</strong> Water droplets carried out with exhaust air. Minimized by drift eliminators.</li>
        <li><strong>Blowdown:</strong> Water intentionally removed to control dissolved solids concentration. Prevents scaling.</li>
      </ul>
    </div>
  );
}

// --- Generic Chapter (for chapters without custom interactive content yet) ---
function GenericChapterContent({ chapter }: { chapter: any }) {
  return (
    <div className="space-y-6">
      <p className="text-slate-400 italic">
        Full interactive content for this chapter is being developed. Below is the chapter overview
        based on the PanGlobal curriculum.
      </p>

      {chapter.learningObjectives.length > 0 && (
        <>
          <h2>Learning Objectives</h2>
          <ol className="list-decimal pl-5 space-y-1">
            {chapter.learningObjectives.map((obj: string, i: number) => (
              <li key={i} className="text-slate-300">{obj}</li>
            ))}
          </ol>
        </>
      )}

      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mt-6 text-center">
        <p className="text-slate-400 mb-2">📚 This chapter is part of the {chapter.moduleId.toUpperCase()} module</p>
        <p className="text-sm text-slate-500">
          Estimated study time: {chapter.estimatedMinutes} minutes
          {chapter.hasQuiz && ' • Includes quiz'}
          {chapter.hasAnimations && ' • Includes animations'}
        </p>
        <p className="text-xs text-slate-600 mt-4">
          Content being migrated from PanGlobal PDF. Check back soon for full interactive content
          with animated diagrams and voice narration.
        </p>
      </div>
    </div>
  );
}
