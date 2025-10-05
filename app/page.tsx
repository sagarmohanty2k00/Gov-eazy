import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Shield, Users, Zap } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-accent" />
            <span className="text-xl font-bold">Gov-Eazy</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Services
            </Link>
            <Link href="/chat" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Chat
            </Link>
          </nav>
          <Link href="/services">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-5xl mx-auto text-center fade-in">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xl font-large border border-accent/20">
            Team Code Blooded
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            Simplifying Government Services for Every Citizen
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty leading-relaxed">
            Reducing the hurdles faced by common citizens when visiting government offices. Access services efficiently
            with clear guidance on requirements and processes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/services">
              <Button size="lg" className="text-base px-8">
                Explore Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/chat">
              <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
                Try Assistant
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="border-t border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Our Mission</h2>
            <p className="text-lg text-muted-foreground text-center mb-12 leading-relaxed">
              Our website facilitates citizens to access government services efficiently by making them aware of the
              requirements and aligning them with necessary processes as per the acts defined by the Government.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card className="p-6 bg-card border-border/50 hover:border-accent/50 transition-colors">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Transparent Process</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Clear guidance on all requirements and procedures for government services.
                </p>
              </Card>

              <Card className="p-6 bg-card border-border/50 hover:border-accent/50 transition-colors">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast & Efficient</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Save time with our AI-powered assistant that guides you through each step.
                </p>
              </Card>

              <Card className="p-6 bg-card border-border/50 hover:border-accent/50 transition-colors">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Citizen-Focused</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Designed to reduce hurdles and make government services accessible to all.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Explore our services and let our AI assistant guide you through the process.
            </p>
            <Link href="/services">
              <Button size="lg" className="text-base px-8">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30">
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
