import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { services, getServiceBySlug, getAllServiceSlugs } from '@/lib/services-data'
import { ServicePageClient } from './service-page-client'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return { title: 'Service Not Found' }

  return {
    title: `${service.title} | NXT LVL Landscape`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | NXT LVL Landscape`,
      description: service.shortDescription,
      images: [{ url: service.image, width: 1200, height: 630, alt: service.title }],
    },
  }
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const otherServices = services.filter((s) => s.slug !== slug)

  return <ServicePageClient service={service} otherServices={otherServices} />
}
