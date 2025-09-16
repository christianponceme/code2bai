"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from 'lucide-react'
import { AnimatedLogo } from "@/components/animated-logo"

const navigation = [
  { name: "Página Web", href: "/paginas-web" },
  { name: "Agente IA", href: "/agentes-ia" },
  { name: "Automatización", href: "/automatizacion" },
  { name: "Soluciones IA", href: "/soluciones-ia" },
  { name: "Precios", href: "/precios" },
  { name: "Características", href: "/caracteristicas" },
  { name: "Sobre Nosotros", href: "/sobre-nosotros" },
  { name: "Contacto", href: "/contacto" },
]

// Icono de WhatsApp SVG
const WhatsAppIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
  </svg>
)

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <header className="bg-black/90 backdrop-blur-xl border-b border-electric-blue/20 sticky top-0 z-50 shadow-lg shadow-electric-blue/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <div className="flex items-center">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center space-x-2">
              <AnimatedLogo className="w-10 h-10 shadow-lg shadow-electric-blue/30 animate-pulse" />
              <span className="text-xl font-bold bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent">
                CODE2BAI
              </span>
            </Link>
          </div>

          <div className="flex lg:hidden">
            <Button
              variant="ghost"
              className="inline-flex items-center justify-center rounded-md p-2.5 text-electric-blue hover:text-neon-pink hover:bg-electric-blue/10"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>

          <div className="hidden lg:flex items-center flex-1 justify-center lg:gap-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-semibold leading-6 text-gray-300 hover:text-electric-blue transition-all duration-300 hover:glow-text relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-electric-blue to-neon-pink transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center">
            <Button
              size="icon"
              className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-600 hover:to-green-400 text-white w-10 h-10 rounded-full shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300 hover:scale-110"
              onClick={() =>
                window.open(
                  "https://wa.me/51953594060?text=Quiero%20la%20prueba%20gratis%20por%202%20semanas",
                  "_blank",
                )
              }
              title="Contactar por WhatsApp"
            >
              <WhatsAppIcon />
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gradient-to-br from-black via-dark-purple to-black px-6 py-6 sm:max-w-sm border-l border-electric-blue/30 shadow-2xl shadow-electric-blue/20">
            <div className="flex items-center justify-between mb-8">
              <Link href="/" className="flex items-center space-x-2">
                <AnimatedLogo className="w-8 h-8" />
                <span className="text-xl font-bold bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent">
                  Code2BAI
                </span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="text-electric-blue hover:text-neon-pink hover:bg-electric-blue/10"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
            <div className="space-y-4">
              {navigation.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 text-base font-medium text-gray-300 hover:bg-gradient-to-r hover:from-electric-blue/10 hover:to-neon-pink/10 hover:text-electric-blue rounded-xl transition-all duration-300 border border-transparent hover:border-electric-blue/20"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-electric-blue/20">
                <Button
                  className="w-full bg-gradient-to-r from-green-400 to-green-600 hover:from-green-600 hover:to-green-400 text-white font-bold px-4 py-2 rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center"
                  onClick={() => {
                    window.open(
                      "https://wa.me/51953594060?text=Quiero%20la%20prueba%20gratis%20por%202%20semanas",
                      "_blank",
                    )
                    setMobileMenuOpen(false)
                  }}
                  title="Contactar por WhatsApp"
                >
                  <WhatsAppIcon />
                  <span className="ml-2">Contactar por WhatsApp</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
