import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Home as HomeIcon, Building2, HardHat, CheckCircle2, Clock, Shield, Award } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";
import residentialImg from "@/assets/residential-project.jpg";
import commercialImg from "@/assets/commercial-project.jpg";
import industrialImg from "@/assets/industrial-project.jpg";

const services = [
  {
    icon: HomeIcon,
    title: "Residential Construction",
    description: "Custom homes, renovations, and additions built to your exact specifications.",
  },
  {
    icon: Building2,
    title: "Commercial Projects",
    description: "Office buildings, retail spaces, and commercial properties of all sizes.",
  },
  {
    icon: HardHat,
    title: "General Contracting",
    description: "Full-service project management from planning to completion.",
  },
];

const stats = [
  { label: "Licensed & Insured", icon: Shield },
  { label: "10+ Years Experience", icon: Award },
  { label: "On-Time Delivery", icon: Clock },
  { label: "Quality Guaranteed", icon: CheckCircle2 },
];

const projects = [
  {
    image: residentialImg,
    title: "Modern Family Home",
    location: "Suburban District",
    category: "Residential",
  },
  {
    image: commercialImg,
    title: "Downtown Office Complex",
    location: "City Center",
    category: "Commercial",
  },
  {
    image: industrialImg,
    title: "Industrial Warehouse",
    location: "Industrial Park",
    category: "Industrial",
  },
];

const testimonials = [
  {
    quote: "HAC Construction delivered our dream home on time and within budget. Their attention to detail is unmatched.",
    author: "John Smith",
    role: "Homeowner",
  },
  {
    quote: "Professional, reliable, and skilled. They transformed our commercial space beautifully.",
    author: "Sarah Johnson",
    role: "Business Owner",
  },
  {
    quote: "The best construction company we've worked with. Highly recommend for any project.",
    author: "Michael Brown",
    role: "Property Developer",
  },
];

const whyUs = [
  "OSHA-certified safety protocols on every job site",
  "Transparent pricing with no hidden fees",
  "Dedicated project manager for your build",
  "Premium materials from trusted suppliers",
  "Comprehensive warranties on all work",
  "Local team with deep community roots",
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden lg:min-h-[700px]">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Construction site"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-20 text-center text-primary-foreground">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-up">
            Building Quality From<br />Foundation To Finish
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg sm:text-xl text-primary-foreground/90 animate-fade-in-up">
            Full-service construction for residential, commercial, and industrial projects.
            Licensed, insured, and trusted for over a decade.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-fade-in">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
              <Link to="/contact">Request a Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary shadow-lg">
              <Link to="/projects">View Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-b bg-muted py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center justify-center gap-3">
                <stat.icon className="h-6 w-6 text-accent" />
                <span className="text-sm font-semibold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Our Services</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Comprehensive construction solutions tailored to your needs
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card key={index} className="group transition-all hover:shadow-elevated">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 transition-colors group-hover:bg-accent/20">
                    <service.icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/services" className="inline-flex items-center text-sm font-medium text-accent hover:underline">
                    Learn More →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A showcase of our recent work and successful completions
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Card key={index} className="group overflow-hidden transition-all hover:shadow-elevated">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <Badge className="absolute right-4 top-4 bg-accent text-accent-foreground">
                    {project.category}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <span className="text-sm">{project.location}</span>
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Why Choose HAC Construction?
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                We combine decades of experience with modern techniques to deliver exceptional
                results on every project. Our commitment to quality, safety, and customer
                satisfaction sets us apart.
              </p>
              <ul className="space-y-4">
                {whyUs.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-accent" />
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="Construction team"
                className="h-full w-full rounded-lg object-cover shadow-elevated"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Client Testimonials</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="transition-all hover:shadow-elevated">
                <CardHeader>
                  <CardDescription className="text-base italic">
                    "{testimonial.quote}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-90" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Build Your Vision?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
            Let's discuss your project and create something exceptional together.
            Get a free consultation and quote today.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
            <Link to="/contact">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
