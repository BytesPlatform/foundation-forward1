import { Home, Building2, HardHat, Wrench, PaintBucket, Hammer } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import residentialService from "@/assets/service-residential.jpg";
import commercialService from "@/assets/service-commercial.jpg";
import contractingService from "@/assets/service-contracting.jpg";
import renovationService from "@/assets/service-renovation.jpg";
import industrialService from "@/assets/service-industrial.jpg";
import specialtyService from "@/assets/service-specialty.jpg";

const services = [
  {
    id: "residential",
    icon: Home,
    image: residentialService,
    title: "Residential Construction",
    description: "Creating dream homes with precision and care",
    details: [
      "Custom home building from ground up",
      "Home additions and extensions",
      "Kitchen and bathroom remodeling",
      "Basement finishing and conversions",
      "Deck and patio construction",
      "Garage construction and conversions",
    ],
  },
  {
    id: "commercial",
    icon: Building2,
    image: commercialService,
    title: "Commercial Construction",
    description: "Building spaces where businesses thrive",
    details: [
      "Office building construction",
      "Retail space development",
      "Restaurant and hospitality construction",
      "Medical facility build-outs",
      "Warehouse and distribution centers",
      "Tenant improvements",
    ],
  },
  {
    id: "general-contracting",
    icon: HardHat,
    image: contractingService,
    title: "General Contracting",
    description: "Comprehensive project management and execution",
    details: [
      "Complete project planning and oversight",
      "Budget development and management",
      "Subcontractor coordination",
      "Quality control and inspections",
      "Timeline management",
      "Permit acquisition and compliance",
    ],
  },
  {
    id: "renovations",
    icon: Wrench,
    image: renovationService,
    title: "Renovations & Remodeling",
    description: "Transforming existing spaces into something extraordinary",
    details: [
      "Whole home renovations",
      "Historic building restoration",
      "Interior design implementation",
      "Structural modifications",
      "Energy efficiency upgrades",
      "Accessibility improvements",
    ],
  },
  {
    id: "industrial",
    icon: Hammer,
    image: industrialService,
    title: "Industrial Projects",
    description: "Heavy-duty construction for industrial applications",
    details: [
      "Manufacturing facility construction",
      "Industrial warehouse development",
      "Processing plant build-outs",
      "Equipment installation",
      "Site preparation and grading",
      "Utility infrastructure",
    ],
  },
  {
    id: "specialty",
    icon: PaintBucket,
    image: specialtyService,
    title: "Specialty Services",
    description: "Expert craftsmanship for unique requirements",
    details: [
      "Custom carpentry and millwork",
      "Concrete and masonry work",
      "Roofing installation and repair",
      "HVAC system installation",
      "Electrical and plumbing coordination",
      "Landscaping and hardscaping",
    ],
  },
];

const faqs = [
  {
    question: "What areas do you service?",
    answer: "We primarily serve the greater metropolitan area and surrounding counties within a 50-mile radius. For larger commercial or industrial projects, we can extend our service area. Contact us to discuss your specific location.",
  },
  {
    question: "Are you licensed and insured?",
    answer: "Yes, HAC Construction LLC is fully licensed, bonded, and insured. We carry comprehensive general liability insurance and workers' compensation coverage for all our employees and subcontractors.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Timeline varies based on project scope and complexity. Residential renovations typically take 2-6 months, custom home builds 6-12 months, and commercial projects 6-18 months. We provide detailed timelines during the consultation phase.",
  },
  {
    question: "Do you provide free estimates?",
    answer: "Yes, we offer free initial consultations and project estimates. After reviewing your plans and site, we'll provide a detailed quote outlining costs, timeline, and project scope.",
  },
  {
    question: "What is your payment structure?",
    answer: "We typically work on a milestone-based payment schedule: deposit upon contract signing, progress payments at key milestones, and final payment upon completion. Specific terms are outlined in your project contract.",
  },
  {
    question: "Do you handle permits and inspections?",
    answer: "Absolutely. We handle all necessary permits, scheduling inspections, and ensuring compliance with local building codes and regulations as part of our comprehensive project management.",
  },
];

export default function Services() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Our Expertise
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Comprehensive construction services delivered with precision, professionalism, and care
          </p>
        </div>
      </section>

      {/* Services Detail Sections */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-20"
              >
                <div className={`grid gap-8 lg:grid-cols-2 lg:gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-accent/10">
                      <service.icon className="h-8 w-8 text-accent" />
                    </div>
                    <h2 className="mb-4 text-3xl font-bold tracking-tight">
                      {service.title}
                    </h2>
                    <p className="mb-6 text-lg text-muted-foreground">
                      {service.description}
                    </p>
                    <ul className="space-y-3">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
                          <span className="text-base">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="aspect-square w-full overflow-hidden rounded-lg shadow-card">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Common questions about our services and processes
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Let's Build Something Great Together
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
            Ready to start your project? Contact us for a free consultation and quote.
          </p>
        </div>
      </section>
    </div>
  );
}
