"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Mail, Play } from "lucide-react"
import { useState, useEffect } from "react"

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {/* Animated gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 right-[15%] w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/3 right-[20%] w-48 h-48 bg-secondary/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>

        {/* Floating geometric elements */}
        <div className="absolute top-1/4 left-[5%] w-4 h-4 bg-primary/30 rotate-45 animate-bounce delay-300"></div>
        <div className="absolute top-1/2 right-[8%] w-3 h-3 bg-accent/40 rounded-full animate-bounce delay-700"></div>
        <div className="absolute bottom-1/3 left-[15%] w-2 h-8 bg-secondary/20 animate-bounce delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div
            className={`inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-3"></div>
            <span> Enterprise-Grade Solutions</span>
          </div>

          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-bold text-balance mb-8 leading-[1.1] tracking-tight transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            Software, performance marketing, and media—
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient-x">
              built to work together.
            </span>
          </h1>

          <p
            className={`text-xl sm:text-2xl text-muted-foreground text-pretty mb-12 max-w-3xl mx-auto leading-relaxed font-light transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            We integrate technical execution with strategic marketing to deliver
            <span className="text-foreground font-medium"> systematic digital growth</span> for your business.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Button
              size="lg"
              onClick={scrollToContact}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
            >
              Book a discovery call
              <ArrowRight
                className={`ml-3 h-5 w-5 transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
              />
            </Button>

            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-2 border-border hover:bg-accent/10 hover:border-primary/30 px-10 py-4 text-lg bg-transparent rounded-xl transition-all duration-300 group"
            >
              <a href="mailto:info@mediaseg.space" className="flex items-center">
                <Mail className="mr-3 h-5 w-5 group-hover:text-primary transition-colors" />
                Email us directly
              </a>
            </Button>
          </div>

          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground transition-all duration-1000 delay-800 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Available for new projects</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-border"></div>
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4" />
              <span>Response within 24 hours</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-border"></div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-primary">SIC:</span>
              <span>62012, 73110, 60200</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
