import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, ArrowRight, Car, FileText, Scale } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      id: "rto",
      name: "RTO Services",
      description: "Get assistance with driving licenses, vehicle registration, and other RTO-related services.",
      icon: Car,
      available: true,
      href: "/chat/rto",
    },
    {
      id: "legal",
      name: "Legal Services",
      description: "Get legal guidance and assistance with understanding laws, regulations, and legal procedures.",
      icon: Scale,
      available: true,
      href: "/chat/legal",
    },
    {
      id: "passport",
      name: "Passport Services",
      description: "Apply for new passports, renewals, and address changes with guided assistance.",
      icon: FileText,
      available: true,
      href: "/chat/passport",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-accent" />
            <span className="text-xl font-bold">Code Blooded</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-sm font-medium">
              Services
            </Link>
            <Link href="/chat" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Chat
            </Link>
          </nav>
          <Link href="/chat">
            <Button>Try Assistant</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Government Services</h1>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Access various government services with AI-powered guidance. Our assistants help you understand requirements
            and navigate processes efficiently.
          </p>
        </div>

        {/* Services Grid */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className={`p-6 border-border/50 transition-all ${
                  service.available ? "hover:border-accent/50 hover:shadow-lg cursor-pointer" : "opacity-60"
                }`}
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                        service.available ? "bg-accent/10" : "bg-muted"
                      }`}
                    >
                      <Icon className={`h-6 w-6 ${service.available ? "text-accent" : "text-muted-foreground"}`} />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                  <p className="text-muted-foreground mb-4 flex-grow leading-relaxed">{service.description}</p>

                  {service.available ? (
                    <Link href={service.href} className="mt-auto">
                      <Button className="w-full" variant="default">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  ) : (
                    <Button className="w-full mt-auto bg-transparent" variant="outline" disabled>
                      Coming Soon
                    </Button>
                  )}
                </div>
              </Card>
            )
          })}
        </div>

        {/* Info Section */}
        <div className="max-w-3xl mx-auto mt-16 text-center">
          <Card className="p-8 bg-accent/5 border-accent/20">
            <h2 className="text-2xl font-bold mb-3">Need Help?</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our AI assistant is available 24/7 to answer your questions and guide you through any government service
              process.
            </p>
            <Link href="/chat">
              <Button size="lg">
                Chat with Assistant
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" />
              <span className="font-semibold">Code Blooded</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Team Code Blooded. Making government services accessible.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
