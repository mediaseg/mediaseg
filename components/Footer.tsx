"use client"

import { useEffect, useRef, useState } from "react"

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (footerRef.current) {
      observer.observe(footerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer
      ref={footerRef}
      className={`bg-card border-t border-border transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Statement */}
          <div
            className={`space-y-4 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="text-xl font-bold">MEDIASEG</h3>
            <p className="text-sm text-muted-foreground text-pretty">
              Software, performance marketing, and media services integrated for systematic business growth.
            </p>
          </div>

          {/* Navigation Links */}
          <div
            className={`space-y-4 transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h4 className="font-semibold">Navigation</h4>
            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => scrollToSection("services")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("solutions")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Solutions
              </button>
              <button
                onClick={() => scrollToSection("process")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Process
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Legal Links */}
          <div
            className={`space-y-4 transition-all duration-1000 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h4 className="font-semibold">Legal</h4>
            <nav className="flex flex-col space-y-2">
              <a href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
            </nav>
          </div>
        </div>

        <div
          className={`border-t border-border mt-8 pt-8 transition-all duration-1000 delay-800 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs text-muted-foreground text-center">
            © MEDIASEG. MEDIASEG LTD, registered in England & Wales, Company No. 16664249.
          </p>
        </div>
      </div>
    </footer>
  )
}
