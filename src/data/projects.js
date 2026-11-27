export const PROJECT_CATEGORIES = [
  'All',
  'Residential Architecture',
  'Commercial Architecture',
  'Interior Design',
  'Exterior Design',
];

export const PROJECTS = [
  {
    id: 'villa-noir',
    title: 'Villa Noir',
    category: 'Residential Architecture',
    location: 'Amalfi Coast, Italy',
    year: '2025',
    area: '1,420 m²',
    client: 'Private Commission',
    status: 'Completed',
    featured: true,
    coverImage: '/images/project-residential-1.jpg',
    gallery: [
      '/images/project-residential-1.jpg',
      '/images/hero-villa.jpg',
      '/images/project-interior-1.jpg',
      '/images/project-exterior-1.jpg',
    ],
    excerpt:
      'A monolithic cliffside sanctuary crafted from blackened charred cedar, honed volcanic basalt, and cantilevered glass pavilions hovering above the Tyrrhenian Sea.',
    description:
      'Anchored directly into the dramatic limestone coastline of Amalfi, Villa Noir reimagines Mediterranean residential architecture through a lens of quiet obsidian minimalism. Sweeping cantilevered concrete planes frame uninterrupted horizon views while shielding the living quarters from the summer sun. At twilight, recessed champagne-gold architectural lighting transforms the monolithic stone volumes into a luminous lantern suspended between cliff and sea.',
    challenge:
      'Engineering a 14-meter cantilevered terrace over steep coastal bedrock while preserving natural drainage and achieving passive thermal regulation throughout the year.',
    solution:
      'We integrated post-tensioned basalt-clad structural beams with deep geothermal cooling, frameless triple-glazed solar apertures, and an infinity reflection basin that visually merges the terrace with the sea.',
    materials: ['Honed Volcanic Basalt', 'Shou Sugi Ban Cedar', 'Brushed Bronze', 'Low-Iron Structural Glass'],
    awards: ['World Architecture Festival — Best Private Residence Shortlist', 'Architizer A+ Awards Finalist'],
  },
  {
    id: 'aurelia-pavilion',
    title: 'Aurelia Cultural Pavilion',
    category: 'Commercial Architecture',
    location: 'Zurich, Switzerland',
    year: '2025',
    area: '6,850 m²',
    client: 'Aurelia Kunststiftung',
    status: 'Completed',
    featured: true,
    coverImage: '/images/project-commercial-1.jpg',
    gallery: [
      '/images/project-commercial-1.jpg',
      '/images/project-interior-2.jpg',
      '/images/about-studio.jpg',
      '/images/project-exterior-1.jpg',
    ],
    excerpt:
      'An iconic commercial headquarters and contemporary art foundation defined by fluted anodized bronze louvers, black structural steel, and a double-height luminous atrium.',
    description:
      'Designed as both a private banking headquarters and a public cultural pavilion in central Zurich, Aurelia balances civic permanence with sculptural lightness. Its rhythmic vertical bronze facade modulates daylight across exhibition galleries and executive suites, while a dark granite reflecting plaza doubles the building’s illuminated silhouette after dusk.',
    challenge:
      'Harmonizing high-security executive workspaces with an inviting, daylight-flooded public gallery on a dense historic urban parcel.',
    solution:
      'A stratified spatial section places the public gallery and reflecting court at ground level beneath a floating acoustic timber soffit, while executive floors ascend behind calibrated bronze brise-soleil screens.',
    materials: ['Anodized Champagne Bronze', 'Blackened Structural Steel', 'Swiss Gneiss Granite', 'Acoustic Smoked Oak'],
    awards: ['European Commercial Architecture Prize 2025', 'Swiss Design Award — Architecture'],
  },
  {
    id: 'penthouse-lumiere',
    title: 'Penthouse Lumière',
    category: 'Interior Design',
    location: 'Manhattan, New York',
    year: '2024',
    area: '780 m²',
    client: 'Private Collector',
    status: 'Completed',
    featured: true,
    coverImage: '/images/project-interior-1.jpg',
    gallery: [
      '/images/project-interior-1.jpg',
      '/images/project-interior-2.jpg',
      '/images/about-studio.jpg',
      '/images/hero-villa.jpg',
    ],
    excerpt:
      'A soaring sky residence uniting book-matched Nero Marquina marble, smoked oak millwork, and bespoke brushed brass illumination above the Manhattan skyline.',
    description:
      'Occupying the crown of a landmark Midtown tower, Penthouse Lumière was conceived as a serene nocturnal retreat high above the city’s pulse. Every threshold is meticulously proportioned—from the monolithic black marble hearth to custom architectural cove lighting that washes textured plaster walls in a warm, gallery-grade glow.',
    challenge:
      'Transforming a raw glass-curtain-wall penthouse into an intimate, acoustically tranquil residence capable of housing a museum-caliber sculpture collection.',
    solution:
      'We introduced freestanding architectural volumes in smoked oak and honed Nero Marquina marble to organize flow, conceal mechanical systems, and establish curated sightlines toward Central Park.',
    materials: ['Nero Marquina Marble', 'Smoked European Oak', 'Brushed Champagne Brass', 'Hand-Troweled Lime Plaster'],
    awards: ['Interior Design Best of Year — Luxury Residence', 'AD100 Featured Residence'],
  },
  {
    id: 'pavilion-solstice',
    title: 'Pavilion Solstice',
    category: 'Exterior Design',
    location: 'Kyoto, Japan',
    year: '2025',
    area: '960 m²',
    client: 'Solstice Hospitality Group',
    status: 'Completed',
    featured: true,
    coverImage: '/images/project-exterior-1.jpg',
    gallery: [
      '/images/project-exterior-1.jpg',
      '/images/project-residential-2.jpg',
      '/images/hero-villa.jpg',
      '/images/project-residential-1.jpg',
    ],
    excerpt:
      'A contemplative architectural courtyard combining cantilevered dark steel pergolas, a black basalt reflecting basin, and sculpted ancient olive and maple groves.',
    description:
      'Pavilion Solstice explores the threshold between architecture and landscape. Designed for an intimate boutique sanctuary on the outskirts of Kyoto, the exterior masterplan choreographs water, stone, shadow, and warm linear illumination into a meditative sequence of outdoor rooms that shift character from dawn to twilight.',
    challenge:
      'Creating a year-round outdoor entertaining and contemplation sanctuary responsive to Kyoto’s dramatic seasonal shifts.',
    solution:
      'Precision-louvered blackened steel canopies, heated travertine walkways, and a mirror-calm basalt basin frame seasonal foliage while concealing discreet radiant warmth and acoustic privacy.',
    materials: ['Blackened Architectural Steel', 'Honed Roman Travertine', 'Basalt Water Basin', 'Japanese Cedar'],
    awards: ['International Landscape & Exterior Excellence Award'],
  },
  {
    id: 'casa-monolith',
    title: 'Casa Monolith',
    category: 'Residential Architecture',
    location: 'Scottsdale, Arizona',
    year: '2024',
    area: '1,180 m²',
    client: 'Private Commission',
    status: 'Completed',
    featured: false,
    coverImage: '/images/project-residential-2.jpg',
    gallery: [
      '/images/project-residential-2.jpg',
      '/images/project-exterior-1.jpg',
      '/images/project-interior-1.jpg',
      '/images/hero-villa.jpg',
    ],
    excerpt:
      'A desert-modern residence sculpted from massive honed travertine planes and deep blackened-steel overhangs that carve dramatic geometric shadows across a sunken courtyard.',
    description:
      'Emerging naturally from the Sonoran Desert floor, Casa Monolith celebrates thermal mass, shadow, and stillness. Thick travertine walls absorb daytime heat while expansive pocketed glass doors dissolve the boundary between the central living gallery and a shaded sunken water court.',
    challenge:
      'Achieving effortless indoor-outdoor living in an extreme arid climate with intense solar gain.',
    solution:
      'Deep 4.5-meter structural overhangs, evaporative courtyard water features, and thermally broken bronze glazing reduce cooling loads by 48% while delivering museum-quality natural light.',
    materials: ['Honed Sand Travertine', 'Patina Blackened Steel', 'Rammed Earth', 'Architectural Bronze'],
    awards: ['AIA Western Mountain Honor Award'],
  },
  {
    id: 'atelier-kronos',
    title: 'Atelier Kronos Gallery',
    category: 'Interior Design',
    location: 'Geneva, Switzerland',
    year: '2025',
    area: '1,050 m²',
    client: 'Maison Kronos Haute Horlogerie',
    status: 'Completed',
    featured: false,
    coverImage: '/images/project-interior-2.jpg',
    gallery: [
      '/images/project-interior-2.jpg',
      '/images/project-commercial-1.jpg',
      '/images/about-studio.jpg',
      '/images/project-interior-1.jpg',
    ],
    excerpt:
      'A double-height flagship salon and private collector atrium anchored by a sweeping sculptural blackened-steel and travertine staircase.',
    description:
      'Commissioned by an independent Swiss watchmaker, Atelier Kronos translates horological precision into spatial architecture. A continuous ribbon-like helical staircase links the exhibition salon to private collector lounges, illuminated by bespoke linear bronze light fixtures calibrated to museum conservation standards.',
    challenge:
      'Inserting a dramatic vertical circulation centerpiece inside a protected 19th-century stone envelope without compromising structural heritage.',
    solution:
      'A self-supporting rolled blackened-steel stair spine was fabricated off-site in three precision segments and suspended within a quiet envelope of monolithic travertine and acoustic plaster.',
    materials: ['Rolled Blackened Steel', 'Veined Silver Travertine', 'Satin Brass', 'Ultra-Clear Museum Glass'],
    awards: ['Prix Versailles — World Selection Interior'],
  },
  {
    id: 'obsidian-horizon-estate',
    title: 'Obsidian Horizon Estate',
    category: 'Exterior Design',
    location: 'Lake Como, Italy',
    year: '2026',
    area: '2,100 m²',
    client: 'Private Family Office',
    status: 'Completed',
    featured: false,
    coverImage: '/images/hero-villa.jpg',
    gallery: [
      '/images/hero-villa.jpg',
      '/images/project-residential-1.jpg',
      '/images/project-exterior-1.jpg',
      '/images/project-interior-1.jpg',
    ],
    excerpt:
      'A lakeside architectural estate and terraced water-garden masterplan featuring cantilevered dark basalt eaves and a seamless 32-meter infinity mirror pool.',
    description:
      'Poised on the quiet western shore of Lake Como, Obsidian Horizon Estate orchestrates architecture, water, and alpine reflection into a single serene composition. Terraced retaining walls in local dark stone step down to a private boathouse and lakeside pavilion.',
    challenge:
      'Integrating a contemporary minimalist estate harmoniously into a historically sensitive alpine lakefront.',
    solution:
      'Low-slung horizontal proportions, indigenous dark stone masonry, and planted green roofs allow the architecture to recede into the hillside while opening dramatically toward the water.',
    materials: ['Lombardy Dark Basalt', 'Warm Travertine', 'Frameless Glass', 'Weathered Bronze'],
    awards: ['ArchDaily Building of the Year Nominee'],
  },
  {
    id: 'veridian-tower-lounge',
    title: 'The Monolith Executive Club',
    category: 'Commercial Architecture',
    location: 'London, United Kingdom',
    year: '2024',
    area: '3,400 m²',
    client: 'Veridian Holdings',
    status: 'Completed',
    featured: false,
    coverImage: '/images/about-studio.jpg',
    gallery: [
      '/images/about-studio.jpg',
      '/images/project-commercial-1.jpg',
      '/images/project-interior-2.jpg',
      '/images/project-interior-1.jpg',
    ],
    excerpt:
      'A private members’ architectural club and design atelier in Mayfair combining gallery-like dark plaster rooms, smoked oak joinery, and sculpted stone lounges.',
    description:
      'Set behind a restored Georgian facade in Mayfair, The Monolith Executive Club reveals an unexpectedly bold contemporary interior architecture. A sequence of intimate salons, a private library, and a rooftop glass conservatory offer members a sanctuary of quiet focus and refined hospitality.',
    challenge:
      'Unifying three adjacent heritage townhouses into a seamless contemporary club with hotel-grade acoustic isolation.',
    solution:
      'Strategic structural openings lined in patinated bronze connect the historic floorplates while floating stone-and-oak acoustic floors preserve silence across all four levels.',
    materials: ['Dark Venetian Plaster', 'Smoked English Oak', 'Nero Assoluto Granite', 'Patinated Brass'],
    awards: ['RIBA London Regional Award Shortlist'],
  },
];

export function getProjectById(id) {
  return PROJECTS.find((project) => project.id === id) || null;
}

