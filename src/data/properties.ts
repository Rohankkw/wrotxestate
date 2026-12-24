export type PropertyCategory =
  | 'Heritage haveli'
  | 'Active development'
  | 'Heritage estate'
  | 'Commercial chambers'
  | 'Private residence';

export type PropertyStatus =
  | 'Available'
  | 'Pre-release'
  | 'Under offer'
  | 'Private allocation';

export interface TimelineEntry {
  year: string;
  event: string;
}

export interface EnclaveInfo {
  name: string;
  character: string;
  count: number;
}

export interface PropertyRecord {
  id: string;
  deedCode: string;
  title: string;
  enclave: string;
  addressLine: string;
  category: PropertyCategory;
  status: PropertyStatus;
  yearBuilt: string;
  architect: string;
  builtUpSqFt: number;
  plotSize: string;
  bedrooms: number | null;
  priceCr: string;
  priceValueCr: number;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  summary: string;
  provenanceNote: string;
  materials: string[];
  coordinates: string;
  tenure: string;
  featured?: boolean;
  timeline: TimelineEntry[];
}

// Illustrative demonstration portfolio across Jaipur, Rajasthan. Not live brokerage inventory.
export const PROPERTIES: PropertyRecord[] = [
  {
    id: 'haveli-suryagarh',
    deedCode: 'JP-1921-01',
    title: 'Haveli Suryagarh Courtyard',
    enclave: 'Civil Lines',
    addressLine: 'Jacob Road, Civil Lines, Jaipur',
    category: 'Heritage haveli',
    status: 'Available',
    yearBuilt: '1921',
    architect: 'Pandit Raghuveer Sharma',
    builtUpSqFt: 11400,
    plotSize: '1,850 sq yd',
    bedrooms: 6,
    priceCr: '₹28.5 Cr',
    priceValueCr: 28.5,
    image: '/images/hero-haveli.jpg',
    imageAlt: 'Haveli Suryagarh scalloped sandstone courtyard arches and indigo-painted teak double doors in late afternoon Jaipur light',
    secondaryImage: '/images/salon-indigo.jpg',
    secondaryImageAlt: 'Restored Jaipur drawing room with cobalt-indigo lime-plaster walls, arched verandas, and antique teak daybed',
    summary:
      'A serene 1921 Civil Lines courtyard haveli distinguished by scalloped cusped arches, deep indigo-painted Burma teak portals, and a shaded neem water court opening directly off the main diwan hall.',
    provenanceNote:
      'Built for a Jaipur judicial household and retained within one family line for three generations. Hand-ground araish lime plaster, carved Bansi Paharpur sandstone piers, and khus-cooled veranda screens were restored in 2024.',
    materials: ['Bansi Paharpur sandstone', 'Araish lime plaster', 'Indigo Burma teak', 'Makrana marble inlay'],
    coordinates: '26.9062° N, 75.7830° E',
    tenure: 'JDA freehold patta',
    featured: true,
    timeline: [
      { year: '1921', event: 'Main zenana courtyard, arched colonnade, and east jharokha raised.' },
      { year: '1954', event: 'Library salon paneled in cobalt mineral wash with brass lantern hooks.' },
      { year: '2022', event: 'Structural lime-mortar pointing and rain-harvesting tanka rehabilitated.' },
      { year: '2025', event: 'Released for discreet single-owner acquisition by appointment.' },
    ],
  },
  {
    id: 'amer-bagh-manor',
    deedCode: 'JP-1908-02',
    title: 'Amer Bagh Manor',
    enclave: 'Amber Road',
    addressLine: 'Near Jal Mahal Approach, Amber Road, Jaipur',
    category: 'Heritage estate',
    status: 'Available',
    yearBuilt: '1908',
    architect: 'Mirza Ismail Workshop',
    builtUpSqFt: 15200,
    plotSize: '3.2 acres',
    bedrooms: 8,
    priceCr: '₹44.0 Cr',
    priceValueCr: 44.0,
    image: '/images/amer-bagh.jpg',
    imageAlt: 'Heritage Jaipur palace estate overlooking the Aravalli hills with a pillared baradari pavilion beside a blue-tiled courtyard pool',
    summary:
      'An Aravalli-facing ancestral estate laid out along traditional Mughal charbagh sightlines, uniting a pillared baradari pavilion, stepped reflection kund, and walled mango orchard.',
    provenanceNote:
      'Originally laid out as a winter garden retreat outside the walled city. All sandstone chhatri domes, hydraulic rainwater runnels, and flanking guest suites remain intact inside a continuous masonry compound.',
    materials: ['Dholpur stone masonry', 'Blue ceramic kund tile', 'Hand-carved lime stucco', 'Aged sheesham joinery'],
    coordinates: '26.9539° N, 75.8461° E',
    tenure: 'Freehold agricultural-heritage estate',
    timeline: [
      { year: '1908', event: 'Main baradari pavilion and stepped garden kund completed.' },
      { year: '1963', event: 'West wing converted into four vaulted garden suites.' },
      { year: '2020', event: 'Orchard irrigation lines restored using gravity tanka storage.' },
      { year: '2026', event: 'Offered by private dossier to qualified families or trustees.' },
    ],
  },
  {
    id: 'rambagh-pavilion',
    deedCode: 'JP-2026-03',
    title: 'Rambagh Pavilion Residences',
    enclave: 'Rambagh',
    addressLine: 'Bhawani Singh Road, Rambagh, Jaipur',
    category: 'Active development',
    status: 'Pre-release',
    yearBuilt: 'Est. 2027',
    architect: 'Studio Sanghi & Partners',
    builtUpSqFt: 6800,
    plotSize: 'Full-floor residence',
    bedrooms: 4,
    priceCr: '₹16.4 Cr',
    priceValueCr: 16.4,
    image: '/images/rambagh-pavilion.jpg',
    imageAlt: 'Low-rise Jaipur sandstone residence with carved geometric jali screens, deep shaded verandas, and bronze-framed arches at twilight',
    summary:
      'Five full-floor residences set behind carved geometric sandstone jali screens opposite Rambagh’s mature canopy, pairing passive Rajasthani cooling with quiet contemporary proportions.',
    provenanceNote:
      'A low-density Wrotx commission crafted strictly with regional quarry stone, deep 10-foot cantilevered monsoon verandas, and acoustic double-leaf bronze doors.',
    materials: ['Carved buff sandstone jali', 'Cast bronze casements', 'Kota honed stone slabs', 'Teak slatted soffits'],
    coordinates: '26.8981° N, 75.8082° E',
    tenure: 'Strata freehold (RERA ref. demo)',
    timeline: [
      { year: '2024', event: 'Site soil testing, mature tree mapping, and stone quarry selection.' },
      { year: '2025', event: 'Plinth poured and sample carved jali screen approved.' },
      { year: '2027', event: 'Projected possession for five full-floor residences.' },
    ],
  },
  {
    id: 'johari-chambers',
    deedCode: 'JP-1934-04',
    title: 'Johari Heritage Chambers',
    enclave: 'C-Scheme',
    addressLine: 'Prithviraj Road, C-Scheme, Jaipur',
    category: 'Commercial chambers',
    status: 'Under offer',
    yearBuilt: '1934',
    architect: 'R. S. Rathore Associates',
    builtUpSqFt: 9600,
    plotSize: '1,140 sq yd',
    bedrooms: null,
    priceCr: '₹22.0 Cr',
    priceValueCr: 22.0,
    image: '/images/cscheme-chambers.jpg',
    imageAlt: 'Restored 1934 Art-Deco-Rajputana stone townhouse courtyard with indigo louvered doors and sunlit colonnaded portico in C-Scheme Jaipur',
    summary:
      'A stately 1934 Art-Deco-Rajputana corner residence adapted into discreet family-office chambers, vaulted gem-archive viewing rooms, and a colonnaded garden court.',
    provenanceNote:
      'Celebrated for its restrained marriage of stepped Art-Deco cornices with traditional Rajasthani chajja eaves and deep indigo louvered French shutters.',
    materials: ['Karauli pink-buff stone', 'Indigo louvered teak', 'Terrazzo border mosaic', 'Unlacquered brass sconces'],
    coordinates: '26.9044° N, 75.7995° E',
    tenure: 'Freehold commercial-heritage plot',
    timeline: [
      { year: '1934', event: 'Corner mansion and east portico constructed on Prithviraj Road.' },
      { year: '1991', event: 'Upper salon adapted for private advisory practice.' },
      { year: '2023', event: 'Concealed climate plant and fibre conduit integrated.' },
      { year: '2026', event: 'Currently under offer pending final conveyance.' },
    ],
  },
  {
    id: 'bani-park-villa',
    deedCode: 'JP-1942-05',
    title: 'Bani Park Veranda Villa',
    enclave: 'Bani Park',
    addressLine: 'Kabir Marg, Bani Park, Jaipur',
    category: 'Private residence',
    status: 'Available',
    yearBuilt: '1942',
    architect: 'Sawai Man Singh Estate Office',
    builtUpSqFt: 7250,
    plotSize: '920 sq yd',
    bedrooms: 5,
    priceCr: '₹13.8 Cr',
    priceValueCr: 13.8,
    image: '/images/bani-park-villa.jpg',
    imageAlt: '1942 whitewashed lime-plaster heritage bungalow in Bani Park Jaipur with deep pillared veranda and slate-blue teak shutters',
    summary:
      'A tranquil Bani Park garden bungalow wrapped on three sides by deep lime-plaster colonnades, tall slate-blue louvered shutters, and mature frangipani trees.',
    provenanceNote:
      'Originally built during the quiet northward expansion of Jaipur’s garden suburbs. Features original poured terrazzo geometric floors and thick 18-inch load-bearing lime walls.',
    materials: ['Lime-washed stone walling', 'Slate-blue teak shutters', 'Hand-poured terrazzo', 'Wrought-iron grilles'],
    coordinates: '26.9255° N, 75.7885° E',
    tenure: 'JDA freehold bungalow',
    timeline: [
      { year: '1942', event: 'Bungalow, side servants’ quarters, and front veranda completed.' },
      { year: '1988', event: 'East terrace pergola extended over the frangipani court.' },
      { year: '2025', event: 'Complete lime-wash refreshment and plumbing renewal.' },
    ],
  },
];

export const CATEGORIES: Array<'All' | PropertyCategory> = [
  'All',
  'Heritage haveli',
  'Heritage estate',
  'Active development',
  'Commercial chambers',
  'Private residence',
];

export const ENCLAVES: EnclaveInfo[] = [
  { name: 'Civil Lines', character: 'Bungalow boulevards & old judicial havelis', count: 1 },
  { name: 'Amber Road', character: 'Aravalli foothills & walled garden manors', count: 1 },
  { name: 'Rambagh', character: 'Palace-edge stone developments & canopies', count: 1 },
  { name: 'C-Scheme', character: 'Art-Deco-Rajputana townhouses & chambers', count: 1 },
  { name: 'Bani Park', character: 'Deep-veranda lime bungalows & quiet lanes', count: 1 },
];
