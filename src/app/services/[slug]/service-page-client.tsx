'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  ChevronRight,
  Lightbulb,
  Clock,
  Shield,
  Star,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Navbar } from '@/components/sections/Navbar'
import { Footer } from '@/components/sections/Footer'
import type { ServiceData } from '@/lib/services-data'

function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function HeroSection({ service }: { service: ServiceData }) {
  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 md:pb-20 pt-32 sm:pt-36 w-full">
        <div className="max-w-3xl">
          {/* Back Link */}
          <Link
            href="/#services"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-medium transition-colors duration-200 mb-6 group"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" />
            Back to Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-eyebrow text-white/70 text-forest-light bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              Our Services
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2rem,6vw,3.75rem)] font-display text-white mt-4 mb-4"
          >
            {service.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-white/80 font-editorial leading-relaxed max-w-2xl"
          >
            {service.shortDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-2 mt-6"
          >
            {service.features.map((feature) => (
              <span
                key={feature}
                className="px-3 py-1.5 text-[11px] sm:text-xs font-medium text-white/90 bg-white/15 backdrop-blur-sm rounded-full border border-white/10"
              >
                {feature}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function DescriptionSection({ service }: { service: ServiceData }) {
  const paragraphs = service.longDescription.split('\n\n')

  return (
    <section className="py-16 sm:py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Text Content */}
          <div className="lg:col-span-3">
            <FadeIn>
              <span className="font-eyebrow text-forest mb-3 block">About This Service</span>
              <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-display text-foreground mb-6 text-balance">
                What to Expect
              </h2>
            </FadeIn>

            <div className="space-y-5">
              {paragraphs.map((paragraph, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <p className="text-sm sm:text-[15px] text-muted-foreground font-editorial leading-relaxed">
                    {paragraph}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Side Image Card */}
          <div className="lg:col-span-2">
            <FadeIn delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-black/[0.08]">
                <div className="aspect-[4/3]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-5 sm:p-6">
                  <p className="text-white font-semibold text-sm">{service.title}</p>
                  <p className="text-white/70 text-xs mt-1">Professional installation by NXT LVL</p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="bg-secondary/50 rounded-xl p-4 text-center">
                  <Shield size={20} className="mx-auto text-forest mb-2" />
                  <p className="text-xs font-semibold text-foreground">Licensed & Insured</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Full coverage</p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-4 text-center">
                  <Star size={20} className="mx-auto text-gold mb-2" />
                  <p className="text-xs font-semibold text-foreground">5-Year Warranty</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Quality guaranteed</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProcessSection({ service }: { service: ServiceData }) {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-12 sm:mb-16">
            <span className="font-eyebrow text-forest mb-3 block">How It Works</span>
            <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-display text-foreground text-balance">
              Our Process
            </h2>
            <p className="text-sm text-muted-foreground font-editorial mt-3 max-w-xl mx-auto px-2">
              A streamlined approach from consultation to completion, ensuring your project is done right the first time.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {service.process.map((item, i) => (
            <FadeIn key={item.step} delay={i * 0.12}>
              <div className="relative group">
                {/* Connector Line */}
                {i < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(100%+0.5rem)] w-[calc(100%-1rem)] h-px border-t-2 border-dashed border-border/50" />
                )}

                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-border/40 shadow-sm hover:shadow-lg hover:shadow-black/[0.06] transition-all duration-500">
                  {/* Step Number */}
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center mb-4 group-hover:bg-forest group-hover:scale-105 transition-all duration-300">
                    <span className="text-sm font-bold text-forest group-hover:text-white transition-colors duration-300">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-muted-foreground font-editorial leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

function BenefitsSection({ service }: { service: ServiceData }) {
  const icons = [CheckCircle2, Lightbulb, Clock, Shield, Star]

  return (
    <section className="py-16 sm:py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Benefits List */}
          <div>
            <FadeIn>
              <span className="font-eyebrow text-forest mb-3 block">Why Choose Us</span>
              <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-display text-foreground mb-8 text-balance">
                Benefits of Professional{' '}
                <span className="text-muted-foreground">{service.title}</span>
              </h2>
            </FadeIn>

            <div className="space-y-4">
              {service.benefits.map((benefit, i) => {
                const Icon = icons[i % icons.length]
                return (
                  <FadeIn key={i} delay={i * 0.08}>
                    <div className="flex gap-4 items-start bg-white rounded-xl p-4 border border-border/30 hover:shadow-md hover:shadow-black/[0.04] transition-all duration-300">
                      <div className="w-9 h-9 rounded-lg bg-forest/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={16} className="text-forest" />
                      </div>
                      <p className="text-sm text-foreground font-editorial leading-relaxed pt-1.5">
                        {benefit}
                      </p>
                    </div>
                  </FadeIn>
                )
              })}
            </div>
          </div>

          {/* Features Visual */}
          <FadeIn delay={0.2}>
            <div className="bg-secondary/30 rounded-2xl p-8 sm:p-10">
              <h3 className="text-base font-semibold text-foreground mb-6">What&apos;s Included</h3>
              <div className="grid grid-cols-2 gap-3">
                {service.features.map((feature, i) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-center gap-2.5 bg-white rounded-xl px-4 py-3 border border-border/30"
                  >
                    <div className="w-2 h-2 rounded-full bg-forest shrink-0" />
                    <span className="text-sm text-foreground font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Trust Note */}
              <div className="mt-8 flex items-start gap-3 p-4 bg-white rounded-xl border border-border/30">
                <Shield size={18} className="text-forest shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Satisfaction Guaranteed</p>
                  <p className="text-xs text-muted-foreground mt-0.5 font-editorial leading-relaxed">
                    Every project is backed by our 5-year warranty and commitment to your complete satisfaction.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function FAQSection({ service }: { service: ServiceData }) {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-10 sm:mb-14">
            <span className="font-eyebrow text-forest mb-3 block">FAQ</span>
            <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-display text-foreground text-balance">
              Common Questions
            </h2>
            <p className="text-sm text-muted-foreground font-editorial mt-3 max-w-xl mx-auto px-2">
              Answers to the most frequently asked questions about our {service.title.toLowerCase()} services.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-border/40 shadow-sm overflow-hidden">
            <Accordion type="single" collapsible className="w-full">
              {service.faq.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="px-5 sm:px-7 border-b border-border/30 last:border-b-0"
                >
                  <AccordionTrigger className="text-sm sm:text-[15px] font-semibold text-foreground hover:no-underline py-5 text-left">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground font-editorial leading-relaxed pr-8">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-16 sm:py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative bg-forest rounded-2xl sm:rounded-3xl overflow-hidden p-8 sm:p-12 md:p-16 text-center">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <span className="font-eyebrow text-forest-light/80 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-white/80">
                Get Started Today
              </span>

              <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-display text-white mt-5 mb-4 text-balance">
                Ready to Transform Your Outdoor Space?
              </h2>
              <p className="text-sm sm:text-base text-white/70 font-editorial leading-relaxed max-w-lg mx-auto mb-8">
                Get a free, no-obligation estimate for your project. Our team will visit your property, discuss your vision, and provide a detailed proposal.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-forest hover:bg-white/90 rounded-full px-8 h-12 text-sm font-semibold transition-all duration-300 hover:shadow-lg w-full sm:w-auto"
                >
                  <Link href="/#planner">Get Free Estimate</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 h-12 text-sm font-medium transition-all duration-300 w-full sm:w-auto"
                >
                  <a href="tel:+15551234567" className="flex items-center justify-center gap-2">
                    <Phone size={16} />
                    (555) 123-4567
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function OtherServicesSection({ otherServices }: { otherServices: ServiceData[] }) {
  return (
    <section className="py-16 sm:py-20 md:py-24 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-10 sm:mb-14">
            <span className="font-eyebrow text-forest mb-3 block">Explore More</span>
            <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-display text-foreground text-balance">
              Other Services
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {otherServices.slice(0, 6).map((s, i) => (
            <FadeIn key={s.slug} delay={i * 0.08}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex items-center gap-4 bg-white rounded-xl p-4 border border-border/40 hover:shadow-lg hover:shadow-black/[0.06] transition-all duration-500"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-foreground truncate group-hover:text-forest transition-colors duration-200">
                    {s.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-editorial mt-1 line-clamp-2 leading-relaxed">
                    {s.shortDescription}
                  </p>
                </div>
                <ChevronRight
                  size={16}
                  className="text-muted-foreground shrink-0 group-hover:text-forest group-hover:translate-x-0.5 transition-all duration-200"
                />
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="text-center mt-8">
            <Button
              asChild
              variant="outline"
              className="rounded-full px-6 h-11 text-sm font-medium"
            >
              <Link href="/#services">View All Services</Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export function ServicePageClient({
  service,
  otherServices,
}: {
  service: ServiceData
  otherServices: ServiceData[]
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection service={service} />
        <DescriptionSection service={service} />
        <ProcessSection service={service} />
        <BenefitsSection service={service} />
        <FAQSection service={service} />
        <CTASection />
        <OtherServicesSection otherServices={otherServices} />
      </main>
      <Footer />
    </div>
  )
}
