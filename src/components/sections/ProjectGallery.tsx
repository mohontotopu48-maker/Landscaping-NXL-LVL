'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useCallback, useMemo } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const realGalleryImages = [
  { file: '2417991128542781770.jpg', title: 'Paver Patio Installation', category: 'Pavers', description: 'Elegant paver patio with intricate pattern design, creating a beautiful outdoor living area for entertaining.' },
  { file: '3814661486194916414.jpg', title: 'Professional Landscape Build', category: 'Hardscaping', description: 'Complete landscape transformation featuring precision stone work and thoughtful design integration.' },
  { file: '1159735243012588312.jpg', title: 'Outdoor Living Space', category: 'Full Build', description: 'Custom outdoor living space with premium materials and expert craftsmanship throughout.' },
  { file: '7755681886943510456.jpg', title: 'Driveway Transformation', category: 'Pavers', description: 'Stunning paver driveway installation that dramatically improves curb appeal and property value.' },
  { file: '7677867469126311418.jpg', title: 'Retaining Wall System', category: 'Retaining Walls', description: 'Engineered retaining wall with proper drainage and beautiful natural stone aesthetics.' },
  { file: '7543122683997976489.jpg', title: 'Complete Yard Renovation', category: 'Landscape Design', description: 'Full yard renovation from concept to completion, featuring integrated hardscaping and softscaping.' },
  { file: '7467024319787909178.jpg', title: 'Concrete Patio Design', category: 'Concrete', description: 'Premium concrete patio with decorative finish, perfect for outdoor dining and relaxation.' },
  { file: '4659871759679442282.jpg', title: 'Stone Pathway Creation', category: 'Hardscaping', description: 'Beautiful natural stone pathway winding through a professionally designed garden landscape.' },
  { file: '4649030743257421140.jpg', title: 'Custom Paver Design', category: 'Pavers', description: 'Unique paver design with custom borders and pattern work showcasing expert installation skills.' },
  { file: '4090629907465224877.jpg', title: 'Garden Wall Feature', category: 'Retaining Walls', description: 'Decorative garden wall that adds both function and visual interest to the landscape design.' },
  { file: '2306382024695156146.jpg', title: 'Modern Landscape Design', category: 'Landscape Design', description: 'Contemporary landscape design with clean lines, modern materials, and lush plantings.' },
  { file: '1540004933225702311.jpg', title: 'Pool Surround Build', category: 'Full Build', description: 'Complete pool surround construction with premium pavers and coordinated landscape design.' },
  { file: 'image0000093.jpg', title: 'Paver Walkway', category: 'Pavers', description: 'Beautiful interlocking paver walkway connecting outdoor living spaces with elegant design.' },
  { file: 'image0000092.jpg', title: 'Outdoor Kitchen Area', category: 'Full Build', description: 'Custom outdoor kitchen area with paver flooring and integrated landscaping elements.' },
  { file: 'image0000091.jpg', title: 'Front Yard Makeover', category: 'Landscape Design', description: 'Complete front yard transformation with new plantings, pathways, and curb appeal enhancements.' },
  { file: 'image000008.jpg', title: 'Concrete Driveway', category: 'Concrete', description: 'Decorative concrete driveway with stamped pattern and professional finishing details.' },
  { file: 'image0000081.jpg', title: 'Tiered Retaining Wall', category: 'Retaining Walls', description: 'Multi-tier retaining wall system creating usable garden space on a sloped property.' },
  { file: 'image000007.jpg', title: 'Garden Pathway', category: 'Hardscaping', description: 'Charming garden pathway with natural stone stepping stones surrounded by lush greenery.' },
  { file: 'image0000071.jpg', title: 'Patio Extension', category: 'Pavers', description: 'Seamless patio extension using matching pavers to create expanded outdoor living space.' },
  { file: 'image000006.jpg', title: 'Landscape Lighting', category: 'Lighting', description: 'Professional landscape lighting installation highlighting architectural features and garden elements.' },
  { file: 'image0000062.jpg', title: 'Fire Pit Area', category: 'Full Build', description: 'Custom fire pit area with seating walls and decorative stone surrounding the focal point.' },
  { file: 'image0000061.jpg', title: 'Sod Installation', category: 'Landscape Design', description: 'Fresh sod installation creating a perfectly manicured lawn as the foundation of the landscape.' },
  { file: 'image000005.jpg', title: 'Natural Stone Wall', category: 'Retaining Walls', description: 'Natural stone retaining wall blending seamlessly with the surrounding landscape environment.' },
  { file: 'image0000051.jpg', title: 'Outdoor Seating Area', category: 'Full Build', description: 'Custom outdoor seating area with paver base and comfortable entertaining space design.' },
  { file: 'image000004.jpg', title: 'Stamped Concrete', category: 'Concrete', description: 'Premium stamped concrete installation mimicking natural stone at a fraction of the cost.' },
  { file: 'image0000042.jpg', title: 'Water Feature Base', category: 'Hardscaping', description: 'Hardscaping base for a beautiful water feature integrated into the garden design.' },
  { file: 'image000003.jpg', title: 'Entryway Design', category: 'Landscape Design', description: 'Stunning entryway design with walkway, plantings, and professional landscape lighting.' },
  { file: 'image0000034.jpg', title: 'Courtyard Creation', category: 'Full Build', description: 'Private courtyard creation with paver flooring, seating walls, and Mediterranean-style plantings.' },
  { file: 'image0000031.jpg', title: 'Border Installation', category: 'Pavers', description: 'Decorative paver border installation defining garden beds and walkway edges with precision.' },
  { file: 'image000002.jpg', title: 'Backyard Oasis', category: 'Full Build', description: 'Complete backyard transformation into a resort-style oasis with multiple living areas.' },
  { file: 'image0000023.jpg', title: 'Step Construction', category: 'Hardscaping', description: 'Custom stone step construction connecting different levels of the landscape with style.' },
  { file: 'image0000021.jpg', title: 'Planter Wall', category: 'Retaining Walls', description: 'Decorative planter wall with integrated seating and built-in garden bed functionality.' },
  { file: 'image000001.jpg', title: 'Pool Deck Pavers', category: 'Pavers', description: 'Premium pool deck with slip-resistant pavers and coordinating pool coping stone.' },
  { file: 'image0000011.jpg', title: 'Garden Bed Design', category: 'Landscape Design', description: 'Professionally designed garden beds with edging, soil preparation, and strategic plantings.' },
  { file: 'image0000003.jpg', title: 'Colored Concrete', category: 'Concrete', description: 'Custom colored concrete pour with professional finishing for a unique, personalized look.' },
  { file: 'image000000.jpg', title: 'Site Preparation', category: 'Portfolio', description: 'Professional site preparation and grading work, the critical foundation for every project.' },
  { file: 'image0000001.jpg', title: 'Material Delivery', category: 'Portfolio', description: 'Premium materials delivered and staged on-site, ready for expert installation by our crew.' },
]

const existingAiImages = [
  {
    id: 'ai-1',
    image: '/images/gallery-pavers.png',
    title: 'Premium Paver Driveway',
    category: 'Pavers',
    description: 'A stunning interlocking concrete paver driveway with elegant border design, creating instant curb appeal for this modern home.',
  },
  {
    id: 'ai-2',
    image: '/images/gallery-retaining.png',
    title: 'Tiered Garden Wall',
    category: 'Retaining Walls',
    description: 'Multi-level natural stone retaining walls with integrated terraced garden beds, turning a sloped yard into a beautifully landscaped oasis.',
  },
  {
    id: 'ai-3',
    image: '/images/gallery-lighting.png',
    title: 'Ambient Landscape Lighting',
    category: 'Lighting',
    description: 'Strategic lighting design that transforms the property after dark — path lights, warm uplighting, and magical garden ambiance.',
  },
  {
    id: 'ai-4',
    image: '/images/gallery-concrete.png',
    title: 'Stamped Concrete Patio',
    category: 'Concrete',
    description: 'Premium stamped concrete with natural stone pattern and outdoor dining area, blending durability with stunning aesthetics.',
  },
  {
    id: 'ai-5',
    image: '/images/gallery-pool.png',
    title: 'Resort-Style Pool Deck',
    category: 'Full Build',
    description: 'Complete pool deck transformation with travertine pavers, tropical landscaping, and resort-style outdoor living at its finest.',
  },
  {
    id: 'ai-6',
    image: '/images/gallery-craftsmanship.png',
    title: 'Precision Craftsmanship',
    category: 'Portfolio',
    description: 'Our team at work — every stone laid with meticulous precision, every project built to stand the test of time.',
  },
]

const realProjects = realGalleryImages.map((img, i) => ({
  id: `real-${i + 1}`,
  image: `/images/gallery-real/${img.file}`,
  title: img.title,
  category: img.category,
  description: img.description,
}))

const projects = [...existingAiImages, ...realProjects]

const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]

function ProjectCard({ project, index, onOpen }: { project: typeof projects[0]; index: number; onOpen: () => void }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.6), ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      className="group relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer"
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        loading="lazy"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-400 flex flex-col justify-end p-4 sm:p-6">
        <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase text-white/70 mb-1">
          {project.category}
        </span>
        <h3 className="text-sm sm:text-base font-semibold text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          {project.title}
        </h3>
        <p className="text-[11px] sm:text-xs text-white/60 mt-1 max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-500 leading-relaxed">
          {project.description}
        </p>
      </div>
    </motion.div>
  )
}

export function ProjectGallery() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-60px' })
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter(p => p.category === activeCategory)
  }, [activeCategory])

  const openLightbox = useCallback((index: number) => {
    const project = filteredProjects[index]
    const globalIndex = projects.findIndex(p => p.id === project.id)
    setLightbox(globalIndex >= 0 ? globalIndex : null)
  }, [filteredProjects])

  const closeLightbox = useCallback(() => setLightbox(null), [])
  const prevImage = useCallback(() => setLightbox(i => i !== null ? (i - 1 + projects.length) % projects.length : null), [])
  const nextImage = useCallback(() => setLightbox(i => i !== null ? (i + 1) % projects.length : null), [])

  return (
    <>
      <section id="gallery" className="py-16 sm:py-20 md:py-28 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div ref={headerRef} className="text-center mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-eyebrow text-forest mb-3 sm:mb-4"
            >
              Our Work
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[clamp(1.75rem,5vw,3.25rem)] font-display text-foreground mb-4 sm:mb-5"
            >
              Recent Projects
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base text-muted-foreground font-editorial max-w-lg mx-auto leading-relaxed mb-6 sm:mb-8"
            >
              Real transformations. Real craftsmanship. See what we can build for you.
            </motion.p>

            {/* Category Filters */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-forest text-white shadow-sm'
                      : 'bg-white/60 text-muted-foreground hover:bg-white hover:text-foreground border border-border/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={() => openLightbox(index)}
              />
            ))}
          </div>

          {/* Count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isHeaderInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center text-[11px] sm:text-xs text-muted-foreground mt-6 sm:mt-8"
          >
            Showing {filteredProjects.length} of {projects.length} projects
          </motion.p>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 text-white/50 text-xs font-medium z-10">
            {lightbox + 1} / {projects.length}
          </div>

          {/* Nav arrows */}
          <button
            onClick={(e) => { e.stopPropagation(); prevImage() }}
            className="absolute left-3 sm:left-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextImage() }}
            className="absolute right-3 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>

          {/* Image + Info */}
          <motion.div
            key={lightbox}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl max-h-[85vh] mx-4 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={projects[lightbox].image}
              alt={projects[lightbox].title}
              className="max-h-[65vh] w-auto rounded-xl object-contain"
            />
            <div className="mt-4 sm:mt-6 text-center">
              <span className="text-xs font-semibold tracking-[0.1em] uppercase text-white/50">
                {projects[lightbox].category}
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-white mt-1">
                {projects[lightbox].title}
              </h3>
              <p className="text-sm text-white/60 mt-2 max-w-md mx-auto leading-relaxed">
                {projects[lightbox].description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}
