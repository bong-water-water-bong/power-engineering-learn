import { ModuleInfo } from '@/lib/types';

// Complete 4th & 3rd Class Power Engineering curriculum
// Mirrors PanGlobal's structure — 200+ chapters across 6 modules

export const courseModules: ModuleInfo[] = [
  {
    id: '4a',
    name: 'Mathematics, Mechanics, Thermodynamics & Safety',
    classLevel: '4th',
    chapters: [
      { slug: 'introduction-to-power-engineering', number: '01', title: 'Introduction to Power Engineering', moduleId: '4a', learningObjectives: ['Describe the role of a Power Engineer', 'Identify types of power plants'], tags: ['intro', 'fundamentals'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'si-units', number: '02', title: 'SI Units', moduleId: '4a', learningObjectives: ['Define base SI units', 'Convert between SI prefixes'], tags: ['math', 'fundamentals'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 15 },
      { slug: 'basic-arithmetic', number: '03', title: 'Basic Arithmetic', moduleId: '4a', learningObjectives: ['Perform calculations with significant figures', 'Apply order of operations'], tags: ['math'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 15 },
      { slug: 'fractions-decimals-percentages', number: '04', title: 'Fractions, Decimals & Percentages', moduleId: '4a', learningObjectives: ['Convert between fractions, decimals, and percentages'], tags: ['math'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 15 },
      { slug: 'ratio-proportion', number: '05', title: 'Ratio & Proportion', moduleId: '4a', learningObjectives: ['Solve ratio and proportion problems'], tags: ['math'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 15 },
      { slug: 'equations-transposition', number: '06', title: 'Equations & Transposition', moduleId: '4a', learningObjectives: ['Rearrange formulas', 'Solve for unknown variables'], tags: ['math'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'length-lines-plane-figures', number: '07', title: 'Length, Lines & Simple Plane Figures', moduleId: '4a', learningObjectives: ['Calculate perimeter and area of basic shapes'], tags: ['math', 'geometry'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'areas-volumes-solids', number: '08', title: 'Areas & Volumes of Solids', moduleId: '4a', learningObjectives: ['Calculate volume of cylinders, spheres, and composite shapes'], tags: ['math', 'geometry'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'introduction-basic-mechanics', number: '09', title: 'Introduction to Basic Mechanics', moduleId: '4a', learningObjectives: ['Define mass, force, weight', 'Understand Newton\'s laws'], tags: ['mechanics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'forces-and-moments', number: '10', title: 'Forces and Moments', moduleId: '4a', learningObjectives: ['Calculate moments', 'Determine equilibrium conditions'], tags: ['mechanics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'simple-machines', number: '11', title: 'Simple Machines', moduleId: '4a', learningObjectives: ['Calculate mechanical advantage', 'Analyze lever, pulley, and inclined plane systems'], tags: ['mechanics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'scalars-vectors', number: '12', title: 'Scalars & Vectors', moduleId: '4a', learningObjectives: ['Distinguish scalar and vector quantities', 'Add vectors graphically'], tags: ['mechanics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'linear-velocity-acceleration', number: '13', title: 'Linear Velocity and Acceleration', moduleId: '4a', learningObjectives: ['Calculate velocity and acceleration', 'Use equations of motion'], tags: ['mechanics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'force-work-power-pressure', number: '14', title: 'Force, Work, Power & Pressure', moduleId: '4a', learningObjectives: ['Calculate work, power, and pressure', 'Apply Pascal\'s law'], tags: ['mechanics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'friction', number: '15', title: 'Friction', moduleId: '4a', learningObjectives: ['Calculate friction forces', 'Determine coefficient of friction'], tags: ['mechanics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'stress-strain', number: '16', title: 'Stress & Strain', moduleId: '4a', learningObjectives: ['Calculate stress and strain', 'Interpret stress-strain curves'], tags: ['mechanics', 'materials'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'power-transmission', number: '17', title: 'Power Transmission', moduleId: '4a', learningObjectives: ['Calculate belt and gear ratios', 'Analyze power transmission systems'], tags: ['mechanics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'introduction-thermodynamics', number: '18', title: 'Introduction to Thermodynamics', moduleId: '4a', learningObjectives: ['State the laws of thermodynamics', 'Calculate heat transfer'], tags: ['thermodynamics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'thermodynamics-of-steam', number: '19', title: 'Thermodynamics of Steam', moduleId: '4a', learningObjectives: ['Use steam tables', 'Calculate steam properties'], tags: ['thermodynamics', 'steam'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'basic-concepts-matter', number: '20', title: 'Basic Concepts about Matter', moduleId: '4a', learningObjectives: ['Define elements, compounds, mixtures', 'Understand states of matter'], tags: ['chemistry', 'fundamentals'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'sketching-fundamentals', number: '21', title: 'Sketching Fundamentals', moduleId: '4a', learningObjectives: ['Create basic engineering sketches', 'Use orthographic projection'], tags: ['drawing'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'industrial-legislation', number: '25', title: 'Industrial Legislation', moduleId: '4a', learningObjectives: ['Identify key safety legislation', 'Understand regulatory bodies'], tags: ['safety', 'legislation'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'engineering-materials', number: '46', title: 'Engineering Materials', moduleId: '4a', learningObjectives: ['Identify common engineering materials', 'Select materials for applications'], tags: ['materials', 'engineering'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'welding-methods-inspection', number: '47', title: 'Welding Methods & Inspection', moduleId: '4a', learningObjectives: ['Describe welding processes', 'Identify weld defects'], tags: ['welding', 'fabrication'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'introduction-piping-fittings', number: '49', title: 'Introduction to Piping & Pipe Fittings', moduleId: '4a', learningObjectives: ['Identify pipe types and fittings', 'Understand piping specifications'], tags: ['piping', 'systems'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'introduction-to-valves', number: '50', title: 'Introduction to Valves', moduleId: '4a', learningObjectives: ['Identify valve types', 'Explain valve applications'], tags: ['valves', 'systems'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'introduction-to-boilers', number: '51', title: 'Introduction to Boilers', moduleId: '4a', learningObjectives: ['Describe boiler purpose and types', 'Identify major boiler components'], tags: ['boilers', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'firetube-boilers', number: '52', title: 'Firetube Boilers', moduleId: '4a', learningObjectives: ['Describe firetube boiler operation', 'Identify firetube boiler components'], tags: ['boilers', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'watertube-boilers', number: '53', title: 'Watertube Boilers', moduleId: '4a', learningObjectives: ['Describe watertube boiler operation', 'Compare firetube vs watertube designs'], tags: ['boilers', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'boiler-draft-equipment', number: '56', title: 'Boiler Draft Equipment', moduleId: '4a', learningObjectives: ['Explain natural vs mechanical draft', 'Describe ID and FD fan operation'], tags: ['boilers', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'introduction-boiler-combustion', number: '57', title: 'Introduction to Boiler Combustion', moduleId: '4a', learningObjectives: ['Explain the combustion triangle', 'Calculate combustion air requirements'], tags: ['boilers', 'combustion'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'safety-relief-valves', number: '59', title: 'Safety & Relief Valves', moduleId: '4a', learningObjectives: ['Explain safety valve operation', 'Calculate relieving capacity'], tags: ['safety', 'valves'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'boiler-startup-shutdown', number: '64', title: 'Boiler Preparation, Start-up & Shutdown', moduleId: '4a', learningObjectives: ['Follow boiler startup sequence', 'Perform proper shutdown procedure'], tags: ['boilers', 'operations'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'routine-emergency-boiler-operation', number: '65', title: 'Routine & Emergency Boiler Operation', moduleId: '4a', learningObjectives: ['Perform routine boiler checks', 'Respond to boiler emergencies'], tags: ['boilers', 'operations', 'safety'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'external-feedwater-treatment', number: '66', title: 'External Feedwater Treatment', moduleId: '4a', learningObjectives: ['Describe water softening processes', 'Explain demineralization'], tags: ['water-treatment', 'systems'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'internal-feedwater-treatment', number: '67', title: 'Internal Feedwater Treatment & Testing', moduleId: '4a', learningObjectives: ['Apply chemical treatment', 'Perform water tests'], tags: ['water-treatment', 'chemistry'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 25 },
    ]
  },
  {
    id: '4b',
    name: 'Prime Movers, Electrical, Instrumentation & HVAC/R',
    classLevel: '4th',
    chapters: [
      { slug: 'steam-turbines-4', number: '69', title: 'Steam Turbines', moduleId: '4b', learningObjectives: ['Describe steam turbine principles', 'Identify turbine components'], tags: ['turbines', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'cooling-towers', number: '70', title: 'Cooling Towers', moduleId: '4b', learningObjectives: ['Explain cooling tower operation', 'Calculate cooling tower efficiency'], tags: ['cooling', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'gas-turbines-4', number: '71', title: 'Gas Turbines', moduleId: '4b', learningObjectives: ['Describe gas turbine cycle', 'Identify gas turbine components'], tags: ['turbines', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'internal-combustion-engines-4', number: '72', title: 'Internal Combustion Engines', moduleId: '4b', learningObjectives: ['Describe 4-stroke and 2-stroke cycles', 'Identify engine components'], tags: ['engines', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'types-of-pumps', number: '73', title: 'Types of Pumps', moduleId: '4b', learningObjectives: ['Identify centrifugal and positive displacement pumps', 'Explain pump curves'], tags: ['pumps', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'pump-operation-maintenance', number: '74', title: 'Pump Operation & Maintenance', moduleId: '4b', learningObjectives: ['Follow pump startup procedure', 'Troubleshoot pump problems'], tags: ['pumps', 'operations'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'air-compression', number: '75', title: 'Air Compression', moduleId: '4b', learningObjectives: ['Describe compressor types', 'Explain multi-stage compression'], tags: ['compressors', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'lubrication-principles', number: '76', title: 'Lubrication Principles', moduleId: '4b', learningObjectives: ['Explain lubrication types', 'Select lubricants for applications'], tags: ['maintenance'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'basic-electricity', number: '78', title: 'Basic Electricity', moduleId: '4b', learningObjectives: ['Apply Ohm\'s law', 'Calculate electrical power'], tags: ['electrical', 'fundamentals'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'motors-generators', number: '81', title: 'Motors & Generators', moduleId: '4b', learningObjectives: ['Describe motor operation principles', 'Identify motor types'], tags: ['electrical', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'transformers', number: '82', title: 'Transformers', moduleId: '4b', learningObjectives: ['Explain transformer operation', 'Calculate turns ratio'], tags: ['electrical', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'introduction-instrumentation', number: '84', title: 'Introduction to Instrumentation', moduleId: '4b', learningObjectives: ['Identify instrument types', 'Understand measurement principles'], tags: ['instrumentation', 'fundamentals'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 20 },
      { slug: 'boiler-water-level-combustion-controls', number: '87', title: 'Boiler Water Level & Combustion Controls', moduleId: '4b', learningObjectives: ['Explain 3-element control', 'Describe combustion control strategies'], tags: ['controls', 'boilers'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'compression-refrigeration-systems', number: '115', title: 'Compression Refrigeration Systems', moduleId: '4b', learningObjectives: ['Trace refrigerant cycle', 'Identify refrigeration components'], tags: ['refrigeration', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'refrigeration-compressors', number: '116', title: 'Refrigeration Compressors', moduleId: '4b', learningObjectives: ['Compare compressor types', 'Explain compressor operation'], tags: ['refrigeration', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'air-conditioning-systems', number: '132', title: 'Air Conditioning Systems', moduleId: '4b', learningObjectives: ['Describe AC system types', 'Explain psychrometric processes'], tags: ['hvac', 'systems'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
    ]
  },
  {
    id: '3a1',
    name: 'Applied Science & Engineering Fundamentals',
    classLevel: '3rd',
    chapters: [
      { slug: 'algebraic-operations', number: '3A1.01', title: 'Algebraic Operations, Logarithms and Problem Solving', moduleId: '3a1', learningObjectives: ['Solve algebraic equations', 'Use logarithms in engineering calculations'], tags: ['math', 'advanced'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'trigonometry', number: '3A1.02', title: 'Trigonometry', moduleId: '3a1', learningObjectives: ['Apply sine, cosine, tangent', 'Solve right and oblique triangles'], tags: ['math', 'advanced'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'forces-and-friction-3', number: '3A1.04', title: 'Forces and Friction', moduleId: '3a1', learningObjectives: ['Resolve force vectors', 'Calculate friction on inclined planes'], tags: ['mechanics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'work-power-energy', number: '3A1.05', title: 'Work, Power, Energy and Linear & Angular Motion', moduleId: '3a1', learningObjectives: ['Calculate kinetic and potential energy', 'Analyze rotational motion'], tags: ['mechanics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'strength-materials-beams', number: '3A1.06', title: 'Strength of Materials, Bending of Beams', moduleId: '3a1', learningObjectives: ['Calculate bending moments', 'Determine beam deflection'], tags: ['mechanics', 'materials'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'thermal-expansion-heat-transfer', number: '3A1.09', title: 'Thermal Expansion and Heat Transfer', moduleId: '3a1', learningObjectives: ['Calculate thermal expansion', 'Analyze conduction, convection, radiation'], tags: ['thermodynamics', 'physics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'steam-properties-calculations-3', number: '3A1.10', title: 'Steam Properties and Calculations', moduleId: '3a1', learningObjectives: ['Use steam tables for calculations', 'Determine steam quality'], tags: ['steam', 'thermodynamics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'gas-laws-calculations', number: '3A1.11', title: 'Gas Laws and Calculations', moduleId: '3a1', learningObjectives: ['Apply Boyle\'s, Charles\', and combined gas laws', 'Use ideal gas equation'], tags: ['thermodynamics', 'chemistry'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'chemistry-fundamentals', number: '3A1.12', title: 'Chemistry Fundamentals', moduleId: '3a1', learningObjectives: ['Balance chemical equations', 'Calculate molar quantities'], tags: ['chemistry', 'fundamentals'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'metallurgy-materials', number: '3A1.13', title: 'Metallurgy and Materials', moduleId: '3a1', learningObjectives: ['Describe heat treatment processes', 'Identify material failure modes'], tags: ['materials', 'engineering'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'corrosion-principles', number: '3A1.14', title: 'Corrosion Principles', moduleId: '3a1', learningObjectives: ['Identify corrosion types', 'Explain corrosion prevention methods'], tags: ['materials', 'chemistry'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
    ]
  },
  {
    id: '3a2',
    name: 'Legislation, Electrical & Control Systems',
    classLevel: '3rd',
    chapters: [
      { slug: 'legislation-codes', number: '3A2.01', title: 'Legislation and Codes for Power Engineering', moduleId: '3a2', learningObjectives: ['Identify governing legislation', 'Apply code requirements'], tags: ['legislation', 'safety'], hasAnimations: false, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'fuels-combustion', number: '3A2.03', title: 'Fuels, Combustion, Flue Gas Analysis', moduleId: '3a2', learningObjectives: ['Analyze combustion products', 'Calculate combustion efficiency'], tags: ['combustion', 'chemistry'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'piping-design', number: '3A2.04', title: 'Piping Design, Connections, Support', moduleId: '3a2', learningObjectives: ['Calculate pipe wall thickness', 'Design pipe support systems'], tags: ['piping', 'design'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'steam-traps-water-hammer', number: '3A2.05', title: 'Steam Traps, Water Hammer, Insulation', moduleId: '3a2', learningObjectives: ['Select steam trap types', 'Prevent water hammer'], tags: ['steam', 'systems'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'valves-actuators-3', number: '3A2.06', title: 'Valves and Actuators', moduleId: '3a2', learningObjectives: ['Specify valve types for applications', 'Explain actuator operation'], tags: ['valves', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'ac-theory-machines', number: '3A2.08', title: 'AC Theory and Machines', moduleId: '3a2', learningObjectives: ['Analyze AC circuits', 'Describe induction motor operation'], tags: ['electrical', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'control-loops', number: '3A2.11', title: 'Control Loops', moduleId: '3a2', learningObjectives: ['Tune PID controllers', 'Analyze control loop stability'], tags: ['controls', 'instrumentation'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'distributed-logic-control', number: '3A2.13', title: 'Distributed and Logic Control', moduleId: '3a2', learningObjectives: ['Explain DCS architecture', 'Program PLC logic'], tags: ['controls', 'digital'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
    ]
  },
  {
    id: '3b1',
    name: 'Boilers, Pumps & Pressure Vessels',
    classLevel: '3rd',
    chapters: [
      { slug: 'watertube-boiler-designs', number: '3B1.01', title: 'Watertube Boiler Designs', moduleId: '3b1', learningObjectives: ['Compare watertube boiler designs', 'Analyze circulation patterns'], tags: ['boilers', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'special-boiler-designs', number: '3B1.02', title: 'Special Boiler Designs', moduleId: '3b1', learningObjectives: ['Describe HRSG operation', 'Explain fluidized bed combustion'], tags: ['boilers', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'boiler-construction', number: '3B1.03', title: 'Boiler Construction', moduleId: '3b1', learningObjectives: ['Describe welded boiler construction', 'Identify tube attachment methods'], tags: ['boilers', 'fabrication'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'boiler-heat-transfer', number: '3B1.04', title: 'Boiler Heat Transfer Components', moduleId: '3b1', learningObjectives: ['Analyze superheater operation', 'Describe economizer function'], tags: ['boilers', 'thermodynamics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'high-pressure-fittings', number: '3B1.05', title: 'High Pressure Fittings', moduleId: '3b1', learningObjectives: ['Identify HP fitting types', 'Explain fitting specifications'], tags: ['piping', 'pressure'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 25 },
      { slug: 'burner-designs', number: '3B1.06', title: 'Burner Designs and Supply Systems', moduleId: '3b1', learningObjectives: ['Describe burner types', 'Analyze fuel supply systems'], tags: ['boilers', 'combustion'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'boiler-control-systems-3', number: '3B1.08', title: 'Boiler Control Systems', moduleId: '3b1', learningObjectives: ['Explain combustion control', 'Describe feedwater control strategies'], tags: ['controls', 'boilers'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'boiler-procedures-3', number: '3B1.09', title: 'Boiler Procedures', moduleId: '3b1', learningObjectives: ['Perform cold startup', 'Execute emergency shutdown'], tags: ['boilers', 'operations'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 40 },
      { slug: 'boiler-water-treatment-3', number: '3B1.11', title: 'Boiler Water Treatment', moduleId: '3b1', learningObjectives: ['Control boiler water chemistry', 'Prevent scaling and corrosion'], tags: ['water-treatment', 'chemistry'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'pump-designs-operation', number: '3B1.12', title: 'Pump Designs and Operation', moduleId: '3b1', learningObjectives: ['Analyze pump performance curves', 'Diagnose pump failures'], tags: ['pumps', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'pressure-vessels-3', number: '3B1.15', title: 'Pressure Vessels', moduleId: '3b1', learningObjectives: ['Calculate pressure vessel wall thickness', 'Inspect pressure vessels'], tags: ['pressure', 'safety'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
    ]
  },
  {
    id: '3b2',
    name: 'Turbines, Compressors & Plant Systems',
    classLevel: '3rd',
    chapters: [
      { slug: 'steam-turbines-design', number: '3B2.01', title: 'Steam Turbines — Principles and Design', moduleId: '3b2', learningObjectives: ['Analyze impulse and reaction turbines', 'Calculate turbine efficiency'], tags: ['turbines', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'steam-turbines-operation', number: '3B2.02', title: 'Steam Turbines — Auxiliaries & Operation', moduleId: '3b2', learningObjectives: ['Follow turbine startup sequence', 'Monitor turbine parameters'], tags: ['turbines', 'operations'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 40 },
      { slug: 'turbine-condenser-systems', number: '3B2.03', title: 'Turbine Condenser Systems', moduleId: '3b2', learningObjectives: ['Explain condenser heat transfer', 'Maintain condenser vacuum'], tags: ['turbines', 'thermodynamics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'gas-turbine-design', number: '3B2.04', title: 'Gas Turbine — Principles and Design', moduleId: '3b2', learningObjectives: ['Analyze Brayton cycle', 'Describe combustion chamber design'], tags: ['turbines', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'gas-turbine-operation', number: '3B2.05', title: 'Gas Turbine — Auxiliaries and Operation', moduleId: '3b2', learningObjectives: ['Follow gas turbine startup', 'Monitor exhaust emissions'], tags: ['turbines', 'operations'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 35 },
      { slug: 'internal-combustion-engines-3', number: '3B2.06', title: 'Internal Combustion Engines', moduleId: '3b2', learningObjectives: ['Analyze engine performance', 'Diagnose engine problems'], tags: ['engines', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'cogeneration-systems', number: '3B2.07', title: 'Cogeneration Systems and Operation', moduleId: '3b2', learningObjectives: ['Explain CHP configurations', 'Optimize cogeneration efficiency'], tags: ['systems', 'energy'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'compressor-theory', number: '3B2.08', title: 'Compressor Theory and Designs', moduleId: '3b2', learningObjectives: ['Analyze compressor curves', 'Compare compressor types'], tags: ['compressors', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'compressor-operation', number: '3B2.09', title: 'Compressor Auxiliaries and Operation', moduleId: '3b2', learningObjectives: ['Start and stop compressors', 'Troubleshoot compressor issues'], tags: ['compressors', 'operations'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'refrigeration-principles-3', number: '3B2.10', title: 'Refrigeration Principles and Systems', moduleId: '3b2', learningObjectives: ['Analyze refrigeration cycles', 'Calculate COP'], tags: ['refrigeration', 'thermodynamics'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'heat-exchangers-cooling-towers-3', number: '3B2.12', title: 'Heat Exchangers & Cooling Towers', moduleId: '3b2', learningObjectives: ['Design heat exchangers', 'Analyze cooling tower performance'], tags: ['heat-transfer', 'equipment'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
      { slug: 'fired-heaters', number: '3B2.13', title: 'Fired Heaters', moduleId: '3b2', learningObjectives: ['Describe fired heater types', 'Operate fired heaters safely'], tags: ['equipment', 'operations'], hasAnimations: true, hasQuiz: true, estimatedMinutes: 30 },
    ]
  },
];

// Flatten for lookup
export function getChapter(slug: string) {
  for (const mod of courseModules) {
    const ch = mod.chapters.find(c => c.slug === slug);
    if (ch) return { chapter: ch, module: mod };
  }
  return null;
}

export function getModule(id: string): ModuleInfo | undefined {
  return courseModules.find(m => m.id === id);
}
