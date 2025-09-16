"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Bot, X, Send, Loader2 } from "lucide-react"

// NOTE FOR THE USER:
// Make sure your .env.local file has these variables:
// NEXT_PUBLIC_N8N_WEBHOOK_URL=https://n8n.code2bai.com/webhook-test/6196fb0f-ccdd-4cb0-8c6d-049d6593c3b3
// NEXT_PUBLIC_API_KEY=your_public_api_key_here

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "¡Hola! Soy tu asistente virtual. Estoy aquí para ayudarte a ahorrar tiempo y dinero. ¿En qué puedo ayudarte hoy?",
      isBot: true,
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  // Effect to manage session ID
  useEffect(() => {
    let storedSessionId = localStorage.getItem("chat_session_id")
    if (!storedSessionId) {
      storedSessionId = crypto.randomUUID()
      localStorage.setItem("chat_session_id", storedSessionId)
    }
    setSessionId(storedSessionId)
  }, [])

  // Effect to scroll to the bottom of the chat
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const newMessage = {
      id: messages.length + 1,
      text: inputValue,
      isBot: false,
    }

    setMessages((prev) => [...prev, newMessage])
    setInputValue("")
    setIsLoading(true)

    const n8nWebhookUrl = `${process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL}?message=${encodeURIComponent(inputValue)}&session_id=${encodeURIComponent(sessionId || '')}`
    const apiKey = process.env.NEXT_PUBLIC_API_KEY

    // DEBUGGING: Check if the environment variables are loaded.
    console.log("N8N Webhook URL:", n8nWebhookUrl)
    console.log("API Key:", apiKey)

    if (!n8nWebhookUrl) {
        console.error("Missing n8n webhook URL or API key in .env.local")
        const errorResponse = {
            id: messages.length + 2,
            text: "Lo siento, el chatbot no está configurado correctamente. Faltan variables de entorno.",
            isBot: true,
        }
        setMessages((prev) => [...prev, errorResponse])
        setIsLoading(false)
        return
    }

    try {
      const response = await fetch(n8nWebhookUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `${apiKey}`,
        },
      })

      if (!response.ok) {
        throw new Error("Failed to get response from bot")
      }

      const data = await response.json()
      // Assuming n8n 'Respond to Webhook' node returns a JSON with a 'message' field.
      // e.g. { "message": "This is the bot's answer." }
      const botResponse = {
        id: messages.length + 2,
        text: data.message || "No he podido procesar tu mensaje.",
        isBot: true,
      }
      setMessages((prev) => [...prev, botResponse])
    } catch (error) {
      console.error("Chatbot error:", error)
      const errorResponse = {
        id: messages.length + 2,
        text: "Lo siento, estoy teniendo problemas para conectarme. Por favor, inténtalo de nuevo más tarde.",
        isBot: true,
      }
      setMessages((prev) => [...prev, errorResponse])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-electric-blue via-cyber-purple to-neon-pink hover:from-neon-pink hover:via-cyber-purple hover:to-electric-blue shadow-2xl shadow-electric-blue/40 z-40 transition-all duration-300 hover:scale-110 animate-pulse hover:animate-none border-2 border-electric-blue/30"
      >
        <Bot className="w-7 h-7 text-white" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 bg-black/90 backdrop-blur-xl border border-electric-blue/30 shadow-2xl shadow-electric-blue/20 z-50 animate-in slide-in-from-bottom-4 duration-300 rounded-2xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between p-4 bg-gradient-to-r from-electric-blue via-cyber-purple to-neon-pink">
            <div className="flex items-center space-x-2">
              <Bot className="w-6 h-6 text-white" />
              <h3 className="text-white font-semibold">Asistente Virtual</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20">
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex flex-col h-[400px]">
            <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-black/50 to-dark-purple/50">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-xs p-3 rounded-lg text-sm ${
                      message.isBot
                        ? "bg-gradient-to-r from-electric-blue/20 to-cyber-purple/20 text-gray-200 border border-electric-blue/30"
                        : "bg-gradient-to-r from-neon-pink to-cyber-yellow text-black font-medium"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-xs p-3 rounded-lg text-sm bg-gradient-to-r from-electric-blue/20 to-cyber-purple/20 text-gray-200 border border-electric-blue/30">
                    <Loader2 className="w-5 h-5 animate-spin" />
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-electric-blue/20 bg-black/80">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 px-3 py-2 bg-dark-purple/50 border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-neon-pink text-sm backdrop-blur-sm"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="bg-gradient-to-r from-electric-blue to-neon-pink hover:from-neon-pink hover:to-electric-blue"
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
