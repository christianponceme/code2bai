import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ChatBot } from "@/components/chat-bot"

const inter = Inter({ subsets: ["latin"] })

// Objeto de Metadata actualizado
export const metadata: Metadata = {
  title: "Code2BAI - Construimos el futuro de tu negocio",
  description: "Soluciones inteligentes de IA y desarrollo web para impulsar tu crecimiento",
  generator: 'chris.dev',
  
  // --- AÑADE ESTO ---
  verification: {
    other: {
      'facebook-domain-verification': 'dgf8soitqrow68r0jgwh7z3qwm63ia8', // Tu código de verificación
    },
  },
  // --- FIN DE LO AÑADIDO ---
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="dark">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  )
}