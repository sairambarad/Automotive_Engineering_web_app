
import { ComponentNode, EvolutionMilestone } from './types';

export const EVOLUTION_TIMELINE: EvolutionMilestone[] = [
  {
    year: 1886,
    title: "Benz Patent-Motorwagen",
    description: "The birth of the modern automobile with a rear-mounted single-cylinder engine.",
    impact: "Efficiency: ~3% | Top Speed: 16 km/h",
    category: 'POWERTRAIN'
  },
  {
    year: 1908,
    title: "Ford Model T Production",
    description: "Introduction of the assembly line, making cars accessible to the masses.",
    impact: "Mass production capability | Standardization",
    category: 'POWERTRAIN'
  },
  {
    year: 1920,
    title: "Hydraulic Brake Systems",
    description: "Malcolm Loughead's hydraulic four-wheel braking system adoption.",
    impact: "Safety: 40% reduction in stopping distance",
    category: 'SAFETY'
  },
  {
    year: 1950,
    title: "Direct Fuel Injection (ICE)",
    description: "Bosch introduces mechanical fuel injection for aircraft, transitioning to cars.",
    impact: "Efficiency: +15% power density",
    category: 'POWERTRAIN'
  },
  {
    year: 1968,
    title: "Electronic Control Unit (ECU)",
    description: "Volkswagen introduces the first mass-produced electronic fuel injection control.",
    impact: "Transition from mechanical to digital mapping",
    category: 'ELECTRONICS'
  },
  {
    year: 1980,
    title: "ABS Standard Integration",
    description: "Mercedes-Benz S-Class makes Anti-lock Braking Systems standard.",
    impact: "Safety: Significant reduction in skid-related accidents",
    category: 'SAFETY'
  },
  {
    year: 1997,
    title: "Hybrid Revolution (Prius)",
    description: "Toyota launches the Prius, the first mass-market hybrid vehicle.",
    impact: "Efficiency: 4.5L/100km milestone",
    category: 'POWERTRAIN'
  },
  {
    year: 2012,
    title: "Model S / EV Paradigm Shift",
    description: "The arrival of high-range, high-performance BEVs with OTA updates.",
    impact: "Energy Density: 250 Wh/kg transition",
    category: 'POWERTRAIN'
  },
  {
    year: 2024,
    title: "Solid-State Battery Research",
    description: "Current R&D focus on non-liquid electrolytes for double energy density.",
    impact: "Forecasting: 500 Wh/kg | 5-min charging",
    category: 'POWERTRAIN'
  }
];

export const ADOPTION_TRENDS = [
  { year: 2020, ice: 95, hev: 3, bev: 2 },
  { year: 2022, ice: 85, hev: 8, bev: 7 },
  { year: 2024, ice: 70, hev: 15, bev: 15 },
  { year: 2026, ice: 55, hev: 20, bev: 25 },
  { year: 2028, ice: 35, hev: 25, bev: 40 },
  { year: 2030, ice: 20, hev: 20, bev: 60 },
];

export const REGIONAL_BEV_DATA = [
  { region: 'China', share: 35, growth: 22 },
  { region: 'Europe', share: 25, growth: 18 },
  { region: 'USA', share: 12, growth: 15 },
  { region: 'Rest of World', share: 4, growth: 10 },
];

export const BATTERY_COST_DATA = [
  { year: 2010, cost: 1100 },
  { year: 2013, cost: 668 },
  { year: 2016, cost: 295 },
  { year: 2019, cost: 156 },
  { year: 2022, cost: 138 },
  { year: 2024, cost: 125 },
];

export const AUTOMOTIVE_HIERARCHY: ComponentNode[] = [
  {
    id: 'powertrain_ice',
    name: '1. POWERTRAIN (ICE & HYBRID)',
    level: 'SYSTEM',
    description: 'Internal combustion engine and hybrid conversion systems.',
    children: [
      {
        id: 'engine_core',
        name: 'Engine Core Assembly',
        level: 'ASSEMBLY',
        description: 'Main block and cylinder head assemblies.',
        children: [
          {
            id: 'engine_block',
            name: 'Engine Block',
            level: 'PART',
            description: 'Main structural component of the engine.',
            specs: { material: 'Cast Iron', weight_kg: 45, manufacturing: 'Casting', failure_modes: ['Cracking', 'Cylinder wear', 'Coolant leak'] }
          },
          {
            id: 'piston_assembly',
            name: 'Piston & Connecting Rod',
            level: 'SUB-ASSEMBLY',
            description: 'Reciprocating assembly converting pressure to torque.',
            children: [
              { id: 'piston', name: 'Piston', level: 'PART', description: 'Moves within the cylinder.', specs: { material: 'Aluminum', weight_kg: 0.5, manufacturing: 'Forging', failure_modes: ['Crown melting', 'Ring land failure'] } },
              { id: 'con_rod', name: 'Connecting Rod', level: 'PART', description: 'Links piston to crankshaft.', specs: { material: 'Steel', weight_kg: 0.8, manufacturing: 'Forging', failure_modes: ['Bending', 'Bearing fatigue'] } }
            ]
          },
          { id: 'crankshaft', name: 'Crankshaft', level: 'PART', description: 'Converts linear to rotational motion.', specs: { material: 'Steel', weight_kg: 22, manufacturing: 'Forging', failure_modes: ['Journal wear', 'Torsional failure'] } }
        ]
      }
    ]
  },
  {
    id: 'powertrain_ev',
    name: '2. ELECTRIC POWERTRAIN',
    level: 'SYSTEM',
    description: 'Electrical storage and traction systems.',
    children: [
      {
        id: 'traction_motor_sys',
        name: 'Electric Traction Motor',
        level: 'ASSEMBLY',
        description: 'PMSM or Induction motor for propulsion.',
        children: [
          { id: 'stator_assembly', name: 'Stator (Hairpin)', level: 'PART', description: 'Stationary windings.', specs: { material: 'Copper', weight_kg: 18, manufacturing: 'Injection Molding', failure_modes: ['Insulation breakdown'] } },
          { id: 'rotor_assembly', name: 'Rotor (Internal Magnet)', level: 'PART', description: 'Rotating magnetic assembly.', specs: { material: 'Steel', weight_kg: 14, manufacturing: 'Machining', failure_modes: ['Sleeve failure'] } }
        ]
      },
      {
        id: 'battery_system',
        name: 'Battery Pack & Management',
        level: 'SUBSYSTEM',
        description: 'Energy storage and cell management.',
        children: [
          { id: 'battery_cells', name: 'LFP Prismatic Cells', level: 'PART', description: 'Energy storage units.', specs: { material: 'Aluminum', weight_kg: 2, manufacturing: 'Injection Molding', failure_modes: ['Capacity loss', 'Thermal runaway'] } },
          { id: 'bms_unit', name: 'Battery Management System', level: 'PART', description: 'Monitors cell state.', specs: { material: 'Plastic', weight_kg: 1.5, manufacturing: 'Injection Molding', failure_modes: ['Sensor drift', 'Comm failure'] } }
        ]
      }
    ]
  },
  {
    id: 'chassis_sys',
    name: '4. CHASSIS SYSTEM',
    level: 'SYSTEM',
    description: 'Vehicle support, steering, and braking.',
    children: [
      { id: 'suspension_sys', name: 'Suspension System', level: 'SUBSYSTEM', description: 'System connecting the vehicle to its wheels and allowing relative motion.', children: [
        { id: 'macpherson_strut', name: 'MacPherson Strut', level: 'ASSEMBLY', description: 'Standard independent front suspension system.' }
      ]},
      { id: 'braking_sys', name: 'Braking System', level: 'SUBSYSTEM', description: 'Critical safety system for decelerating the vehicle.', children: [
        { id: 'brake_caliper', name: 'Fixed 6-Piston Caliper', level: 'ASSEMBLY', description: 'High-clamp force hydraulic braking component.', specs: { material: 'Aluminum', weight_kg: 4, manufacturing: 'Casting', failure_modes: ['Seal leak', 'Piston sticking'] } }
      ]}
    ]
  },
  {
    id: 'body_sys',
    name: '5. BODY & STRUCTURE',
    level: 'SYSTEM',
    description: 'Vehicle structural envelope and aerodynamics.',
    children: [
      { id: 'monocoque', name: 'Monocoque BIW', level: 'ASSEMBLY', description: 'Body-in-White primary structure.', specs: { material: 'Steel', weight_kg: 380, manufacturing: 'Stamping', failure_modes: ['Fatigue cracking', 'Corrosion'] } }
    ]
  },
  {
    id: 'electronics_sys',
    name: '6. ELECTRICAL & ELECTRONICS',
    level: 'SYSTEM',
    description: 'ECU architecture and sensor networks.',
    children: [
      { id: 'adas_sys', name: 'ADAS Sensor Suite', level: 'SUBSYSTEM', description: 'Sensors and modules for advanced driver assistance.', children: [
        { id: 'lidar_sensor', name: 'Solid-State LiDAR', level: 'PART', description: 'Optical remote sensing technology for spatial mapping.' },
        { id: 'radar_unit', name: '77GHz Long Range Radar', level: 'PART', description: 'Radio-wave based system for detecting objects at distance.' }
      ]}
    ]
  }
];
