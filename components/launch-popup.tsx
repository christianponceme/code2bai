"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X } from "lucide-react"
import { AnimatedLogo } from "@/components/animated-logo"

interface LaunchPopupProps {
  isOpen: boolean
  onClose: () => void
}

export function LaunchPopup({ isOpen, onClose }: LaunchPopupProps) {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/51953594060", "_blank")
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in-0 duration-300">
      <Card className="w-full max-w-md bg-gradient-to-br from-dark-purple/90 to-black/90 border border-electric-blue/30 shadow-2xl shadow-electric-blue/40 rounded-2xl overflow-hidden animate-in zoom-in-90 ease-out duration-300">
        <CardHeader className="relative p-6 bg-gradient-to-r from-cyber-yellow via-neon-pink to-electric-blue">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute right-3 top-3 text-white hover:bg-white/20 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
          <div className="flex items-center space-x-3 mb-2">
            <AnimatedLogo className="w-10 h-10" />
            <CardTitle className="text-black text-2xl font-bold drop-shadow-lg">
              🚀 ¡Despegamos con Ofertas Exclusivas! 🌟
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-5 text-center">
          <p className="text-gray-200 text-lg leading-relaxed">
            Sé pionero y{" "}
            <span className="font-semibold text-electric-green">ahorra tiempo y dinero</span> con nuestras{" "}
            <span className="font-semibold text-neon-pink">soluciones inteligentes</span>. Desde{" "}
            <span className="font-semibold text-cyber-yellow">sitios web que convierten</span> hasta{" "}
            <span className="font-semibold text-electric-blue">agentes de IA que automatizan</span> tus tareas.
          </p>
          <p className="text-gray-300 text-md">
            ¡Obtén un <span className="font-bold text-white">descuento exclusivo de lanzamiento</span> al ser uno de
            nuestros primeros clientes!
          </p>
          <Button
            onClick={handleWhatsAppClick}
            className="w-full bg-gradient-to-r from-electric-blue to-neon-pink hover:from-neon-pink hover:to-electric-blue text-white font-bold px-8 py-3 text-lg rounded-full shadow-lg shadow-electric-blue/30 transform hover:scale-105 transition-all duration-300"
          >
            ✨ ¡Quiero mi Descuento por WhatsApp! ✨
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
