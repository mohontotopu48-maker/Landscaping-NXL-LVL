import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service — NXT LVL Landscape',
  description: 'Terms and Conditions for NXT LVL Landscape hardscaping and landscape design services.',
}

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="bg-primary py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-display text-primary-foreground mb-3">Terms of Service</h1>
          <p className="text-sm text-primary-foreground/60 font-editorial">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="prose prose-sm sm:prose-base max-w-none space-y-8 text-muted-foreground font-editorial leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">1. Agreement to Terms</h2>
              <p>
                By accessing or using the NXT LVL Landscape website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">2. Services</h2>
              <p>
                NXT LVL Landscape provides professional hardscaping, landscape design, and outdoor living construction services including but not limited to paver installation, concrete work, retaining walls, landscape lighting, and outdoor kitchen construction. All services are subject to a signed contract and project agreement.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">3. Estimates & Proposals</h2>
              <p className="mb-3">
                Free estimates provided through our website or in-person consultations are:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>Non-binding estimates based on preliminary assessment</li>
                <li>Valid for 30 days from the date of issue</li>
                <li>Subject to change upon detailed site evaluation</li>
                <li>Final pricing requires a signed project agreement</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">4. Project Agreements</h2>
              <p className="mb-3">
                All projects require a signed agreement that includes:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>Scope of work and project specifications</li>
                <li>Total cost and payment schedule</li>
                <li>Project timeline and milestones</li>
                <li>Warranty terms and conditions</li>
                <li>Change order procedures</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">5. Payment Terms</h2>
              <p className="mb-3">
                Payment terms are specified in the project agreement and typically include:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>A deposit required before work begins</li>
                <li>Progress payments at specified project milestones</li>
                <li>Final payment upon project completion</li>
                <li>Accepted payment methods: check, credit card, bank transfer</li>
              </ul>
              <p className="mt-3">
                Failure to make timely payments may result in project delays or suspension of work.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">6. Warranty</h2>
              <p>
                NXT LVL Landscape provides a warranty on workmanship as specified in the project agreement. The warranty covers defects in materials and workmanship under normal use conditions. The warranty does not cover damage caused by misuse, negligence, natural disasters, or unauthorized modifications.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">7. Cancellation Policy</h2>
              <p className="mb-3">
                Project cancellation terms:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>Cancellation before work begins: Deposit may be partially refundable depending on costs incurred</li>
                <li>Cancellation during work: Customer is responsible for all work completed and materials ordered</li>
                <li>Change orders may be requested in writing and are subject to additional costs</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">8. Property Access</h2>
              <p>
                By engaging our services, you grant NXT LVL Landscape and its employees access to your property for the purpose of completing the agreed-upon work. We take reasonable care to protect your property but are not responsible for pre-existing conditions or damage to unmarked underground utilities.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">9. Website Use</h2>
              <p className="mb-3">
                When using our website, you agree not to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>Use the website for any unlawful purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Submit false or misleading information</li>
                <li>Reproduce, distribute, or modify website content without permission</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">10. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, NXT LVL Landscape shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services or website. Our total liability for any claim shall not exceed the amount paid by the customer for the specific service in question.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">11. Dispute Resolution</h2>
              <p>
                Any disputes arising from our services will first be addressed through good-faith negotiation between the parties. If a resolution cannot be reached, the dispute will be resolved through mediation or arbitration in accordance with applicable state laws.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">12. Changes to Terms</h2>
              <p>
                We reserve the right to modify these Terms of Service at any time. Changes will be effective when posted on this page. Continued use of our services after changes are posted constitutes acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">13. Contact Us</h2>
              <p className="mb-3">For questions about these Terms of Service, please contact us:</p>
              <div className="bg-secondary/50 rounded-xl p-5 text-sm space-y-1.5">
                <p><strong className="text-foreground">NXT LVL Landscape</strong></p>
                <p>Email: <a href="mailto:nxtlvllandscape@gmail.com" className="text-forest hover:underline">nxtlvllandscape@gmail.com</a></p>
                <p>Phone: <a href="tel:+16577209054" className="text-forest hover:underline">(657) 720-9054</a></p>
              </div>
            </section>
          </div>

          {/* Back Link */}
          <div className="mt-12 pt-8 border-t border-border/40">
            <Link href="/" className="text-sm text-forest hover:text-forest-light transition-colors font-medium">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
