"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, TrendingUp, Users, Megaphone } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: Code,
    title: "Custom Software & Web Development",
    code: "62012",
    description: "Technical solutions built for performance and scalability",
    capabilities: [
      "Responsive websites & web applications",
      "Headless CMS implementations",
      "CRM systems & MVP development",
      "Admin panels & dashboards",
      "API integrations & third-party connections",
    ],
  },
  {
    icon: TrendingUp,
    title: "Performance Marketing Campaigns",
    code: "73110",
    description: "Data-driven advertising focused on measurable outcomes",
    capabilities: [
      "Search & shopping campaign management",
      "Landing page optimization",
      "A/B message testing",
      "Campaign performance analysis",
      "Multi-platform advertising coordination",
    ],
  },
  {
    icon: Users,
    title: "Content Operations & Social Media",
    code: "73120",
    description: "Systematic approach to content creation and channel management",
    capabilities: [
      "Content calendar planning & execution",
      "Social channel management",
      "Asset production workflows",
      "User-generated content coordination",
      "Brand consistency across platforms",
    ],
  },
  {
    icon: Megaphone,
    title: "Strategic Marketing & Public Relations",
    code: "70210",
    description: "Positioning and messaging frameworks for business growth",
    capabilities: [
      "Brand positioning & messaging architecture",
      "Go-to-market strategy development",
      "PR campaign planning & execution",
      "Marketing funnel optimization",
      "Growth strategy consulting",
    ],
  },
]

export default function Services() {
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
      id="services"
      className={`py-20 bg-muted/30 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">What we do, clearly scoped.</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our services are structured around official UK business activity codes, ensuring clear scope and
            professional accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={index}
                className={`bg-card border-border hover:shadow-lg transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="bg-accent/10 text-accent-foreground">
                      Code {service.code}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-balance">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground text-pretty">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.capabilities.map((capability, capIndex) => (
                      <li key={capIndex} className="flex items-start">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{capability}</span>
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
