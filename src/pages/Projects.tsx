import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import residentialImg from "@/assets/residential-project.jpg";
import commercialImg from "@/assets/commercial-project.jpg";
import industrialImg from "@/assets/industrial-project.jpg";

type Category = "All" | "Residential" | "Commercial" | "Industrial";

const projects = [
  {
    id: 1,
    image: residentialImg,
    title: "Modern Family Home",
    location: "Suburban District",
    category: "Residential" as const,
    description: "4,500 sq ft custom home with sustainable materials",
  },
  {
    id: 2,
    image: commercialImg,
    title: "Downtown Office Complex",
    location: "City Center",
    category: "Commercial" as const,
    description: "12-story mixed-use development with retail space",
  },
  {
    id: 3,
    image: industrialImg,
    title: "Industrial Warehouse",
    location: "Industrial Park",
    category: "Industrial" as const,
    description: "75,000 sq ft distribution center with loading docks",
  },
  {
    id: 4,
    image: residentialImg,
    title: "Lakeside Villa",
    location: "Waterfront Area",
    category: "Residential" as const,
    description: "Luxury 6-bedroom estate with dock and boathouse",
  },
  {
    id: 5,
    image: commercialImg,
    title: "Medical Office Building",
    location: "Healthcare District",
    category: "Commercial" as const,
    description: "3-story medical facility with specialty clinics",
  },
  {
    id: 6,
    image: industrialImg,
    title: "Manufacturing Facility",
    location: "Industrial Zone",
    category: "Industrial" as const,
    description: "State-of-the-art production plant with clean rooms",
  },
  {
    id: 7,
    image: residentialImg,
    title: "Historic Home Restoration",
    location: "Old Town",
    category: "Residential" as const,
    description: "Complete renovation preserving original character",
  },
  {
    id: 8,
    image: commercialImg,
    title: "Retail Shopping Center",
    location: "Commercial District",
    category: "Commercial" as const,
    description: "45,000 sq ft retail complex with parking structure",
  },
  {
    id: 9,
    image: industrialImg,
    title: "Cold Storage Facility",
    location: "Logistics Hub",
    category: "Industrial" as const,
    description: "Temperature-controlled warehouse with automation",
  },
];

const categories: Category[] = ["All", "Residential", "Commercial", "Industrial"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Our Portfolio
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Explore our diverse range of successfully completed projects across residential,
            commercial, and industrial sectors
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="border-b py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className={
                  selectedCategory === category
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : ""
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="group overflow-hidden transition-all hover:shadow-elevated"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <Badge className="absolute right-4 top-4 bg-accent text-accent-foreground">
                    {project.category}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {project.location}
                    </p>
                    <p className="text-sm">{project.description}</p>
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Let's Make Your Project a Reality
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
            Inspired by our work? Contact us to discuss how we can bring your vision to life.
          </p>
        </div>
      </section>
    </div>
  );
}
