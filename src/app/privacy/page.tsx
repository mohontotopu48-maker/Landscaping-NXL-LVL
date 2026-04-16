import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy — NXT LVL Landscape',
  description: 'Privacy Policy for NXT LVL Landscape hardscaping and landscape design services.',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="bg-primary py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-display text-primary-foreground mb-3">Privacy Policy</h1>
          <p className="text-sm text-primary-foreground/60 font-editorial">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="prose prose-sm sm:prose-base max-w-none space-y-8 text-muted-foreground font-editorial leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">1. Information We Collect</h2>
              <p className="mb-3">
                At NXT LVL Landscape, we respect your privacy and are committed to protecting your personal information. When you use our website or request services, we may collect:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li><strong className="text-foreground">Contact Information:</strong> Name, email address, phone number, and physical address when you submit a form or request an estimate.</li>
                <li><strong className="text-foreground">Project Details:</strong> Information about your landscaping needs, property details, and project preferences.</li>
                <li><strong className="text-foreground">Usage Data:</strong> We may collect anonymized data about how you interact with our website, including pages visited and time spent.</li>
                <li><strong className="text-foreground">Communication Records:</strong> Records of any communications between you and our team.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">2. How We Use Your Information</h2>
              <p className="mb-3">We use the information we collect to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>Respond to your inquiries and provide free estimates</li>
                <li>Schedule consultations and project planning</li>
                <li>Deliver and manage landscaping services</li>
                <li>Send project updates and important notifications</li>
                <li>Improve our website and customer experience</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">3. Information Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your information only with:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm mt-3">
                <li><strong className="text-foreground">Service Providers:</strong> Trusted partners who assist us in operating our business (e.g., payment processors).</li>
                <li><strong className="text-foreground">Legal Requirements:</strong> When required by law or to protect our legal rights.</li>
                <li><strong className="text-foreground">With Your Consent:</strong> When you have given us explicit permission to share your information.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">5. Cookies</h2>
              <p>
                Our website may use cookies and similar technologies to enhance your browsing experience. You can control cookie settings through your browser preferences. Disabling cookies may affect some features of our website.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">6. Your Rights</h2>
              <p className="mb-3">You have the right to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt out of marketing communications at any time</li>
                <li>Request a copy of your data in a portable format</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">7. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those external sites. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">8. Children&apos;s Privacy</h2>
              <p>
                Our services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">9. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy on this page with a revised &quot;Last updated&quot; date.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground font-display mb-3">10. Contact Us</h2>
              <p className="mb-3">If you have any questions about this Privacy Policy, please contact us:</p>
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
