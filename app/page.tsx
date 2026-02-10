import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import Solutions from "@/components/Solutions"
import Process from "@/components/Process"
import FAQ from "@/components/FAQ"
import ContactForm from "@/components/ContactForm"
import Footer from "@/components/Footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Solutions />
        <Process />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
