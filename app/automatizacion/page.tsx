"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Mail, Calendar, BarChart3, FileText, Clock, ArrowRight, CheckCircle } from 'lucide-react'

export default function AutomatizacionPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const automationServices = [
    {
      icon: Mail,
      title: "Automatización de Emails",
      description: "Respuestas inteligentes y seguimiento automático de correos electrónicos",
      features: [
        "Respuestas automáticas",
        "Clasificación de emails",
        "Seguimiento de leads",
        "Templates personalizados",
      ],
    },
    {
      icon: Calendar,
      title: "Gestión de Agendas",
      description: "Programación inteligente de citas y reuniones sin intervención manual",
      features: [
        "Programación automática",
        "Recordatorios inteligentes",
        "Sincronización calendarios",
        "Gestión de conflictos",
      ],
    },
    {
      icon: BarChart3,
      title: "Reportes y Análisis",
      description: "Generación automática de reportes y análisis de datos empresariales",
      features: ["Reportes automáticos", "Análisis predictivo", "Dashboards en tiempo real", "Alertas inteligentes"],
    },
    {
      icon: FileText,
      title: "Procesamiento de Documentos",
      description: "Organización y procesamiento automático de documentos y datos",
      features: ["Extracción de datos", "Clasificación automática", "Validación de información", "Archivo inteligente"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-dark-purple to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyber-orange/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-electric-red/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyber-yellow/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-orange/10 via-electric-red/10 to-cyber-yellow/10" />
        <div className="relative container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-gradient-to-r from-cyber-orange via-electric-red to-cyber-yellow text-black font-bold border-0 px-6 py-3 rounded-full shadow-lg shadow-cyber-orange/30 animate-bounce">
              <Zap className="w-4 h-4 mr-2" />
              Automatización Inteligente
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyber-orange via-electric-red to-cyber-yellow bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              Automatiza, Crece y Domina tu Mercado
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Libera tu tiempo de tareas repetitivas. Nuestra IA maneja procesos complejos mientras tú te enfocas en
              hacer crecer tu negocio.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyber-orange via-electric-red to-cyber-yellow hover:from-cyber-yellow hover:via-electric-red hover:to-cyber-orange text-black font-bold px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 rounded-full shadow-2xl shadow-cyber-orange/40"
              onClick={() =>
                window.open(
                  "https://wa.me/51953594060?text=Hola,%20quiero%20automatizar%20procesos%20en%20mi%20negocio%20con%20IA",
                  "_blank",
                )
              }
            >
              Automatizar Ahora
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Servicios de Automatización</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transforma tareas manuales en procesos automáticos inteligentes
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {automationServices.map((service, index) => (
            <Card
              key={index}
              className="bg-black/60 backdrop-blur-xl border border-cyber-orange/30 hover:border-cyber-orange transition-all duration-300 shadow-xl shadow-cyber-orange/10 hover:shadow-cyber-orange/30 hover:scale-105"
            >
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-cyber-orange to-electric-red rounded-full flex items-center justify-center mb-4 shadow-lg shadow-cyber-orange/30">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-white">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-300 py-2">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-electric-green flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-cyber-orange to-electric-red hover:from-electric-red hover:to-cyber-orange text-white font-bold transform hover:scale-105 transition-all duration-300 rounded-full shadow-lg shadow-cyber-orange/30"
                  onClick={() =>
                    window.open(
                      `https://wa.me/51953594060?text=Hola,%20me%20interesa%20configurar%20${service.title}%20para%20mi%20negocio`,
                      "_blank",
                    )
                  }
                >
                  Configurar Automatización
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-cyber-orange/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Cómo Funciona la Automatización</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Un proceso simple de 3 pasos para transformar tu negocio
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-electric-blue to-cyber-purple rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-electric-blue/30">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Análisis</h3>
              <p className="text-gray-400">
                Identificamos procesos repetitivos y oportunidades de automatización en tu negocio
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-neon-pink to-cyber-yellow rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-neon-pink/30">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Implementación</h3>
              <p className="text-gray-400">
                Configuramos y entrenamos los agentes de IA específicos para tus necesidades
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-cyber-orange to-electric-red rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-cyber-orange/30">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Optimización</h3>
              <p className="text-gray-400">
                Monitoreamos y mejoramos continuamente el rendimiento de tus automatizaciones
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-black/60 via-dark-purple/60 to-black/60 backdrop-blur-xl border border-cyber-orange/30 shadow-2xl shadow-cyber-orange/20">
            <CardContent className="p-12 text-center">
              <Clock className="w-16 h-16 text-cyber-orange mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-white mb-6">Recupera hasta 40 horas semanales</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Nuestros clientes reportan un ahorro promedio de 40 horas semanales en tareas administrativas, lo que
                les permite enfocarse en actividades estratégicas que realmente impulsan el crecimiento.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-electric-blue mb-2">95%</div>
                  <div className="text-gray-400">Reducción en errores</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neon-pink mb-2">24/7</div>
                  <div className="text-gray-400">Operación continua</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyber-orange mb-2">300%</div>
                  <div className="text-gray-400">Aumento en productividad</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
