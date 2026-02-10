import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service - MEDIASEG",
  description: "Terms of Service for MEDIASEG services and website usage.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>

          <div className="prose prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using MEDIASEG services, you accept and agree to be bound by the terms and provision of
                this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Services</h2>
              <p className="text-muted-foreground">
                MEDIASEG LTD provides software development, performance marketing, media management, and strategic
                communications services as outlined in our service agreements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. Payment Terms</h2>
              <p className="text-muted-foreground">
                Payment terms are specified in individual service agreements. Generally, fixed-scope projects require
                50% upfront payment with the remainder due upon completion.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Intellectual Property</h2>
              <p className="text-muted-foreground">
                Upon full payment, clients retain ownership of all custom-developed software, content, and creative
                assets. Third-party tools and platforms remain under their respective licensing terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                MEDIASEG LTD's liability is limited to the amount paid for services. We are not liable for indirect,
                incidental, or consequential damages.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these terms, contact us at info@mediaseg.space or +48 503 918 570.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
            <p className="text-sm text-muted-foreground mt-2">
              MEDIASEG LTD, registered in England & Wales, Company No. 16664249
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
