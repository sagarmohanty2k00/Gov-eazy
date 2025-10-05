"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Building2, User, Loader2 } from "lucide-react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface ChatInterfaceProps {
  service: string
}

export function ChatInterface({ service }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! How can I help you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch(`/api/chat/${service}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage.content,
          history: messages,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response")
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message || "I apologize, but I encountered an error. Please try again.",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("[v0] Error sending message:", error)

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } finally {
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="border-b bg-card px-4 py-5 shadow-sm sm:px-6">
        <div className="mx-auto flex max-w-4xl items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-md">
            <Building2 className="h-6 w-6 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h1 className="text-balance text-xl font-semibold tracking-tight text-card-foreground">
              Government Office Assistant
            </h1>
            <p className="text-pretty text-sm text-muted-foreground">Available 24/7 to help with your needs</p>
          </div>
        </div>
      </header>

      <ScrollArea className="flex-1 px-4 py-8 sm:px-6" ref={scrollAreaRef}>
        <div className="mx-auto max-w-4xl space-y-8">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message-enter flex gap-4 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              <Avatar className="h-9 w-9 shrink-0 shadow-sm">
                <AvatarFallback
                  className={
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }
                >
                  {message.role === "user" ? <User className="h-5 w-5" /> : <Building2 className="h-5 w-5" />}
                </AvatarFallback>
              </Avatar>

              <div
                className={`flex max-w-[85%] flex-col gap-2 ${message.role === "user" ? "items-end" : "items-start"}`}
              >
                <Card
                  className={`shadow-md transition-shadow hover:shadow-lg ${
                    message.role === "user"
                      ? "rounded-2xl rounded-tr-sm bg-user-message px-5 py-3.5 text-user-message-foreground"
                      : "rounded-2xl rounded-tl-sm bg-assistant-message px-5 py-3.5 text-assistant-message-foreground"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <div className="markdown-content text-sm leading-relaxed">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-pretty text-sm leading-relaxed">{message.content}</p>
                  )}
                </Card>
                <span className="px-2 text-xs text-muted-foreground">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message-enter flex gap-4">
              <Avatar className="h-9 w-9 shrink-0 shadow-sm">
                <AvatarFallback className="bg-secondary text-secondary-foreground">
                  <Building2 className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <Card className="rounded-2xl rounded-tl-sm bg-assistant-message px-5 py-3.5 shadow-md">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-assistant-message-foreground" />
                  <span className="text-sm text-assistant-message-foreground">Typing...</span>
                </div>
              </Card>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="border-t bg-card px-4 py-5 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="flex gap-3">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              disabled={isLoading}
              className="flex-1 rounded-xl border-2 px-4 py-6 text-sm shadow-sm transition-all focus-visible:border-primary focus-visible:shadow-md"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              size="icon"
              className="h-auto shrink-0 rounded-xl px-5 shadow-md transition-all hover:shadow-lg disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              <span className="sr-only">Send message</span>
            </Button>
          </div>
          <p className="mt-3 text-balance text-center text-xs leading-relaxed text-muted-foreground">
            This assistant can help with applications, documents, and general inquiries
          </p>
        </div>
      </div>
    </div>
  )
}
