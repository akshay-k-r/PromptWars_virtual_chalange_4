import { Stadium, StadiumZone, TransportOption } from '../types';

export const MOCK_STADIUMS: Stadium[] = [
  {
    id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'MetLife Stadium',
    city: 'East Rutherford, NJ',
    capacity: 82500,
    latitude: 40.8135,
    longitude: -74.0743
  },
  {
    id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'AT&T Stadium',
    city: 'Arlington, TX',
    capacity: 80000,
    latitude: 32.7473,
    longitude: -97.0945
  }
];

export const MOCK_ZONES: StadiumZone[] = [
  // MetLife Stadium Zones
  {
    id: 'met-gate-a',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'MetLife Gate (Gate A)',
    type: 'gate',
    latitude: 40.8145,
    longitude: -74.0750,
    crowd_density: 0.65,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-gate-b',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Verizon Gate (Gate B)',
    type: 'gate',
    latitude: 40.8140,
    longitude: -74.0730,
    crowd_density: 0.85,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-gate-c',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'HAPAG-Lloyd Gate (Gate C)',
    type: 'gate',
    latitude: 40.8125,
    longitude: -74.0732,
    crowd_density: 0.40,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-gate-d',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Welcoming Gate (Gate D)',
    type: 'gate',
    latitude: 40.8128,
    longitude: -74.0755,
    crowd_density: 0.25,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-sec-101',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Section 101 (Lower Pitch)',
    type: 'section',
    latitude: 40.8139,
    longitude: -74.0745,
    crowd_density: 0.70,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-sec-112',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Section 112 (Midfield Fan Zone)',
    type: 'section',
    latitude: 40.8135,
    longitude: -74.0738,
    crowd_density: 0.90,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-sec-201',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Section 201 (Mid Level North)',
    type: 'section',
    latitude: 40.8141,
    longitude: -74.0742,
    crowd_density: 0.50,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-sec-224',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Section 224 (Mid Level South)',
    type: 'section',
    latitude: 40.8129,
    longitude: -74.0744,
    crowd_density: 0.45,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-sec-301',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Section 301 (Upper Level East)',
    type: 'section',
    latitude: 40.8133,
    longitude: -74.0752,
    crowd_density: 0.30,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-sec-330',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Section 330 (Upper Level West)',
    type: 'section',
    latitude: 40.8137,
    longitude: -74.0734,
    crowd_density: 0.60,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-fac-restroom',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'North Concourse Restrooms',
    type: 'facility',
    latitude: 40.8143,
    longitude: -74.0746,
    crowd_density: 0.80,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-fac-food',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'South Concourse Food Court',
    type: 'facility',
    latitude: 40.8127,
    longitude: -74.0740,
    crowd_density: 0.75,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-fac-medical',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'First Aid Center - Gate A',
    type: 'facility',
    latitude: 40.8144,
    longitude: -74.0749,
    crowd_density: 0.15,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-fac-shop',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Official FIFA Fan Shop',
    type: 'facility',
    latitude: 40.8135,
    longitude: -74.0749,
    crowd_density: 0.95,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'met-fac-ada',
    stadium_id: 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a',
    name: 'Wheelchair Rental Hub',
    type: 'facility',
    latitude: 40.8130,
    longitude: -74.0754,
    crowd_density: 0.20,
    status: 'open',
    updated_at: new Date().toISOString()
  },

  // AT&T Stadium Zones
  {
    id: 'att-gate-a',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Entry Gate A (North)',
    type: 'gate',
    latitude: 32.7483,
    longitude: -97.0949,
    crowd_density: 0.75,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-gate-k',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Entry Gate K (East)',
    type: 'gate',
    latitude: 32.7475,
    longitude: -97.0931,
    crowd_density: 0.50,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-gate-h',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Entry Gate H (South)',
    type: 'gate',
    latitude: 32.7461,
    longitude: -97.0941,
    crowd_density: 0.88,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-gate-d',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Entry Gate D (West)',
    type: 'gate',
    latitude: 32.7471,
    longitude: -97.0959,
    crowd_density: 0.35,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-sec-105',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Section 105 (Lower East Side)',
    type: 'section',
    latitude: 32.7474,
    longitude: -97.0936,
    crowd_density: 0.85,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-sec-125',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Section 125 (Lower West Side)',
    type: 'section',
    latitude: 32.7472,
    longitude: -97.0954,
    crowd_density: 0.60,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-sec-210',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Section 210 (Mid Level Club)',
    type: 'section',
    latitude: 32.7478,
    longitude: -97.0942,
    crowd_density: 0.40,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-sec-235',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Section 235 (Mid Level Corner)',
    type: 'section',
    latitude: 32.7468,
    longitude: -97.0948,
    crowd_density: 0.45,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-sec-411',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Section 411 (Upper Deck North)',
    type: 'section',
    latitude: 32.7481,
    longitude: -97.0945,
    crowd_density: 0.92,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-sec-440',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Section 440 (Upper Deck South)',
    type: 'section',
    latitude: 32.7465,
    longitude: -97.0945,
    crowd_density: 0.55,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-fac-medical',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'East Concourse Medical Plaza',
    type: 'facility',
    latitude: 32.7475,
    longitude: -97.0935,
    crowd_density: 0.10,
    status: 'open',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-fac-food',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Miller Lite Plaza (Concessions)',
    type: 'facility',
    latitude: 32.7482,
    longitude: -97.0952,
    crowd_density: 0.80,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-fac-shop',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'Main Fan Pro Shop',
    type: 'facility',
    latitude: 32.7470,
    longitude: -97.0940,
    crowd_density: 0.90,
    status: 'busy',
    updated_at: new Date().toISOString()
  },
  {
    id: 'att-fac-ada',
    stadium_id: 'b426fa17-4ef8-4903-b09e-711bc23927d1',
    name: 'ADA Accessibility Center',
    type: 'facility',
    latitude: 32.7473,
    longitude: -97.0956,
    crowd_density: 0.20,
    status: 'open',
    updated_at: new Date().toISOString()
  }
];

// Helper to simulate routing logic with reasons
export function getSimulatedRoute(
  startZone: StadiumZone,
  endZone: StadiumZone,
  wheelchair: boolean
) {
  const isMetLife = startZone.stadium_id === 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a';
  
  // Calculate geodesic distance roughly for display
  const latDiff = endZone.latitude - startZone.latitude;
  const lngDiff = endZone.longitude - startZone.longitude;
  const distDegrees = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);
  
  // Simulated walking speed (slower for crowds or wheelchair)
  const baseSpeedMinPerDeg = 4000; 
  const crowdMultiplier = 1.0 + (startZone.crowd_density + endZone.crowd_density) / 2;
  const wheelchairMultiplier = wheelchair ? 1.4 : 1.0;
  
  const estimatedTime = Math.max(
    3,
    Math.round(distDegrees * baseSpeedMinPerDeg * crowdMultiplier * wheelchairMultiplier)
  );

  const points: [number, number][] = [
    [startZone.latitude, startZone.longitude],
    // midpoint curve for beautiful polyline rendering
    [
      (startZone.latitude + endZone.latitude) / 2 + (isMetLife ? 0.0003 : -0.0003),
      (startZone.longitude + endZone.longitude) / 2 + (isMetLife ? -0.0002 : 0.0002)
    ],
    [endZone.latitude, endZone.longitude]
  ];

  let pathDescription = `Route from **${startZone.name}** to **${endZone.name}** via the Main Outer Concourse.`;
  const routeWarnings: string[] = [];

  if (wheelchair) {
    pathDescription += ` All steps bypassed using accessible elevator links near the ADA ramps.`;
  }

  if (startZone.crowd_density > 0.8) {
    routeWarnings.push(`High crowd density detected near ${startZone.name}. Move slowly.`);
  }
  if (endZone.crowd_density > 0.8) {
    routeWarnings.push(`Congestion reported around ${endZone.name}. Alternative routes might save time.`);
  }

  return {
    points,
    estimatedTime,
    pathDescription,
    warnings: routeWarnings,
    wheelchairPreferred: wheelchair
  };
}

// Helper to get transport carbon footprints for MetLife or AT&T
export function getTransportOptions(stadiumId: string): TransportOption[] {
  const isMetLife = stadiumId === 'a59e9cb4-5cb8-4f81-9b63-d34e9dfc010a';

  if (isMetLife) {
    return [
      {
        mode: 'train',
        name: 'NJ Transit (Meadowlands Station)',
        carbonEstimateKg: 1.2,
        timeMinutes: 25,
        efficiencyRating: 'high',
        tips: [
          'NJ Transit operates direct shuttle trains from Secaucus Junction to MetLife Stadium on matchdays.',
          'Saves approximately 80% carbon emissions compared to driving.'
        ]
      },
      {
        mode: 'bus',
        name: 'Coach USA Bus 351 (Port Authority Express)',
        carbonEstimateKg: 1.8,
        timeMinutes: 35,
        efficiencyRating: 'high',
        tips: [
          'Direct bus service straight from Midtown Manhattan.',
          'Dedicated bus lanes bypass heavy matchday vehicle traffic.'
        ]
      },
      {
        mode: 'rideshare',
        name: 'Uber / Lyft Shared Ride',
        carbonEstimateKg: 5.4,
        timeMinutes: 45,
        efficiencyRating: 'medium',
        tips: [
          'Drop-off zone is in Lot E, followed by a 10-minute walk to the gates.',
          'Consider sharing a ride to halve your environmental footprint.'
        ]
      },
      {
        mode: 'walk',
        name: 'Walk from nearby Lot G',
        carbonEstimateKg: 0.0,
        timeMinutes: 12,
        efficiencyRating: 'high',
        tips: [
          'Zero emission walking paths.',
          'Fully paved, wheelchair accessible pedestrian zones.'
        ]
      }
    ];
  } else {
    // AT&T Stadium (Arlington, TX)
    return [
      {
        mode: 'bus',
        name: 'Matchday Park & Ride Shuttle',
        carbonEstimateKg: 2.1,
        timeMinutes: 20,
        efficiencyRating: 'high',
        tips: [
          'Park at remote lots and take the hybrid shuttle directly to the stadium.',
          'Avoids gridlock in the immediate stadium perimeter.'
        ]
      },
      {
        mode: 'rideshare',
        name: 'Standard Rideshare Service',
        carbonEstimateKg: 8.5,
        timeMinutes: 40,
        efficiencyRating: 'low',
        tips: [
          'Drop-off is located in Lot 15. Expect long exit wait times.',
          'High emissions due to idling traffic around Randol Mill Road.'
        ]
      },
      {
        mode: 'bicycle',
        name: 'Arlington Bike Trail Route',
        carbonEstimateKg: 0.0,
        timeMinutes: 15,
        efficiencyRating: 'high',
        tips: [
          'Bicycle parking racks are available near Gate A and Gate H.',
          'Ideal way to navigate local Arlington parks without emission footprint.'
        ]
      }
    ];
  }
}
