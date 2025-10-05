import { type NextRequest, NextResponse } from "next/server"

const SERVICE_ENDPOINTS: Record<string, string> = {
  rto: "https://ttsdh3crzcdbzxbsxzlxe5yc.agents.do-ai.run",
  legal: "https://oh3ofnsplhnjfy2lw7bidtta.agents.do-ai.run",
  passport: "https://klwikald4rvuyuzvvxe3z34u.agents.do-ai.run",
}

const SERVICE_API_KEYS: Record<string, string> = {
  rto: process.env.AGENT_API_KEY || "",
  legal: process.env.LEGAL_API_KEY || "owE70VbXJ7cPOBdyPHhpqGbGLMFQHW1F",
  passport: process.env.PASSPORT_API_KEY || "lSiSUhdPDmqDpwH1YsvxGcMiuV9iyWQ7",
}

export async function POST(request: NextRequest, { params }: { params: { service: string } }) {
  try {
    const { service } = params
    const { message, history } = await request.json()

    const apiKey = SERVICE_API_KEYS[service]
    const endpoint = SERVICE_ENDPOINTS[service]

    if (!apiKey || !endpoint) {
      return NextResponse.json({ error: "Invalid service" }, { status: 400 })
    }

    const messages = [
      ...history.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      })),
      {
        role: "user",
        content: message,
      },
    ]

    const response = await fetch(`${endpoint}/api/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        messages,
        stream: false,
        include_functions_info: false,
        include_retrieval_info: false,
        include_guardrails_info: false,
      }),
    })

    if (!response.ok) {
      console.error("[v0] Chatbot API error:", response.status, response.statusText)
      throw new Error(`Chatbot API returned ${response.status}`)
    }

    const data = await response.json()

    const assistantMessage =
      data.choices?.[0]?.message?.content ||
      data.response ||
      data.message ||
      "I apologize, but I couldn't process that request."

    return NextResponse.json({
      message: assistantMessage,
    })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json(
      {
        error: "Failed to process message",
        message: "I'm having trouble connecting right now. Please try again in a moment.",
      },
      { status: 500 },
    )
  }
}
