"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, ArrowRight } from "lucide-react"

export default function PreciosPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const plans = [
    {
      name: "Básico",
      price: 299,
      description: "Perfecto para pequeños negocios que inician con IA",
      features: [
        "Agente de IA básico",
        "Hasta 1,000 interacciones/mes",
        "Integración con WhatsApp",
        "Soporte por email",
        "Dashboard básico",
        "Respuestas inteligentes",
      ],
      popular: false,
      gradient: "from-electric-blue to-cyber-purple",
    },
    {
      name: "Profesional",
      price: 599,
      description: "Ideal para empresas en crecimiento",
      features: [
        "Agentes de IA avanzados",
        "Hasta 5,000 interacciones/mes",
        "Múltiples canales de comunicación",
        "Automatización de emails",
        "Reportes detallados",
        "Integración CRM",
        "Soporte prioritario",
        "Personalización avanzada",
      ],
      popular: true,
      gradient: "from-neon-pink to-cyber-yellow",
    },
    {
      name: "Empresarial",
      price: 1299,
      description: "Solución completa para grandes organizaciones",
      features: [
        "Agentes de IA ilimitados",
        "Interacciones ilimitadas",
        "Todos los canales disponibles",
        "Automatización completa",
        "API personalizada",
        "Integración empresarial",
        "Soporte 24/7 dedicado",
        "Consultoría estratégica",
        "Análisis predictivo",
        "Entrenamiento personalizado",
      ],
      popular: false,
      gradient: "from-cyber-orange to-electric-red",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-dark-purple to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-electric-blue/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-neon-pink/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyber-yellow/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/10 via-neon-pink/10 to-cyber-yellow/10" />
        <div className="relative container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow text-black font-bold border-0 px-6 py-3 rounded-full shadow-lg shadow-electric-blue/30 animate-bounce">
              <Star className="w-4 h-4 mr-2" />
              Planes y Precios
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              Elige el Plan Perfecto para tu Negocio
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Planes flexibles diseñados para crecer contigo. Sin compromisos a largo plazo, cancela cuando quieras.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative bg-black/60 backdrop-blur-xl border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 shadow-xl shadow-electric-blue/10 hover:shadow-electric-blue/30 hover:scale-105 ${
                plan.popular ? "ring-2 ring-neon-pink/50 scale-105" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-neon-pink to-cyber-yellow text-black font-bold border-0 px-4 py-2 rounded-full shadow-lg shadow-neon-pink/30">
                    Más Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl text-white mb-2">{plan.name}</CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400">/mes</span>
                </div>
                <p className="text-gray-400">{plan.description}</p>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-electric-green flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full bg-gradient-to-r ${plan.gradient} hover:opacity-90 text-white font-bold transform hover:scale-105 transition-all duration-300 rounded-full shadow-lg shadow-electric-blue/30`}
                  onClick={() =>
                    window.open(
                      `https://wa.me/51953594060?text=Hola,%20me%20interesa%20el%20plan%20${plan.name}%20por%20$${plan.price}/mes`,
                      "_blank",
                    )
                  }
                >
                  {plan.popular ? "Comenzar Ahora" : "Seleccionar Plan"}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">¿Necesitas algo más específico?</h2>
            <p className="text-gray-300 text-lg mb-8">
              Creamos soluciones personalizadas para empresas con necesidades únicas. Contacta con nuestro equipo para
              una cotización personalizada.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow hover:from-cyber-yellow hover:via-neon-pink hover:to-electric-blue text-black font-bold px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 rounded-full shadow-2xl shadow-electric-blue/40"
              onClick={() =>
                window.open(
                  "https://wa.me/51953594060?text=Hola,%20necesito%20una%20solución%20personalizada%20para%20mi%20empresa",
                  "_blank",
                )
              }
            >
              Solicitar Cotización Personalizada
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Preguntas Frecuentes</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 shadow-xl shadow-electric-blue/10">
            <CardContent className="p-6">
              <h3 className="text-white font-semibold mb-2">¿Puedo cambiar de plan en cualquier momento?</h3>
              <p className="text-gray-400">
                Sí, puedes actualizar o degradar tu plan en cualquier momento. Los cambios se reflejan en tu próximo
                ciclo de facturación.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/60 backdrop-blur-xl border border-neon-pink/30 hover:border-neon-pink transition-all duration-300 shadow-xl shadow-neon-pink/10">
            <CardContent className="p-6">
              <h3 className="text-white font-semibold mb-2">¿Hay período de prueba gratuito?</h3>
              <p className="text-gray-400">
                Ofrecemos una prueba gratuita de 07 días para todos nuestros planes. No se requiere tarjeta de crédito.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/60 backdrop-blur-xl border border-cyber-yellow/30 hover:border-cyber-yellow transition-all duration-300 shadow-xl shadow-cyber-yellow/10">
            <CardContent className="p-6">
              <h3 className="text-white font-semibold mb-2">¿Qué incluye el soporte técnico?</h3>
              <p className="text-gray-400">
                Todos los planes incluyen soporte técnico. Los planes Profesional y Empresarial tienen soporte
                prioritario con tiempos de respuesta más rápidos.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
