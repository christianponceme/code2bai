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
       'facebook-domain-verification': 'dg16oitpzw98r0guqh7x23qwm63a4i', // <- EL CÓDIGO CORRECTO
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