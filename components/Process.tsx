"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, PenTool, Rocket, BarChart } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const processSteps = [
  {
    icon: Search,
    title: "Discover",
    description: "Requirements gathering, technical audit, goal alignment",
    details:
      "We start by understanding your business objectives, current technical setup, and specific requirements to ensure our approach aligns with your goals.",
  },
  {
    icon: PenTool,
    title: "Plan",
    description: "Strategy development, technical specification, timeline creation",
    details:
      "Based on our discovery phase, we develop a comprehensive strategy with detailed technical specifications and realistic timelines for delivery.",
  },
  {
    icon: Rocket,
    title: "Build/Execute",
    description: "Implementation, campaign launch, content production",
    details:
      "Our team executes the planned strategy, whether that's building software, launching campaigns, or producing content, with regular progress updates.",
  },
  {
    icon: BarChart,
    title: "Measure/Optimize",
    description: "Performance analysis, iteration, continuous improvement",
    details:
      "We continuously monitor performance, analyze results, and make data-driven optimizations to ensure ongoing success and growth.",
  },
]

const engagementModels = [
  {
    title: "Fixed Scope",
    description: "Defined brief → specific deliverables → agreed timeline",
    ideal: "Perfect for projects with clear requirements and defined outcomes",
  },
  {
    title: "Ongoing Retainer",
    description: "Monthly commitment for continuous optimization and management",
    ideal: "Ideal for ongoing marketing campaigns and system maintenance",
  },
  {
    title: "Time & Materials",
    description: "Flexible approach for exploration, R&D, and complex integrations",
    ideal: "Best for projects requiring discovery and iterative development",
  },
]

export default function Process() {
  const [isVisible, setIsVisible] = useState(false)
  const [isEngagementVisible, setIsEngagementVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const engagementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const engagementObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsEngagementVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    if (engagementRef.current) {
      engagementObserver.observe(engagementRef.current)
    }

    return () => {
      observer.disconnect()
      engagementObserver.disconnect()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="process"
      className={`py-20 bg-muted/30 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Process Framework */}
        <div
          className={`text-center mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Our 4-stage methodology.</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            A systematic approach to project delivery with clear deliverables at each stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <Card
                key={index}
                className={`bg-card border-border text-center transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                <CardHeader>
                  <div className="mx-auto p-3 bg-primary/10 rounded-lg w-fit mb-4">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground text-pretty">
                    {step.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground text-pretty">{step.details}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Engagement Models */}
        <div
          ref={engagementRef}
          className={`text-center mb-12 transition-all duration-1000 ${
            isEngagementVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-balance mb-4">Flexible engagement models.</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Three approaches to project delivery, tailored to your specific needs and requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {engagementModels.map((model, index) => (
            <Card
              key={index}
              className={`bg-card border-border transition-all duration-1000 ${
                isEngagementVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <CardHeader>
                <CardTitle className="text-lg text-balance">{model.title}</CardTitle>
                <CardDescription className="text-muted-foreground text-pretty">{model.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground text-pretty">{model.ideal}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
