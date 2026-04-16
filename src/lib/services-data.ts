export interface ServiceFAQ {
  question: string
  answer: string
}

export interface ServiceData {
  slug: string
  title: string
  shortDescription: string
  longDescription: string
  image: string
  features: string[]
  process: { step: number; title: string; description: string }[]
  benefits: string[]
  faq: ServiceFAQ[]
}

export const services: ServiceData[] = [
  {
    slug: 'lighting',
    title: 'Light Installation',
    shortDescription:
      "Enhance your outdoor spaces with professional landscape lighting that adds beauty, security, and ambiance.",
    longDescription:
      "Transform your property after dark with professionally designed and installed landscape lighting. Our expert team creates custom lighting plans that highlight your home's architectural features, illuminate pathways for safety, and set the perfect mood for outdoor entertaining. Every fixture is carefully placed to maximize both form and function.\n\nWe use only commercial-grade LED fixtures with energy-efficient technology that delivers brilliant illumination while keeping your electricity costs low. From subtle path lights that guide guests along walkways to dramatic up-lighting that showcases specimen trees, our lighting designs are tailored to your unique landscape and lifestyle.\n\nWhether you're looking to increase your property's curb appeal, improve nighttime security, or create an inviting atmosphere for evening gatherings, our lighting installations deliver lasting results. We also offer smart timer systems that let you control your entire outdoor lighting schedule from your phone.",
    image: '/images/service-lighting.png',
    features: [
      'Path Lights',
      'Up-lighting',
      'Deck Lights',
      'Security Lighting',
      'Landscape Ambiance',
      'Timer Systems',
    ],
    process: [
      {
        step: 1,
        title: 'Design Consultation',
        description:
          'We visit your property at dusk to assess existing conditions and discuss your lighting goals, from accent lighting to full security coverage.',
      },
      {
        step: 2,
        title: 'Custom Lighting Plan',
        description:
          'Our designers create a detailed lighting layout specifying fixture types, placement, transformer sizing, and zone groupings.',
      },
      {
        step: 3,
        title: 'Professional Installation',
        description:
          'Our technicians install all fixtures, run low-voltage wiring, and connect transformers with clean, concealed cable runs.',
      },
      {
        step: 4,
        title: 'System Programming',
        description:
          'We set up timer controls, test every fixture for optimal aim and brightness, and provide a walkthrough of your new system.',
      },
    ],
    benefits: [
      'Extended outdoor living hours for entertaining and relaxation',
      'Increased property value and enhanced curb appeal',
      'Improved safety and security with well-lit pathways and entryways',
      'Energy-efficient LED technology reduces electricity costs by up to 80%',
      'Smart timer systems offer convenience and automated scheduling',
    ],
    faq: [
      {
        question: 'How long does a typical lighting installation take?',
        answer:
          'Most residential lighting projects are completed in 1-2 days, depending on the number of fixtures and the complexity of the layout. Larger properties with extensive designs may take up to 3 days.',
      },
      {
        question: 'Are LED landscape lights really worth the investment?',
        answer:
          'Absolutely. LED fixtures use up to 80% less energy than halogen bulbs, last up to 50,000 hours (compared to 2,000 for halogen), and produce minimal heat. The long-term savings on energy and replacement costs make them the clear choice.',
      },
      {
        question: 'Can I control my outdoor lighting with my smartphone?',
        answer:
          'Yes! We offer smart controller options that integrate with your home WiFi, allowing you to control zones, set schedules, and adjust brightness from a smartphone app.',
      },
      {
        question: 'Do you offer maintenance for existing lighting systems?',
        answer:
          'Yes, we provide seasonal maintenance including fixture cleaning, bulb replacement, wire inspection, timer adjustments, and realignment to ensure your system performs optimally year-round.',
      },
    ],
  },
  {
    slug: 'pavers',
    title: 'Pavers & Patios',
    shortDescription:
      'Custom-designed paver walkways, patios, and driveways that bring durability and style to your property.',
    longDescription:
      "Elevate your outdoor living with beautifully crafted paver installations from NXT LVL Landscape. Our team specializes in designing and installing custom paver patios, walkways, driveways, and pool decks using premium materials from industry-leading manufacturers like Belgard and Techo-Bloc. Every project begins with a thorough understanding of your vision and ends with a stunning, functional space.\n\nUnlike poured concrete, pavers offer unmatched design flexibility with hundreds of colors, shapes, and patterns to choose from. They're also engineered to withstand freeze-thaw cycles without cracking, and individual pavers can be replaced if damaged — making maintenance simple and cost-effective. Our installations include proper base preparation, edge restraints, and joint sanding for decades of performance.\n\nWhether you envision a cozy backyard patio for family gatherings, an elegant driveway that makes a statement, or a resort-style pool deck, our experienced installers deliver precision craftsmanship that stands the test of time.",
    image: '/images/service-pavers.png',
    features: [
      'Driveways',
      'Patios',
      'Walkways',
      'Pool Decks',
      'Custom Patterns',
      'Border Design',
    ],
    process: [
      {
        step: 1,
        title: 'Site Assessment & Design',
        description:
          "We evaluate your property's terrain, drainage, and existing features, then collaborate with you on a design that matches your home's style and your personal taste.",
      },
      {
        step: 2,
        title: 'Material Selection',
        description:
          'Choose from hundreds of paver styles, colors, and textures from premium manufacturers. We help you select the perfect combination for your project.',
      },
      {
        step: 3,
        title: 'Base Preparation',
        description:
          'Our crew excavates to the proper depth, installs geotextile fabric, and compacts a crushed stone base to create a solid, stable foundation that prevents settling.',
      },
      {
        step: 4,
        title: 'Installation & Finishing',
        description:
          'Pavers are laid in the chosen pattern with precision spacing, edge restraints are installed, and polymeric sand is applied and compacted for a lasting, weed-free finish.',
      },
    ],
    benefits: [
      'Superior durability — pavers are rated for vehicular traffic and resist cracking',
      'Hundreds of design options with various colors, shapes, and patterns',
      'Easy maintenance — individual pavers can be lifted and replaced if damaged',
      'Adds significant property value with a high return on investment',
      'Properly installed with industry-leading base preparation for long-term stability',
    ],
    faq: [
      {
        question: 'How long does a paver patio installation take?',
        answer:
          "A typical paver patio (200-400 sq ft) takes 3-5 days to complete, including site preparation, base work, and installation. Larger projects like driveways may take 1-2 weeks depending on size and complexity.",
      },
      {
        question: 'Will weeds grow between my pavers?',
        answer:
          "We use polymeric joint sand that hardens when activated with water, creating a barrier that significantly reduces weed growth. Occasional maintenance is recommended, but weed growth is minimal compared to untreated joints.",
      },
      {
        question: 'Can pavers handle vehicle weight for a driveway?',
        answer:
          "Absolutely. When properly installed with the correct base depth and compaction, interlocking concrete pavers are rated for residential and light commercial vehicular traffic. Our driveway installations meet or exceed ICPI (Interlocking Concrete Pavement Institute) standards.",
      },
      {
        question: 'What is the cost difference between pavers and stamped concrete?',
        answer:
          "Pavers typically cost 10-30% more upfront than stamped concrete, but they offer superior longevity, easier repairs, and no risk of surface cracking. Over a 20+ year lifespan, pavers often prove to be the more cost-effective option.",
      },
    ],
  },
  {
    slug: 'concrete',
    title: 'Concrete Work',
    shortDescription:
      'High-quality concrete solutions for patios, pathways, and outdoor living areas built to last.',
    longDescription:
      "Our concrete services go far beyond basic slabs. At NXT LVL Landscape, we specialize in stamped, colored, and textured concrete that transforms ordinary surfaces into extraordinary design features. Whether you're looking for the natural look of stone, the warmth of wood planks, or a sleek modern finish, our skilled craftsmen deliver results that exceed expectations.\n\nEvery concrete project starts with proper site preparation — we ensure optimal grading, install reinforcement where needed, and use premium concrete mixes designed for your specific application. Our stamping and coloring techniques create realistic textures and rich, consistent color that penetrates deep into the concrete for lasting beauty that won't fade or wear away.\n\nFrom expansive patios and pool surrounds to decorative pathways and outdoor kitchen foundations, our concrete work is engineered for both beauty and performance. We also offer exposed aggregate finishes for a unique, slip-resistant surface that's perfect for pool decks and high-traffic areas.",
    image: '/images/service-concrete.png',
    features: [
      'Stamped Concrete',
      'Colored Concrete',
      'Exposed Aggregate',
      'Foundations',
      'Flatwork',
      'Textured Finishes',
    ],
    process: [
      {
        step: 1,
        title: 'Design & Planning',
        description:
          "We discuss your desired look, select stamp patterns and color schemes, and create a detailed plan including dimensions, drainage requirements, and reinforcement needs.",
      },
      {
        step: 2,
        title: 'Site Preparation',
        description:
          'The area is excavated to the proper depth, forms are set, reinforcement (rebar or wire mesh) is placed, and sub-base is compacted for optimal drainage and support.',
      },
      {
        step: 3,
        title: 'Pouring & Finishing',
        description:
          'Premium concrete is poured, leveled, and smoothed. For stamped concrete, color hardener is applied, patterns are stamped with precision tools, and release agents create authentic texture.',
      },
      {
        step: 4,
        title: 'Curing & Sealing',
        description:
          'The concrete cures properly for maximum strength, then is sealed with a high-quality penetrating sealer that protects against stains, UV fading, and moisture damage.',
      },
    ],
    benefits: [
      'Versatile design — stamped concrete can mimic stone, brick, slate, and wood',
      'Cost-effective compared to natural stone while delivering similar aesthetics',
      'Extremely durable surface rated for foot and vehicular traffic',
      'Sealed finish resists stains, UV fading, and freeze-thaw damage',
      'Continuous surface with no joints for a clean, modern look',
    ],
    faq: [
      {
        question: 'How long before I can walk or drive on new concrete?',
        answer:
          'You can typically walk on new concrete after 24-48 hours. For vehicular traffic, we recommend waiting at least 7 days. Full strength is achieved at 28 days, but the concrete is usable well before that.',
      },
      {
        question: 'Will stamped concrete crack over time?',
        answer:
          'All concrete can develop hairline cracks over time due to temperature changes and settling. We minimize this risk by installing control joints at proper intervals, using reinforcement, and ensuring proper base preparation. Hairline cracks are normal and do not affect structural integrity.',
      },
      {
        question: 'How often does stamped concrete need to be resealed?',
        answer:
          "We recommend resealing every 2-3 years to maintain optimal protection and color vibrancy. High-traffic areas or surfaces exposed to harsh weather may benefit from annual resealing. It's a simple process that keeps your concrete looking brand new.",
      },
      {
        question: 'Can you match the color of my existing concrete?',
        answer:
          'We can get very close to existing concrete colors, though an exact match is difficult due to weathering and aging of the original surface. We recommend discussing color matching during your consultation so we can bring samples for comparison.',
      },
    ],
  },
  {
    slug: 'retaining-walls',
    title: 'Retaining Walls',
    shortDescription:
      'Functional and decorative retaining walls that prevent erosion while adding structure and elegance to your yard.',
    longDescription:
      "Retaining walls serve a critical role in managing slope and preventing erosion, but they can also be one of the most visually striking features in your landscape. At NXT LVL Landscape, we design and build retaining walls that are engineered for structural integrity while enhancing the beauty and usability of your outdoor spaces.\n\nOur team works with a variety of materials including segmental concrete blocks, natural stone, and modular systems from top manufacturers. Each wall is custom-designed for your specific site conditions, accounting for soil type, water drainage, slope angle, and load requirements. We handle everything from small garden borders to tall, engineered walls that create level areas on sloped terrain.\n\nBeyond their functional purpose, our retaining walls incorporate design elements like integrated seating, planters, steps, and decorative caps that transform a necessary structure into a landscape feature. Whether you need to create a terraced garden, level a backyard for a patio, or prevent hillside erosion, our walls are built to last a lifetime.",
    image: '/images/service-retaining.png',
    features: [
      'Segmental Walls',
      'Natural Stone',
      'Terraced Gardens',
      'Seat Walls',
      'Garden Borders',
      'Engineered Solutions',
    ],
    process: [
      {
        step: 1,
        title: 'Site Analysis & Engineering',
        description:
          "We assess soil conditions, slope, water flow, and load requirements. For walls over 3-4 feet, we coordinate with engineers to ensure proper design and structural calculations.",
      },
      {
        step: 2,
        title: 'Design & Material Selection',
        description:
          'Choose from segmental blocks, natural stone, or combinations. We design the wall profile, integrate drainage systems, and plan any附加 features like seating or planters.',
      },
      {
        step: 3,
        title: 'Excavation & Base Construction',
        description:
          'The foundation is excavated to below frost line, a compacted gravel base is installed, and the first course is set perfectly level — the most critical step for long-term performance.',
      },
      {
        step: 4,
        title: 'Wall Construction & Finishing',
        description:
          'Courses are stacked with proper setback, geogrid reinforcement is installed as needed, drainage is placed behind the wall, and decorative caps are secured on top.',
      },
    ],
    benefits: [
      'Creates usable level space on sloped or uneven terrain',
      'Prevents soil erosion and manages water runoff effectively',
      'Adds significant visual interest and property value',
      'Low maintenance — properly built walls last 50+ years',
      'Versatile design options from natural stone to modern concrete block',
    ],
    faq: [
      {
        question: 'Do I need a permit for a retaining wall?',
        answer:
          "Permit requirements vary by municipality. Generally, walls under 3-4 feet do not require permits, but taller walls typically need engineering review and approval. We handle the permitting process and coordinate with engineers as part of our service.",
      },
      {
        question: 'How tall can a retaining wall be built?',
        answer:
          "With proper engineering, retaining walls can be built to virtually any height. However, walls over 4 feet typically require reinforced design with geogrid and engineer certification. We've built walls up to 15+ feet using tiered/terraced designs.",
      },
      {
        question: 'Will water build up behind my retaining wall?',
        answer:
          'No — proper drainage is essential to retaining wall performance. We install a comprehensive drainage system behind every wall including gravel backfill, perforated drain pipes, and weep holes or drainage fabric to prevent hydrostatic pressure buildup.',
      },
      {
        question: 'Can a retaining wall also serve as seating?',
        answer:
          "Absolutely! We frequently design seat walls with comfortable heights (18-20 inches) and flat caps that double as seating around patios, fire pits, and outdoor living areas. It's a great way to add both function and beauty.",
      },
    ],
  },
  {
    slug: 'irrigation',
    title: 'Irrigation System Install',
    shortDescription:
      'Efficient irrigation systems designed to keep your lawn and garden healthy year-round with minimal effort.',
    longDescription:
      "A properly designed irrigation system is the foundation of a healthy, vibrant landscape. NXT LVL Landscape installs custom irrigation systems that deliver the right amount of water to every zone of your property — automatically, efficiently, and with minimal waste. Our systems are designed to save you time, conserve water, and keep your investment looking its best.\n\nWe design each system based on your property's unique characteristics: sun exposure, soil type, plant material, slope, and water pressure. This means each zone receives precisely calibrated coverage — no dry spots, no overwatering. We use premium components from trusted manufacturers, including high-efficiency rotary heads, drip emitters, and smart controllers that adjust watering based on weather conditions.\n\nOur smart irrigation controllers connect to local weather data and automatically adjust watering schedules based on rainfall, temperature, and humidity. This not only keeps your landscape healthier by avoiding over- or under-watering, but can also reduce your water bill by up to 30% compared to traditional timer-based systems.",
    image: '/images/service-irrigation.png',
    features: [
      'Sprinkler Systems',
      'Drip Irrigation',
      'Smart Controllers',
      'Rain Sensors',
      'Zone Design',
      'Seasonal Adjustments',
    ],
    process: [
      {
        step: 1,
        title: 'Property Assessment',
        description:
          'We map your property, measure water pressure and flow rate, identify planting zones, and assess sun exposure to design the most efficient system possible.',
      },
      {
        step: 2,
        title: 'System Design',
        description:
          'Using professional design software, we create a detailed zone plan specifying head types, pipe routing, controller placement, and drip zones for planting beds.',
      },
      {
        step: 3,
        title: 'Trenching & Installation',
        description:
          'Our team installs main lines, lateral pipes, and valves with minimal disruption to your existing landscape. Sprinkler heads and drip emitters are placed for optimal coverage.',
      },
      {
        step: 4,
        title: 'Testing & Programming',
        description:
          'Every zone is tested for proper coverage and pressure. The smart controller is programmed with custom schedules, and we provide a complete walkthrough of system operation.',
      },
    ],
    benefits: [
      'Saves up to 30% on water bills with smart controller technology',
      'Keeps your lawn and landscape consistently healthy and green',
      'Eliminates the hassle of manual watering — fully automated operation',
      'Zone-based design ensures each area gets the precise water it needs',
      'Rain sensors prevent unnecessary watering during rainfall',
    ],
    faq: [
      {
        question: 'How much will an irrigation system increase my water bill?',
        answer:
          "A properly designed system with smart controls typically uses LESS water than manual watering. Smart controllers adjust for weather conditions, and zone-based design eliminates overwatering. Most homeowners see water savings of 20-30% compared to hose-based watering.",
      },
      {
        question: 'Can I add drip irrigation to my existing sprinkler system?',
        answer:
          "Yes! We frequently add drip zones to existing systems for landscape beds, shrubs, and trees. Drip irrigation delivers water directly to the root zone with minimal evaporation, making it the most efficient way to water non-turf areas.",
      },
      {
        question: 'Do you offer winterization and spring startup services?',
        answer:
          'Yes, we provide full seasonal maintenance including fall blowout/winterization to prevent freeze damage, and spring startup with zone-by-zone inspection, head adjustment, and controller reprogramming.',
      },
      {
        question: 'How long does installation take for a typical residential property?',
        answer:
          'Most residential irrigation installations are completed in 2-3 days, depending on property size and the number of zones. We use efficient trenching methods that minimize disruption to your existing lawn.',
      },
    ],
  },
  {
    slug: 'drainage',
    title: 'Drainage Installation',
    shortDescription:
      'Professional drainage solutions to protect your landscape from water damage and maintain proper flow.',
    longDescription:
      "Water management is one of the most important — and often overlooked — aspects of a healthy landscape. Poor drainage can lead to foundation damage, basement flooding, dead plants, muddy yards, and mosquito breeding areas. At NXT LVL Landscape, we design and install comprehensive drainage systems that protect your property and keep your outdoor spaces usable year-round.\n\nOur drainage solutions address a wide range of water management challenges. From french drains that redirect subsurface water away from your foundation, to surface drains that capture runoff from downspouts and paved areas, to channel drains that prevent pooling on hardscapes — we customize every solution to your specific site conditions and water flow patterns.\n\nEvery drainage project begins with a thorough analysis of your property's topography, soil composition, and existing water issues. We design systems that work with gravity and natural water flow, using premium materials including perforated pipes, gravel, catch basins, and drainage fabric. The result is a system that effectively manages water for years to come with minimal maintenance.",
    image: '/images/service-drainage.png',
    features: [
      'French Drains',
      'Surface Drains',
      'Channel Drains',
      'Grading',
      'Downspout Extensions',
      'Water Management',
    ],
    process: [
      {
        step: 1,
        title: 'Water Issue Assessment',
        description:
          "We inspect your property during and after rainfall (when possible), identify problem areas, and trace water flow patterns to understand exactly where and why water is accumulating.",
      },
      {
        step: 2,
        title: 'Drainage Design',
        description:
          'A comprehensive drainage plan is created specifying drain types, pipe routing, outlet locations, and any grading modifications needed to direct water away from structures.',
      },
      {
        step: 3,
        title: 'Installation',
        description:
          'Trenches are excavated to proper depth and slope, perforated pipes are laid in gravel beds, catch basins are installed, and all components are connected to ensure efficient water flow.',
      },
      {
        step: 4,
        title: 'Testing & Restoration',
        description:
          'The system is tested with water flow to verify proper drainage. Disturbed areas are backfilled, graded, and restored with sod or seed to match surrounding surfaces.',
      },
    ],
    benefits: [
      'Protects your home foundation from costly water damage',
      'Eliminates standing water that breeds mosquitoes and damages turf',
      'Prevents basement flooding and crawl space moisture issues',
      'Keeps your yard usable after rain — no more muddy, soggy areas',
      'Preserves hardscape surfaces from erosion and heaving damage',
    ],
    faq: [
      {
        question: 'How do I know if I have a drainage problem?',
        answer:
          "Common signs include: water pooling in your yard after rain, soggy or mushy areas that don't dry out, water stains on your foundation, basement moisture or flooding, eroding slopes, and dying plants in low-lying areas. If you notice any of these, a professional assessment is recommended.",
      },
      {
        question: "What's the difference between a French drain and a surface drain?",
        answer:
          "A French drain is a subsurface system — a perforated pipe buried in gravel that collects and redirects groundwater. It's ideal for water that seeps through soil. Surface drains (catch basins) sit at ground level and collect surface runoff from rain, downspouts, or irrigation. Many properties benefit from a combination of both.",
      },
      {
        question: 'Can drainage issues be fixed without major excavation?',
        answer:
          "In many cases, yes. Simple solutions like downspout extensions, surface regrading, or channel drains can resolve minor issues with minimal disruption. For more significant problems, we design targeted solutions that address the root cause with the least invasive approach.",
      },
      {
        question: 'Will the drainage system be visible in my yard?',
        answer:
          "Most drainage components are installed underground or designed to blend seamlessly with your landscape. Catch basins have low-profile grates, and french drains are completely hidden. We restore all disturbed areas to match your existing landscape.",
      },
    ],
  },
  {
    slug: 'tile-work',
    title: 'Tile Work',
    shortDescription:
      'Beautiful outdoor tile installations for patios, fire pits, and decorative accents that elevate your design.',
    longDescription:
      "Outdoor tile work adds a refined, polished finish to any hardscape project. At NXT LVL Landscape, our skilled tile setters specialize in installing a wide variety of tile materials for outdoor applications — from porcelain and ceramic to natural stone and mosaic. Whether you're accenting a new patio, surrounding a custom fire pit, or adding decorative details to outdoor living walls, our craftsmanship ensures a stunning result.\n\nWe work exclusively with outdoor-rated tiles designed to withstand freeze-thaw cycles, UV exposure, and moisture. Our team understands the unique challenges of exterior tile installation, including proper substrate preparation, waterproofing membranes, flexible setting materials, and climate-appropriate grouting techniques that prevent cracking and delamination.\n\nFrom contemporary large-format porcelain tiles that create seamless modern surfaces, to intricate mosaic designs that add artistic flair, our tile installations transform ordinary outdoor spaces into extraordinary ones. Every installation is completed with meticulous attention to detail, proper drainage slopes, and premium sealants that protect your investment for years to come.",
    image: '/images/service-tile.png',
    features: [
      'Patio Tiles',
      'Fire Pit Surrounds',
      'Decorative Accents',
      'Porcelain',
      'Natural Stone Tile',
      'Mosaic Design',
    ],
    process: [
      {
        step: 1,
        title: 'Material Selection & Design',
        description:
          'We help you choose the perfect tile material, color, and pattern for your application. Samples are brought to your property so you can see how they look in your space.',
      },
      {
        step: 2,
        title: 'Surface Preparation',
        description:
          'The substrate is prepared with proper slope for drainage, waterproofing membrane is applied where needed, and a suitable setting bed or mortar base is installed.',
      },
      {
        step: 3,
        title: 'Tile Installation',
        description:
          'Tiles are laid with precision using outdoor-rated thinset mortar. We maintain consistent spacing, verify alignment continuously, and cut tiles for edges and obstacles.',
      },
      {
        step: 4,
        title: 'Grouting & Sealing',
        description:
          'Joints are grouted with weather-resistant grout, surfaces are cleaned thoroughly, and a penetrating sealer is applied to protect against stains and moisture absorption.',
      },
    ],
    benefits: [
      'Premium, refined appearance that elevates any outdoor space',
      'Wide variety of materials, colors, and patterns for unlimited design options',
      'Easy to clean and maintain with regular sweeping and occasional sealing',
      'Durable outdoor-rated materials withstand weather, UV, and freeze-thaw cycles',
      'Increases property value with a high-end, custom finish',
    ],
    faq: [
      {
        question: 'Can any indoor tile be used outdoors?',
        answer:
          'No — only tiles specifically rated for outdoor use should be installed in exterior applications. Outdoor tiles must have low water absorption rates (typically porcelain with <0.5% absorption) and be rated for freeze-thaw resistance. We only use tiles designed and rated for exterior conditions.',
      },
      {
        question: 'Is outdoor tile slippery when wet?',
        answer:
          "We select tiles with appropriate slip ratings for their intended use. For high-traffic and wet areas like pool decks, we use tiles with textured surfaces or high COF (coefficient of friction) ratings. Polished tiles are typically reserved for covered areas where slipping is less of a concern.",
      },
      {
        question: 'How long does outdoor tile installation take?',
        answer:
          'Timeline depends on the area size and complexity of the design. A typical fire pit surround or small accent area takes 1-2 days. A full patio tile installation (200-400 sq ft) typically takes 3-5 days including curing time for mortar and grout.',
      },
      {
        question: 'How do I maintain outdoor tile surfaces?',
        answer:
          "Regular sweeping and occasional washing with mild soap and water keeps tiles looking great. We recommend resealing every 1-2 years depending on the tile material and exposure. Grout lines may need periodic cleaning with a gentle grout cleaner.",
      },
    ],
  },
  {
    slug: 'planting',
    title: 'Planting',
    shortDescription:
      'Add flowers, shrubs, or trees to create stunning landscapes.',
    longDescription:
      "The right plantings can completely transform the character of your property. At NXT LVL Landscape, we design and install comprehensive planting plans that combine beauty, function, and sustainability. From vibrant flower beds that burst with seasonal color to stately trees that provide shade and structure, our planting services bring your landscape to life.\n\nOur approach starts with understanding your property's unique growing conditions — sunlight patterns, soil quality, drainage, and microclimates. We then curate a plant palette that thrives in these conditions while matching your aesthetic preferences. We specialize in mixing native and adapted species that require less water, fewer chemicals, and less maintenance while providing year-round visual interest.\n\nEvery planting installation includes proper soil preparation with amendments, professional planting techniques that ensure healthy root development, and initial mulching to retain moisture and suppress weeds. We also design for all four seasons, selecting plants that provide sequential bloom times, fall color, winter interest, and evergreen structure so your landscape looks beautiful every month of the year.",
    image: '/images/service-planting.png',
    features: [
      'Flower Beds',
      'Ornamental Shrubs',
      'Tree Planting',
      'Seasonal Color',
      'Garden Design',
      'Native Plants',
    ],
    process: [
      {
        step: 1,
        title: 'Landscape Design',
        description:
          'We assess your site conditions, discuss your preferences for style and color, and create a comprehensive planting plan with plant species, quantities, and placement.',
      },
      {
        step: 2,
        title: 'Soil Preparation',
        description:
          'Planting areas are prepared with organic amendments, compost, and any necessary drainage improvements to create the ideal growing environment for new plantings.',
      },
      {
        step: 3,
        title: 'Plant Installation',
        description:
          'Plants are installed at the proper depth with professional root care techniques. Trees are staked if needed, and all plantings are spaced for mature growth.',
      },
      {
        step: 4,
        title: 'Mulching & Establishment',
        description:
          'A premium mulch layer is applied to retain moisture and suppress weeds. We provide detailed watering and care instructions to ensure healthy establishment.',
      },
    ],
    benefits: [
      'Transforms outdoor spaces with natural beauty and color',
      'Native and adapted plants require less water and maintenance',
      'Year-round visual interest with seasonal bloom and foliage planning',
      'Increases property value with mature, well-designed landscaping',
      'Improves air quality and provides habitat for local wildlife',
    ],
    faq: [
      {
        question: 'When is the best time of year to plant?',
        answer:
          'Spring and fall are ideal planting seasons when temperatures are moderate and rainfall supports root establishment. However, with proper care and irrigation, many plants can be successfully installed during summer months as well.',
      },
      {
        question: 'Do you offer a plant warranty?',
        answer:
          "Yes, we stand behind our plant installations with a 1-year warranty covering plants that fail to establish due to normal conditions. This doesn't cover damage from neglect, extreme weather events, or improper homeowner maintenance.",
      },
      {
        question: 'Can you help me choose plants that are low maintenance?',
        answer:
          'Absolutely — low-maintenance landscapes are one of our specialties. We focus on native and drought-adapted species, incorporate mulching to reduce weeding, and design for mature sizes to minimize pruning needs.',
      },
      {
        question: 'Will the plants you install survive in my specific soil conditions?',
        answer:
          'Yes — we always select plants matched to your specific site conditions including soil type, pH, sunlight, and drainage. If soil conditions need improvement, we amend the soil before planting to ensure optimal growing conditions.',
      },
    ],
  },
  {
    slug: 'sod-installation',
    title: 'Sod Installation',
    shortDescription:
      'Fresh sod professionally installed for an instant lush, green lawn that transforms your outdoor space.',
    longDescription:
      "Nothing transforms a property faster than a beautiful, healthy lawn — and nothing delivers instant results like professional sod installation. NXT LVL Landscape provides complete sod installation services that give you an established, mature lawn from day one, without the months of waiting that comes with seeding.\n\nOur sod installation process is thorough and meticulous. We start by evaluating your soil conditions and making any necessary amendments — adjusting pH, adding organic matter, improving drainage, and creating a smooth, properly graded surface. Premium sod is then delivered fresh from the farm and installed the same day for maximum viability. Each piece is laid with precision, ensuring tight seams, proper contact with soil, and elimination of air pockets.\n\nWe work with premium grass varieties selected for your specific climate, sun exposure, and intended use. Whether you need a durable lawn for an active family, a manicured turf for curb appeal, or a shade-tolerant variety for tree-covered areas, we have the right solution. The result is an instantly beautiful lawn that takes root quickly and provides years of enjoyment.",
    image: '/images/service-sod.png',
    features: [
      'Full Lawn Installation',
      'Sod Repair',
      'Lawn Preparation',
      'Soil Amendment',
      'Instant Results',
      'Premium Grass Varieties',
    ],
    process: [
      {
        step: 1,
        title: 'Site Evaluation & Preparation',
        description:
          'We test soil quality, assess drainage, and prepare the ground by removing existing vegetation, grading for proper slope, and amending soil with compost and nutrients.',
      },
      {
        step: 2,
        title: 'Final Grading',
        description:
          'The soil surface is fine-graded to a smooth, level finish with proper slope away from structures. This ensures a seamless lawn appearance and prevents water pooling.',
      },
      {
        step: 3,
        title: 'Sod Delivery & Installation',
        description:
          'Fresh premium sod is delivered and installed the same day. Pieces are laid in a staggered pattern with tight seams, rolled for soil contact, and trimmed to fit edges and obstacles.',
      },
      {
        step: 4,
        title: 'Initial Watering & Care Instructions',
        description:
          'The new sod is watered immediately after installation. We provide a detailed care schedule covering watering frequency, mowing timeline, and fertilization for the establishment period.',
      },
    ],
    benefits: [
      'Instant transformation — enjoy a complete lawn from day one',
      'Eliminates months of waiting and uncertainty that comes with seeding',
      'Premium grass varieties selected for your specific site conditions',
      'Professional installation ensures proper soil contact for quick root establishment',
      'Erosion control — sod immediately stabilizes soil on slopes and bare areas',
    ],
    faq: [
      {
        question: 'How soon after sod installation can I walk on it?',
        answer:
          'We recommend staying off the new sod for the first 2 weeks to allow roots to establish. Light foot traffic is okay after 2 weeks, and normal activity (including mowing) can resume after 3-4 weeks.',
      },
      {
        question: 'How much water does new sod need?',
        answer:
          "New sod needs frequent, consistent watering for the first 2-3 weeks. We recommend watering 2-3 times daily for the first week, then gradually reducing to once daily. After 3-4 weeks, you can transition to a normal watering schedule of 1-2 times per week depending on weather.",
      },
      {
        question: 'What type of sod do you use?',
        answer:
          "We source premium sod varieties selected for our local climate. Common varieties include Kentucky Bluegrass blends for sunny areas, Tall Fescue for durability, and shade-tolerant mixes for tree-covered lawns. We'll recommend the best variety for your specific conditions.",
      },
      {
        question: 'Can sod be installed any time of year?',
        answer:
          'Sod can be installed during the growing season when ground is not frozen — typically from early spring through late fall. The ideal installation windows are spring (April-May) and early fall (September-October) when temperatures are moderate and rainfall supports establishment.',
      },
    ],
  },
  {
    slug: 'fire-pits-bbq',
    title: 'Fire Pits & BBQ',
    shortDescription:
      'Custom-built fire pits and BBQ areas for entertaining and enjoying cozy outdoor gatherings.',
    longDescription:
      "Create the ultimate outdoor gathering space with a custom fire pit or BBQ area from NXT LVL Landscape. Whether you envision intimate evening conversations around a crackling fire, or legendary backyard cookouts with a fully equipped outdoor kitchen, our team designs and builds outdoor living features that become the heart of your home.\n\nOur fire pits range from simple, elegant wood-burning rings to sophisticated gas-powered features with electronic ignition and flame control. We use premium materials — natural stone, concrete pavers, fire brick, and stainless steel components — to create structures that are as durable as they are beautiful. Each design is customized to complement your home's architecture and your personal style.\n\nFor the serious outdoor cook, we build complete BBQ and outdoor kitchen setups including built-in grills, countertops, storage cabinets, pizza ovens, and bar areas. These aren't just functional — they're showpieces that make entertaining effortless and impressive. We handle everything from the base construction to the finishing details, creating cohesive outdoor spaces that flow naturally from cooking to dining to lounging.",
    image: '/images/service-firepits.png',
    features: [
      'Custom Fire Pits',
      'Built-in BBQ Grills',
      'Outdoor Kitchens',
      'Gas Fire Features',
      'Stone Surrounds',
      'Seating Areas',
    ],
    process: [
      {
        step: 1,
        title: 'Concept & Design',
        description:
          'We discuss how you plan to use the space — casual fireside gatherings, large cookouts, or both. Our designers create a concept plan with material selections, dimensions, and layout.',
      },
      {
        step: 2,
        title: 'Material Selection',
        description:
          'Choose from natural stone, concrete block, brick, and metal finishes. We source premium fire-rated materials and top-brand grills and components for lasting performance.',
      },
      {
        step: 3,
        title: 'Construction',
        description:
          'A reinforced concrete base is poured, block walls are built, fire brick is installed in the firebox, and the exterior is finished with your chosen veneer material.',
      },
      {
        step: 4,
        title: 'Finishing & Testing',
        description:
          'Countertops are installed, gas lines are connected and tested for leaks, grills and accessories are set in place, and we provide a complete walkthrough and care instructions.',
      },
    ],
    benefits: [
      'Extends your outdoor living season into cooler months',
      'Creates a natural gathering focal point for family and friends',
      'Adds significant entertainment value and property resale value',
      'Custom designs tailored to your cooking style and entertaining needs',
      'Premium materials ensure safety, durability, and lasting beauty',
    ],
    faq: [
      {
        question: 'Should I choose a wood-burning or gas fire pit?',
        answer:
          "Wood-burning fire pits offer the traditional campfire experience with crackling sounds and smoky aroma, but require more maintenance and wood storage. Gas fire pits provide instant ignition, adjustable flame, no smoke, and easier maintenance. Many homeowners love the convenience of gas for frequent use and the ambiance of wood for occasional gatherings.",
      },
      {
        question: 'How much does an outdoor kitchen cost?',
        answer:
          "Costs vary widely based on size and features. A basic built-in grill with countertop starts around $5,000-8,000. A full outdoor kitchen with grill, side burners, refrigerator, storage, and bar seating typically ranges from $15,000-40,000+. We provide detailed quotes during your consultation.",
      },
      {
        question: 'Can a fire pit be added to an existing patio?',
        answer:
          "Yes — we can integrate a fire pit into most existing patios. The installation typically involves cutting into the existing surface, preparing a reinforced base, building the fire pit structure, and blending the surrounding area with matching materials.",
      },
      {
        question: 'What safety features do you include in fire pit installations?',
        answer:
          'All our fire pits include proper clearance from combustibles, fire-rated interior materials (fire brick), adequate ventilation for gas units, a non-combustible base and surround, and for gas systems — professional gas line installation with leak testing and shut-off valves.',
      },
    ],
  },
  {
    slug: 'stucco',
    title: 'Stucco Work',
    shortDescription:
      'Durable and stylish stucco applications to enhance the appearance and protection of your property.',
    longDescription:
      "Stucco is one of the most versatile and durable exterior finishes available, offering a seamless, custom look that stands up to the elements while adding architectural character to your property. At NXT LVL Landscape, our experienced stucco craftsmen deliver beautiful, long-lasting stucco applications for exterior walls, accent features, and outdoor living structures.\n\nWe work with all stucco types including traditional three-coat cement stucco, modern synthetic stucco (EIFS), and one-coat systems. Our team handles everything from new construction applications to repairs and restorations of existing stucco surfaces. We also specialize in decorative stucco techniques that create custom textures, patterns, and color effects to match your design vision.\n\nEvery stucco project we complete starts with proper surface preparation — the most critical factor in stucco longevity. We ensure correct substrate conditions, proper flashing and moisture barriers, and expert application of each coat to industry standards. The result is a beautiful, weather-resistant finish that protects your property for decades while looking absolutely stunning.",
    image: '/images/service-stucco.png',
    features: [
      'Exterior Stucco',
      'Textured Finishes',
      'Color Matching',
      'Stucco Repair',
      'Accent Walls',
      'Weather Protection',
    ],
    process: [
      {
        step: 1,
        title: 'Surface Assessment & Preparation',
        description:
          'We evaluate the substrate condition, repair any damage, install weather-resistant barriers and flashing, and apply metal lath to ensure proper stucco adhesion.',
      },
      {
        step: 2,
        title: 'Base & Brown Coat Application',
        description:
          'The scratch coat is applied and scored for the brown coat to grip. Once cured, the brown coat is applied to create a smooth, flat surface at the correct thickness.',
      },
      {
        step: 3,
        title: 'Finish Coat Application',
        description:
          'The final color coat is applied with your chosen texture — from smooth to heavy lace, dash, or custom patterns. Integral color ensures the finish won\'t chip or fade.',
      },
      {
        step: 4,
        title: 'Curing & Inspection',
        description:
          'The stucco cures properly for maximum strength and color development. We perform a thorough quality inspection and provide care instructions for the new finish.',
      },
    ],
    benefits: [
      'Extremely durable — properly applied stucco lasts 50+ years',
      'Seamless finish with no joints or seams for a clean, modern look',
      'Fire-resistant and pest-resistant building material',
      'Wide variety of textures and integral colors — no painting required',
      'Excellent weather protection against rain, wind, and UV exposure',
    ],
    faq: [
      {
        question: 'Can stucco be applied over existing siding?',
        answer:
          "Yes, stucco can be applied over many existing exterior surfaces including wood, brick, and concrete. The existing surface must be sound and properly prepared with weather barriers and metal lath. We assess each project individually to determine the best approach.",
      },
      {
        question: 'How long does stucco take to cure?',
        answer:
          "Stucco curing is a gradual process. The base coat typically needs 7-14 days to cure before the finish coat is applied. After the finish coat, full curing continues for 28+ days. However, the surface is usable and weathertight well before full cure is reached.",
      },
      {
        question: 'Does stucco crack, and is that normal?',
        answer:
          "Minor hairline cracks (1/16 inch or less) are common in stucco due to normal thermal expansion and settling. These are cosmetic and don't indicate structural problems. Larger cracks should be evaluated and repaired. We use proper installation techniques to minimize cracking.",
      },
      {
        question: 'Can you match the color of my existing stucco for repairs?',
        answer:
          'Yes — we create custom color mixes to match existing stucco as closely as possible. For repairs, we also match the texture profile. While an invisible repair is difficult, we achieve excellent color and texture matches that blend seamlessly with surrounding areas.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug)
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug)
}
