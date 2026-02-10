"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useEffect, useRef, useState } from "react"

const faqs = [
  {
    question: "What are typical project timelines?",
    answer:
      "Project timelines vary based on scope and complexity. Simple websites typically take 2-4 weeks, while complex CRM systems or comprehensive marketing campaigns may require 6-12 weeks. We provide detailed timelines during the planning phase after understanding your specific requirements.",
  },
  {
    question: "Which technologies do you recommend?",
    answer:
      "We take a technology-agnostic approach, selecting the best tools for your specific needs. For websites, we often recommend Next.js, WordPress, or headless CMS solutions. For marketing, we use platforms like Google Ads, Facebook Ads Manager, and various analytics tools. Our recommendations are always based on your business requirements, not our preferences.",
  },
  {
    question: "How often do you provide reporting and updates?",
    answer:
      "Reporting frequency depends on the engagement model. For ongoing retainers, we provide weekly progress updates and monthly comprehensive reports. Fixed-scope projects include milestone reports and a final delivery report. All clients have access to real-time dashboards where applicable.",
  },
  {
    question: "Who owns the intellectual property and content?",
    answer:
      "You retain full ownership of all custom-developed software, content, and creative assets. We provide complete source code, content files, and documentation upon project completion. Any third-party tools or platforms remain under their respective licensing terms.",
  },
  {
    question: "How do you handle content collaboration?",
    answer:
      "We use collaborative tools like shared documents, project management platforms, and content approval workflows. You'll have review stages built into the process, and we can adapt to your existing tools and approval processes. Clear communication protocols are established at project start.",
  },
  {
    question: "What are your data privacy and security measures?",
    answer:
      "We follow GDPR compliance standards and implement industry-standard security practices. All data is encrypted in transit and at rest, access is limited on a need-to-know basis, and we can sign additional NDAs or security agreements as required. Regular security audits are part of our process.",
  },
  {
    question: "What are your contract terms and cancellation policies?",
    answer:
      "Fixed-scope projects typically require 50% upfront with the remainder on completion. Retainer agreements are month-to-month with 30 days notice for cancellation. Time & materials projects are billed monthly. All terms are clearly outlined in our service agreements before work begins.",
  },
  {
    question: "How do you manage communication and project updates?",
    answer:
      "We assign a dedicated project manager for each engagement and use tools like Slack, email, and video calls for regular communication. You'll receive weekly progress updates, have access to project management dashboards, and can schedule calls as needed. Response times are typically within 24 hours during business days.",
  },
]

export default function FAQ() {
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
      id="faq"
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
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Frequently asked questions.</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Clear answers to common questions about our process, timelines, and working relationships.
          </p>
        </div>

        <div
          className={`max-w-3xl mx-auto transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-pretty">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
