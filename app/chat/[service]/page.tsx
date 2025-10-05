import { ChatInterface } from "@/components/chat-interface"
import Link from "next/link"
import { Shield, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"

const serviceNames: Record<string, string> = {
  rto: "RTO Services",
  legal: "Legal Services",
  passport: "Passport Services",
}

export default function ServiceChatPage({ params }: { params: { service: string } }) {
  const serviceName = serviceNames[params.service]

  if (!serviceName) {
    notFound()
  }

  return (
    <main className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-accent" />
            <span className="text-xl font-bold">Code Blooded</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">{serviceName}</span>
            <Link href="/services">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Services
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <ChatInterface service={params.service} />
    </main>
  )
}
