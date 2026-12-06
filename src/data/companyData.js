import spiLogo from '../assets/company/spi-logo-clean.png';
import spiLogoFooter from '../assets/company/spi-logo-footer.png';
import factoryAerial from '../assets/company/factory-aerial.png';
import mrPlyImg from '../assets/company/mr-ply-libra.png';
import commercialPlyImg from '../assets/company/commercial-ply-virgo.png';
import blockBoardImg from '../assets/company/block-board.png';
import membraneDoorImg from '../assets/company/membrane-door-libra.png';
import ceoImg from '../assets/company/ceo-anjani.png';
import founderImg from '../assets/company/founder-ram-babu.png';

export const COMPANY = {
  name: 'Shakambhari Plywood Industries Pvt. Ltd.',
  shortName: 'SPI',
  nepaliQuote: 'सबको लागि, सधैंको लागि',
  englishQuote: 'For Everyone, Forever',
  tagline: 'Good Finishing, Long Life',
  establishedBS: '2075 BS',
  address: 'Bateshwar – 5, Dhanusha, Nepal',
  googleMapsUrl: 'https://maps.app.goo.gl/13zHyabyfZvPZXND6',
  phone: '+977 9827808454',
  phoneRaw: '9827808454',
  whatsappUrl: 'https://wa.me/9779827808454',
  email: 'info@shakambhariply.com.np',
  domain: 'shakambhariply.com.np',
  certification: 'BIS Certified',
  reachSummary: '50+ Districts in Nepal & India',
  socials: {
    facebook: 'https://www.facebook.com/share/1Hr8DUx8X5/?mibextid=wwXIfr',
    instagram: 'https://www.instagram.com/aatree77ply?lqvp=MW8wMGFhNXpicWdjcw==',
    tiktok: 'https://www.tiktok.com/@shakambariplywood?_r=1&_t=ZS-9C01LZk1Ph1',
  },
  images: {
    logo: spiLogo,
    logoFooter: spiLogoFooter,
    factoryAerial,
    mrPlyImg,
    commercialPlyImg,
    blockBoardImg,
    membraneDoorImg,
    ceoImg,
    founderImg,
  },
  profile: {
    about: [
      'Shakambhari Plywood Industries Pvt. Ltd. is a forward-looking plywood manufacturing company in Nepal, dedicated to delivering quality, durability and refined craftsmanship. With a commitment to excellence and customer satisfaction, we provide wood-based solutions designed for modern construction, furniture and interior applications. Our flagship brand, Libra Premium Plywood, reflects our dedication to dependable quality and elegant finishing.',
      'We believe in building lasting relationships through trust, innovation and consistent performance. By continuously improving our manufacturing practices and understanding evolving market needs, we strive to create products that add value to every home, project and business we serve.',
    ],
    vision:
      "To establish Shakambhari Plywood Industries as a leading and trusted name in Nepal's plywood industry, recognized for superior quality, innovation, responsible manufacturing and customer confidence.",
    mission:
      'To manufacture dependable plywood products through quality-focused processes, continuous innovation and customer-oriented service while creating sustainable business relationships and long-term value for our stakeholders.',
    ourProducts:
      'Our product portfolio focuses on plywood and wood-based solutions for construction, furniture manufacturing and interior design. We aim to combine strength, attractive appearance and practical functionality to meet the diverse requirements of residential and commercial applications.',
    qualityAssurance:
      'Quality is fundamental to our operations. We emphasize careful material selection, manufacturing consistency and finishing standards to deliver products that meet customer expectations. Our continuous improvement approach reflects our commitment to reliability, product performance and customer trust.',
    whyChooseUs:
      'We stand for quality, dependable service, competitive value and lasting partnerships. Our customer-first approach, commitment to manufacturing excellence and focus on continuous improvement make us a reliable partner for dealers, builders, architects, contractors and furniture manufacturers.',
    premiumPlywood:
      'Premium Plywood is a reflection of our commitment to quality, aesthetics and dependable performance. Designed to meet contemporary construction and furniture requirements, our brand aspires to deliver lasting value, elegant finishing and confidence in every application.',
    commitment:
      "We are committed to contributing to Nepal's construction and furniture sectors through reliable products, professional service and responsible business practices. Our focus remains on strengthening customer relationships, supporting our partners and continuously raising our standards of excellence.",
    contactCopy:
      'We welcome inquiries, dealership opportunities and business partnerships from across Nepal, India, and beyond. Connect with us to explore our products, discuss your requirements and build lasting business relationships.',
  },
};

export const BRANDS = [
  {
    id: 'libra',
    name: 'Libra',
    subtitle: 'Flagship Architectural Grade',
    tagline: 'Good Finishing, Long Life',
    description:
      'Our flagship premium plywood & architectural door line engineered for refined interior joinery, modular cabinetry, and high-load residential projects.',
    badge: 'Flagship',
    highlights: ['BIS Compliant Grade', 'Uniform Calibrated Surface', 'Termite & Borer Shield'],
  },
  {
    id: 'virgo',
    name: 'Virgo',
    subtitle: 'Dependable Structural Core',
    tagline: 'Built for Everyday Strength',
    description:
      'High-density commercial and interior plywood trusted by contractors and furniture makers across 50+ districts for consistent screw-holding and smooth lamination.',
    badge: 'Bestseller',
    highlights: ['High Nail & Screw Retention', 'Warp-Resistant Layers', 'Smooth Face Veneer'],
  },
  {
    id: 'chorma',
    name: 'Chorma',
    subtitle: 'Modern Interior Paneling',
    tagline: 'Precision Surface Finish',
    description:
      'Crafted for clean carpentry, wall paneling, and sleek office partitions where dimensional stability and crisp edges are non-negotiable.',
    badge: 'Interior Pro',
    highlights: ['Zero Core Gaps', 'Clean CNC & Router Cut', 'Consistent Thickness'],
  },
  {
    id: 'shubh',
    name: 'Shubh',
    subtitle: 'Value & Residential Craft',
    tagline: 'Trusted Home Essentials',
    description:
      'Balanced strength and accessible value tailored for residential furnishings, wardrobes, and regional dealership distribution.',
    badge: 'Residential',
    highlights: ['Seasoned Timber Core', 'Smooth Sanded Face', 'Dependable Bonding'],
  },
  {
    id: 'aatree',
    name: 'Aatree',
    subtitle: 'Heritage Timber Craft',
    tagline: 'Enduring Craftsmanship',
    description:
      'Versatile multi-purpose wood panels engineered for general furniture, commercial fit-outs, and everyday woodworking excellence.',
    badge: 'Versatile',
    highlights: ['Cross-Grain Stability', 'Low Moisture Absorption', 'Long Service Life'],
  },
];

export const PRODUCTS = [
  {
    slug: 'mr-ply',
    name: 'MR Ply (Moisture Resistant)',
    shortName: 'MR Ply',
    featuredBrand: 'Libra Premium Plywood',
    category: 'Plywood',
    grade: 'IS:303 MR Grade',
    image: mrPlyImg,
    aspectNote: 'tall',
    summary:
      'High-density moisture-resistant plywood bonded with fortified Urea-Formaldehyde resin, tailored for humid Nepali interiors, wardrobes, and precision furniture.',
    thicknesses: ['4mm', '6mm', '9mm', '12mm', '15mm', '18mm', '19mm'],
    standardSizes: ['8×4 ft', '8×3 ft', '7×4 ft', '7×3 ft', '6×4 ft'],
    specs: [
      { label: 'Certification', value: 'BIS Certified (IS:303)' },
      { label: 'Core Material', value: 'Selected Seasoned Hardwood' },
      { label: 'Bonding', value: 'Moisture-Resistant UF Resin' },
      { label: 'Surface Finish', value: 'Double-Calibrated Smooth Face' },
      { label: 'Protection', value: 'Anti-Termite & Borer Treated' },
    ],
    applications: [
      'Modular Kitchens & Wardrobes',
      'Living Room Cabinetry & TV Units',
      'Office Workstations & Partitions',
      'False Ceilings & Interior Wall Paneling',
    ],
  },
  {
    slug: 'commercial-plywood',
    name: 'Commercial Plywood',
    shortName: 'Commercial Plywood',
    featuredBrand: 'Virgo Plywood',
    category: 'Plywood',
    grade: 'IS:303 Commercial Grade',
    image: commercialPlyImg,
    aspectNote: 'tall',
    summary:
      'All-purpose structural hardwood plywood engineered for uniform thickness, superior screw-holding capacity, and flawless laminate or veneer pressing.',
    thicknesses: ['4mm', '6mm', '9mm', '12mm', '15mm', '18mm'],
    standardSizes: ['8×4 ft', '7×4 ft', '6×4 ft', '6×3 ft'],
    specs: [
      { label: 'Certification', value: 'BIS Standards Compliant' },
      { label: 'Core Layers', value: 'Cross-Laminated Multi-Ply' },
      { label: 'Density', value: 'High-Density Uniform Press' },
      { label: 'Workability', value: 'Zero Chipping on Sawing' },
      { label: 'Moisture Content', value: '8% – 12% Kiln Seasoned' },
    ],
    applications: [
      'Residential & Commercial Furniture',
      'Retail Fixtures & Display Racks',
      'Beds, Tables & Shelving Units',
      'Interior Acoustic & Decorative Panelling',
    ],
  },
  {
    slug: 'block-board',
    name: 'Solid Core Block Board',
    shortName: 'Block Board',
    featuredBrand: 'Libra & Virgo Core',
    category: 'Block Board',
    grade: 'IS:1659 Grade',
    image: blockBoardImg,
    aspectNote: 'portrait',
    summary:
      'Dimensionally stable solid timber-strip core sandwiched between cross-banded hardwood veneers — designed specifically to prevent sagging across long spans.',
    thicknesses: ['19mm', '25mm', '30mm'],
    standardSizes: ['8×4 ft', '8×3 ft', '7×4 ft', '7×3 ft'],
    specs: [
      { label: 'Standard', value: 'BIS IS:1659 Compliant' },
      { label: 'Core Construction', value: 'Kiln-Dried Pine / Hardwood Battens' },
      { label: 'Bending Resistance', value: 'Zero Sag on Long Spans' },
      { label: 'Pressing', value: 'High-Pressure Thermal Press' },
      { label: 'Edge Holding', value: 'Tightly Jointed Gap-Free Battens' },
    ],
    applications: [
      'Tall Wardrobe & Cupboard Shutters',
      'Long Conference & Dining Tables',
      'Heavy-Duty Bookshelves & Storage',
      'Flush Partition Doors & Panels',
    ],
  },
  {
    slug: 'membrane-door',
    name: 'Architectural Membrane Door',
    shortName: 'Membrane Door',
    featuredBrand: 'Libra Premium Door',
    category: 'Doors',
    grade: 'BIS Tested Door Core',
    image: membraneDoorImg,
    aspectNote: 'portrait',
    summary:
      'Factory-finished molded and laminated architectural doors wrapped under vacuum thermal pressure for rich wood-grain aesthetics, scratch resistance, and warp-free longevity.',
    thicknesses: ['30mm', '32mm', '35mm'],
    standardSizes: ['7×3 ft', '7×2.5 ft', '6.5×3 ft', 'Custom Sizes'],
    specs: [
      { label: 'Surface', value: 'Vacuum-Pressed PVC Membrane Foil' },
      { label: 'Core', value: 'Solid Timber Block & Tubular Frame' },
      { label: 'Resistance', value: 'Moisture, Scratch & Stain Resistant' },
      { label: 'Maintenance', value: 'Ready-to-Install, No Polishing Needed' },
      { label: 'Hardware Ready', value: 'Reinforced Lock & Hinge Zones' },
    ],
    applications: [
      'Main Residential Bedroom & Entry Doors',
      'Hotel & Hospitality Suites',
      'Corporate Office Cabins',
      'Modern Apartment Developments',
    ],
  },
];

export const LEADERSHIP = [
  {
    name: 'Ram Babu Yadav',
    role: 'Founder',
    image: founderImg,
    quote:
      'Our foundation rests on a simple promise: every sheet leaving our factory must carry honesty in its core and pride in its finish.',
    bio: 'Guiding Shakambhari Plywood Industries since 2075 BS with decades of regional business stewardship, building deep trust with dealers and craftsmen across Nepal and India.',
  },
  {
    name: 'Anjani Kumar Yadav',
    role: 'Managing Director & CEO',
    image: ceoImg,
    quote:
      'By pairing disciplined BIS-aligned manufacturing with modern design sensibilities, we empower architects, builders, and homeowners to build spaces that endure.',
    bio: 'Spearheading modernization, multi-brand expansion across Libra, Virgo, Chorma, Shubh, and Aatree, and cross-border market growth into 50+ Nepali districts and India.',
  },
];

export const STATS = [
  { value: 2075, suffix: ' BS', label: 'Year Established' },
  { value: 50, suffix: '+', label: 'Districts Delivered in Nepal' },
  { value: 5, suffix: '', label: 'Signature Panel Brands' },
  { value: 2, suffix: ' Nations', label: 'Nepal & India Supply' },
];

export const MANUFACTURING_STEPS = [
  {
    step: '01',
    title: 'Timber Selection & Grading',
    desc: 'Carefully sourced high-density hardwood logs inspected for grain uniformity, structural soundness, and zero decay.',
  },
  {
    step: '02',
    title: 'Precision Rotary Peeling',
    desc: 'Automated peeling lathes slice uniform-thickness core and face veneers for consistent multi-layer balance.',
  },
  {
    step: '03',
    title: 'Controlled Kiln Seasoning',
    desc: 'Veneers and timber battens are dried to optimal 8–12% moisture levels to eliminate future warping or shrinkage.',
  },
  {
    step: '04',
    title: 'Fortified Resin Bonding',
    desc: 'Cross-grained layers are coated evenly with moisture-resistant, anti-termite fortified adhesive formulations.',
  },
  {
    step: '05',
    title: 'Hydraulic Hot Pressing',
    desc: 'High-tonnage thermal hydraulic presses fuse every ply into a dense, void-free monolithic sheet.',
  },
  {
    step: '06',
    title: 'Calibration & BIS Inspection',
    desc: 'Wide-belt sanding, edge trimming, thickness gauging, and quality checks aligned with BIS benchmarks.',
  },
];

