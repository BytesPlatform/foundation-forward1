import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Award, Users, TrendingUp } from "lucide-react";
import teamImage from "@/assets/team-collaboration.jpg";

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "OSHA-certified protocols and rigorous safety standards on every job site to protect our team and clients.",
  },
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description: "Premium materials, skilled trades, and attention to detail in every aspect of construction.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "Collaborative approach with transparent communication throughout your project journey.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description: "Staying current with industry innovations, sustainable practices, and modern techniques.",
  },
];

const team = [
  {
    name: "James Anderson",
    role: "Founder & CEO",
    description: "25+ years in construction management and commercial development",
  },
  {
    name: "Maria Rodriguez",
    role: "VP of Operations",
    description: "Expert in project scheduling, budgeting, and quality control",
  },
  {
    name: "David Chen",
    role: "Chief Architect",
    description: "Licensed architect specializing in sustainable design solutions",
  },
];

const milestones = [
  { year: "2013", event: "Company founded with residential focus" },
  { year: "2015", event: "Expanded into commercial construction" },
  { year: "2018", event: "Achieved LEED certification capabilities" },
  { year: "2020", event: "Launched industrial division" },
  { year: "2023", event: "Completed 500+ successful projects" },
];

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            About HAC Construction
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Building excellence, integrity, and lasting relationships since 2013
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  HAC Construction LLC was founded in 2013 with a simple mission: deliver
                  exceptional construction services built on quality, integrity, and client
                  satisfaction. What started as a small residential construction company has
                  grown into a full-service general contractor serving the entire region.
                </p>
                <p>
                  Over the past decade, we've built our reputation project by project,
                  earning the trust of homeowners, businesses, and developers. Our success
                  is measured not just in structures built, but in relationships forged and
                  communities strengthened.
                </p>
                <p>
                  Today, we're proud to lead a team of skilled professionals dedicated to
                  turning visions into reality. From custom homes to commercial complexes,
                  every project receives our full commitment to excellence.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src={teamImage}
                alt="HAC Construction team"
                className="h-full w-full rounded-lg object-cover shadow-elevated"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Our Core Values
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              The principles that guide every decision and action we take
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="text-center transition-all hover:shadow-elevated">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-accent/10">
                    <value.icon className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Our Journey</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Key milestones in our company's growth and evolution
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold">
                      {milestone.year.slice(-2)}
                    </div>
                    {index !== milestones.length - 1 && (
                      <div className="mt-2 h-full w-0.5 bg-border" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="mb-1 text-xl font-semibold">{milestone.year}</h3>
                    <p className="text-base text-muted-foreground">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="border-t bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Leadership Team
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              The experienced professionals guiding our company forward
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <Card key={index} className="text-center transition-all hover:shadow-elevated">
                <CardHeader>
                  <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="text-3xl font-bold text-accent">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-base font-medium text-accent">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Join Our Growing List of Satisfied Clients
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
            Experience the HAC Construction difference on your next project.
          </p>
        </div>
      </section>
    </div>
  );
}
