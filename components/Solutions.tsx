"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, BarChart3, FileText, MessageSquare } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const solutions = [
  {
    icon: Globe,
    title: "Websites & CRM Systems",
    code: "62012",
    description: "Custom digital solutions tailored to business requirements",
    details: [
      "Technology-agnostic approach (WordPress, Headless CMS, Next.js, React)",
      "Integration with existing business systems",
      "Custom dashboards and reporting interfaces",
      "Scalable architecture for growing businesses",
    ],
  },
  {
    icon: BarChart3,
    title: "Performance Marketing Operations",
    code: "73110",
    description: "Systematic campaign management with focus on ROI optimization",
    details: [
      "Campaign setup and configuration",
      "Tracking implementation and data hygiene",
      "Regular reporting and performance analysis",
      "Cross-platform campaign coordination",
    ],
  },
  {
    icon: FileText,
    title: "Content & Social Media Management",
    code: "73120",
    description: "Structured approach to content creation and distribution",
    details: [
      "Content pillar development and strategy",
      "Asset specification and production workflows",
      "Publishing schedule management and automation",
      "Community management and response protocols",
    ],
  },
  {
    icon: MessageSquare,
    title: "Strategic Communications",
    code: "70210",
    description: "Messaging frameworks and growth strategy development",
    details: [
      "Brand narrative development",
      "Market positioning strategy",
      "Communication toolkit creation",
      "Press-ready asset preparation",
    ],
  },
]

export default function Solutions() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className={`py-20 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Solutions with technical depth.</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Deep-dive into our implementation approach across all service areas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => {
            const IconComponent = solution.icon
            return (
              <Card
                key={index}
                className={`bg-card border-border transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg text-balance">{solution.title}</CardTitle>
                      <div className="text-xs text-muted-foreground mt-1">({solution.code})</div>
                    </div>
                  </div>
                  <CardDescription className="text-muted-foreground text-pretty">
                    {solution.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {solution.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm text-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
