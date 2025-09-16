"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap, Bot, Globe, Sparkles, Star } from "lucide-react"
import Link from "next/link"
import { LaunchPopup } from "@/components/launch-popup"
import { TypewriterText } from "@/components/typewriter-text"

export default function HomePage() {
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    let initialTimer: number;
    let recurringInterval: number;

    const threeMinutes = 3 * 60 * 1000; // 3 minutes in milliseconds

    const schedulePopup = () => {
      const lastPopupTime = localStorage.getItem("lastPopupTime");
      const now = Date.now();

      if (!lastPopupTime) {
        // First time visiting, show after 10 seconds
        initialTimer = setTimeout(() => {
          setShowPopup(true);
          localStorage.setItem("lastPopupTime", String(Date.now()));
        }, 10000); // 10 seconds
      } else {
        const timeSinceLastPopup = now - parseInt(lastPopupTime, 10);

        if (timeSinceLastPopup >= threeMinutes) {
          // Show immediately if 3 minutes have passed
          setShowPopup(true);
          localStorage.setItem("lastPopupTime", String(Date.now()));
        } else {
          // Schedule to show after the remaining time
          const remainingTime = threeMinutes - timeSinceLastPopup;
          initialTimer = setTimeout(() => {
            setShowPopup(true);
            localStorage.setItem("lastPopupTime", String(Date.now()));
          }, remainingTime);
        }
      }

      // Set up recurring interval after the initial display logic
      recurringInterval = setInterval(() => {
        setShowPopup(true);
        localStorage.setItem("lastPopupTime", String(Date.now()));
      }, threeMinutes);
    };

    schedulePopup();

    return () => {
      clearTimeout(initialTimer);
      clearInterval(recurringInterval);
    };
  }, [])

  const handleClosePopup = () => {
    setShowPopup(false);
    localStorage.setItem("lastPopupTime", String(Date.now())); // Update timestamp when closed
  };

  const typewriterWords = ["tiempo", "recursos", "dinero"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-dark-purple to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-electric-blue/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-neon-pink/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyber-yellow/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/10 via-neon-pink/10 to-cyber-yellow/10" />
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto animate-in fade-in-0 slide-in-from-bottom-4 duration-1000">
            <Badge className="mb-6 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow text-black font-bold border-0 px-6 py-3 rounded-full shadow-lg shadow-electric-blue/30 animate-bounce">
              <Sparkles className="w-4 h-4 mr-2" />
              Conexión, Optimización, Desarrollo y Escalabilidad
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-gradient bg-[length:400%_400%] animate-pulse">
              <span className="bg-gradient-to-r from-electric-blue via-neon-pink via-cyber-yellow to-electric-green bg-clip-text text-transparent">
                CODE2BAI te ayuda a ganar{" "}
              </span>
              <br />
              <TypewriterText
                words={typewriterWords}
                className="bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent font-bold"
              />
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Ahorra tiempo y dinero con soluciones inteligentes. Desde sitios web que convierten hasta agentes de IA
              que automatizan tus tareas, estamos aquí para impulsar tu crecimiento.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-700">
              <Button
                size="lg"
                className="bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow hover:from-cyber-yellow hover:via-neon-pink hover:to-electric-blue text-black font-bold px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-electric-blue/40 rounded-full"
                onClick={() =>
                  window.open(
                    "https://wa.me/51953594060?text=Quiero%20la%20prueba%20gratis%20por%202%20semanas",
                    "_blank",
                  )
                }
              >
                Comenzar Ahora
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-electric-blue text-electric-blue hover:bg-electric-blue/10 px-8 py-4 text-lg bg-transparent transform hover:scale-105 transition-all duration-300 rounded-full hover:shadow-lg hover:shadow-electric-blue/30"
                onClick={() =>
                  window.open(
                    "https://wa.me/51953594060?text=Hola,%20me%20gustaría%20ver%20una%20demo%20de%20sus%20servicios",
                    "_blank",
                  )
                }
              >
                Ver Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestros Servicios</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Soluciones integrales para llevar tu negocio al siguiente nivel
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 group animate-in fade-in-0 slide-in-from-left-4 duration-700 delay-300 hover:scale-105 shadow-xl shadow-electric-blue/10 hover:shadow-electric-blue/30">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-electric-blue to-cyber-purple rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-electric-blue/30">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Páginas Web a Medida</h3>
              <p className="text-gray-400 mb-6">Sitios web que cautivan y convierten, optimizados para tu éxito</p>
              <Link href="/paginas-web">
                <Button
                  variant="ghost"
                  className="text-electric-blue hover:text-neon-pink hover:bg-electric-blue/10 rounded-full"
                >
                  Explorar <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-black/60 backdrop-blur-xl border border-neon-pink/30 hover:border-neon-pink transition-all duration-300 group hover:scale-105 shadow-xl shadow-neon-pink/10 hover:shadow-neon-pink/30">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-neon-pink to-cyber-yellow rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-neon-pink/30">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Agentes de IA</h3>
              <p className="text-gray-400 mb-6">Tu equipo de ventas y marketing digital trabajando 24/7</p>
              <Link href="/agentes-ia">
                <Button
                  variant="ghost"
                  className="text-neon-pink hover:text-cyber-yellow hover:bg-neon-pink/10 rounded-full"
                >
                  Descubrir <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-black/60 backdrop-blur-xl border border-cyber-yellow/30 hover:border-cyber-yellow transition-all duration-300 group hover:scale-105 shadow-xl shadow-cyber-yellow/10 hover:shadow-cyber-yellow/30">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-cyber-yellow to-electric-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-cyber-yellow/30">
                <Zap className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Automatización</h3>
              <p className="text-gray-400 mb-6">Automatiza, crece y domina tu mercado con IA inteligente</p>
              <Link href="/automatizacion">
                <Button
                  variant="ghost"
                  className="text-cyber-yellow hover:text-electric-green hover:bg-cyber-yellow/10 rounded-full"
                >
                  Automatizar <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 bg-gradient-to-r from-black/80 via-dark-purple/80 to-black/80 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-gradient-to-r from-cyber-orange to-electric-red text-white border-0 px-6 py-3 rounded-full shadow-lg shadow-cyber-orange/30 animate-pulse">
            <Star className="w-4 h-4 mr-2" />
            Próximamente
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Revolucionando la Construcción</h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-8">
            Estamos desarrollando una aplicación de IA para asistentes de ingeniería y gestión de obra. Dicta tu
            cuaderno de obra, captura avances con fotos y audio, y genera tus metrados diarios automáticamente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu email"
              className="flex-1 px-4 py-3 bg-black/60 backdrop-blur-sm border border-electric-blue/30 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-neon-pink"
            />
            <Button className="bg-gradient-to-r from-cyber-orange to-electric-red hover:from-electric-red hover:to-cyber-orange text-white px-6 rounded-full shadow-lg shadow-cyber-orange/30">
              Notificarme
            </Button>
          </div>
        </div>
      </section>

      {/* Components */}
      <LaunchPopup isOpen={showPopup} onClose={handleClosePopup} />
    </div>
  )
}