import { NextResponse } from 'next/server'

const responses: Record<string, string> = {
  services: 'We offer a full range of premium hardscaping services including Pavers & Patios, Concrete Design, Retaining Walls, and Landscape Lighting. Each service is delivered with our signature craftsmanship and attention to detail. Would you like to learn more about a specific service?',
  pricing: 'Every project is unique, so we provide custom quotes based on your specific needs, property conditions, and material preferences. The best way to get accurate pricing is through a free on-site estimate. Would you like to schedule one?',
  estimate: 'We\'d love to provide you with a free estimate! You can fill out our estimate form on this page, call us at (657) 720-9054, or email nxtlvllandscape@gmail.com. An estimate typically takes 24-48 hours to prepare after our initial consultation.',
  pavers: 'Our paver services include driveways, patios, walkways, and pool decks. We work with premium natural stone and concrete pavers from trusted manufacturers. Each installation includes proper base preparation, edge restraints, and joint stabilization for lasting beauty.',
  concrete: 'Our concrete services include stamped concrete, colored concrete, stained concrete, and traditional poured concrete for driveways, patios, walkways, and foundations. We use premium materials with proper reinforcement and curing for maximum durability.',
  retaining: 'Our retaining wall services include segmental block walls, natural stone walls, terraced gardens, and seat walls. Each wall is engineered for proper drainage and structural integrity while creating beautiful, functional outdoor spaces.',
  lighting: 'Our landscape lighting services include path lights, up-lighting, deck lights, security lighting, and ambient landscape illumination. We design lighting systems that highlight your property\'s best features while providing safety and ambiance.',
  warranty: 'We stand behind our work with a comprehensive warranty. Specific warranty terms are detailed in your project agreement. We also offer follow-up maintenance services to keep your outdoor space looking its best for years to come.',
  process: 'Our process is simple: 1) Free Consultation — we discuss your vision, 2) Custom Design — detailed plans and material selections, 3) Expert Build — precision craftsmanship, 4) Enjoy — your transformed outdoor space. The entire process typically takes 1-4 weeks depending on project scope.',
  contact: 'You can reach us by phone at (657) 720-9054, email at nxtlvllandscape@gmail.com, or fill out the contact form on our website. We typically respond within 24 hours during business days.',
  area: 'We serve the Greater Metro Area and surrounding communities. If you\'re unsure whether we cover your area, please contact us — we\'re happy to discuss your location and project needs.',
  financing: 'We offer flexible financing options to help make your dream outdoor space a reality. Contact us to learn about our current financing plans and how we can work within your budget.',
  hours: 'Our office hours are Monday through Friday, 8:00 AM to 6:00 PM, and Saturday 9:00 AM to 2:00 PM. You can reach us by phone or email during these hours, or submit a request online anytime.',
}

function getResponse(message: string): string {
  const lower = message.toLowerCase()

  for (const [key, response] of Object.entries(responses)) {
    if (lower.includes(key)) {
      return response
    }
  }

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Welcome to NXT LVL Landscape! 👋 We\'re here to help with your outdoor living project. You can ask us about our services, pricing, the estimate process, or anything else. How can we assist you today?'
  }

  if (lower.includes('thank')) {
    return 'You\'re welcome! If you have any other questions about our landscaping services, don\'t hesitate to ask. We\'re here to help create your perfect outdoor space!'
  }

  if (lower.includes('cost') || lower.includes('price') || lower.includes('how much') || lower.includes('budget')) {
    return responses.pricing
  }

  if (lower.includes('time') || lower.includes('how long') || lower.includes('timeline') || lower.includes('schedule')) {
    return responses.process
  }

  if (lower.includes('material') || lower.includes('stone') || lower.includes('brick')) {
    return 'We use only premium materials from trusted manufacturers. Our selection includes natural stone, concrete pavers, stamped concrete options, and LED lighting systems. During your consultation, we\'ll help you choose the perfect materials for your project and budget.'
  }

  if (lower.includes('review') || lower.includes('rating') || lower.includes('referral')) {
    return 'We\'re proud of our 5-star reputation! Our clients consistently rate us highly for quality craftsmanship, clear communication, and on-time project delivery. We\'d be happy to share references from past projects similar to yours.'
  }

  return 'Thanks for your question! I can help with information about our services (pavers, concrete, retaining walls, lighting), the estimate process, pricing, warranties, project timelines, and more. What would you like to know? You can also get a free estimate by calling (657) 720-9054.'
}

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    const response = getResponse(message)

    return NextResponse.json({ response })
  } catch {
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}
