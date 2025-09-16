"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PenTool, Video, Camera, User, Mic, Repeat, BarChart3, Mail, Presentation, ArrowRight, Sparkles, Brain, Zap } from 'lucide-react'

export default function SolucionesIAPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const solutions = [
    {
      icon: PenTool,
      title: "Creación de Contenido con IA",
      description: "Genera contenido de alta calidad para blogs, redes sociales y marketing",
      features: [
        "Artículos de blog SEO optimizados",
        "Posts para redes sociales",
        "Copys publicitarios",
        "Descripciones de productos",
        "Newsletters automáticos",
      ],
      gradient: "from-electric-blue to-cyber-purple",
      category: "Contenido",
    },
    {
      icon: Video,
      title: "Videos con IA",
      description: "Crea videos profesionales automáticamente con inteligencia artificial",
      features: [
        "Videos explicativos animados",
        "Contenido para TikTok/Instagram",
        "Presentaciones en video",
        "Tutoriales automatizados",
        "Videos promocionales",
      ],
      gradient: "from-neon-pink to-cyber-yellow",
      category: "Multimedia",
    },
    {
      icon: Camera,
      title: "Fotos y Diseños IA",
      description: "Genera imágenes, logos y diseños únicos con inteligencia artificial",
      features: [
        "Imágenes para productos",
        "Logos y branding",
        "Banners publicitarios",
        "Ilustraciones personalizadas",
        "Mockups profesionales",
      ],
      gradient: "from-cyber-yellow to-electric-green",
      category: "Diseño",
    },
    {
      icon: User,
      title: "Avatares Virtuales",
      description: "Crea representantes digitales realistas para tu marca",
      features: [
        "Avatares 3D personalizados",
        "Portavoces virtuales",
        "Asistentes de marca",
        "Presentadores digitales",
        "Influencers virtuales",
      ],
      gradient: "from-electric-green to-neon-green",
      category: "Avatar",
    },
    {
      icon: Mic,
      title: "Voces Realistas IA",
      description: "Genera locuciones profesionales con voces sintéticas naturales",
      features: [
        "Locuciones comerciales",
        "Audiolibros automatizados",
        "Podcasts con IA",
        "Asistentes de voz",
        "Múltiples idiomas y acentos",
      ],
      gradient: "from-neon-green to-electric-blue",
      category: "Audio",
    },
    {
      icon: Repeat,
      title: "Automatización de Tareas",
      description: "Automatiza procesos repetitivos y ahorra tiempo valioso",
      features: [
        "Programación de publicaciones",
        "Respuestas automáticas",
        "Gestión de inventarios",
        "Seguimiento de leads",
        "Procesos de onboarding",
      ],
      gradient: "from-cyber-purple to-neon-pink",
      category: "Automatización",
    },
    {
      icon: BarChart3,
      title: "Informes Avanzados IA",
      description: "Análisis inteligente y reportes automáticos con insights accionables",
      features: [
        "Dashboards inteligentes",
        "Análisis predictivo",
        "Reportes automáticos",
        "KPIs en tiempo real",
        "Recomendaciones estratégicas",
      ],
      gradient: "from-cyber-orange to-electric-red",
      category: "Analytics",
    },
    {
      icon: Mail,
      title: "Gestión de Correos IA",
      description: "Administra tu bandeja de entrada con inteligencia artificial",
      features: [
        "Clasificación automática",
        "Respuestas inteligentes",
        "Seguimiento de campañas",
        "Detección de spam avanzada",
        "Programación inteligente",
      ],
      gradient: "from-electric-red to-cyber-yellow",
      category: "Email",
    },
    {
      icon: Presentation,
      title: "Presentaciones Profesionales",
      description: "Crea presentaciones impactantes automáticamente",
      features: [
        "Slides automáticos",
        "Diseños profesionales",
        "Gráficos inteligentes",
        "Contenido optimizado",
        "Plantillas personalizadas",
      ],
      gradient: "from-cyber-yellow to-electric-blue",
      category: "Presentaciones",
    },
  ]

  const categories = [...new Set(solutions.map((s) => s.category))]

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
              <Brain className="w-4 h-4 mr-2" />
              Soluciones IA Avanzadas
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              El Futuro de la Productividad Empresarial
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Descubre nuestro ecosistema completo de soluciones de inteligencia artificial diseñadas para revolucionar
              cada aspecto de tu negocio. Desde creación de contenido hasta automatización avanzada.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow hover:from-cyber-yellow hover:via-neon-pink hover:to-electric-blue text-black font-bold px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 rounded-full shadow-2xl shadow-electric-blue/40"
              onClick={() =>
                window.open(
                  "https://wa.me/51953594060?text=Hola,%20me%20interesa%20conocer%20todas%20las%20Soluciones%20IA%20disponibles",
                  "_blank",
                )
              }
            >
              Explorar Soluciones
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestro Ecosistema de IA</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Soluciones integrales que transforman la manera en que trabajas, creas y creces
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Card
              key={index}
              className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 group hover:scale-105 shadow-xl shadow-electric-blue/10 hover:shadow-electric-blue/30"
            >
              <CardHeader>
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${solution.gradient} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-electric-blue/30`}
                >
                  <solution.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-white">{solution.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-300 py-2">{solution.description}</p>

                <div className="space-y-2">
                  <h4 className="text-white font-medium text-sm mb-3">Características principales:</h4>
                  {solution.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <Sparkles className="w-4 h-4 text-electric-blue flex-shrink-0 mt-0.5" />
                      <span className="text-gray-400 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className={`w-full bg-gradient-to-r ${solution.gradient} hover:opacity-90 text-white font-bold transform hover:scale-105 transition-all duration-300 rounded-full shadow-lg shadow-electric-blue/30`}
                  onClick={() =>
                    window.open(
                      `https://wa.me/51953594060?text=Hola,%20me%20interesa%20${solution.title}%20para%20mi%20negocio`,
                      "_blank",
                    )
                  }
                >
                  Solicitar Demo
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Integración Total</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Todas nuestras soluciones trabajan juntas para crear un ecosistema completo de productividad
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 text-center hover:border-electric-blue transition-all duration-300 hover:scale-105 shadow-xl shadow-electric-blue/10">
              <CardContent className="p-8">
                <Zap className="w-12 h-12 text-electric-blue mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Flujos Automatizados</h3>
                <p className="text-gray-400">Conecta todas las herramientas en flujos de trabajo inteligentes</p>
              </CardContent>
            </Card>

            <Card className="bg-black/60 backdrop-blur-xl border border-neon-pink/30 text-center hover:border-neon-pink transition-all duration-300 hover:scale-105 shadow-xl shadow-neon-pink/10">
              <CardContent className="p-8">
                <Brain className="w-12 h-12 text-neon-pink mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Aprendizaje Continuo</h3>
                <p className="text-gray-400">La IA mejora constantemente basándose en tus patrones de uso</p>
              </CardContent>
            </Card>

            <Card className="bg-black/60 backdrop-blur-xl border border-cyber-yellow/30 text-center hover:border-cyber-yellow transition-all duration-300 hover:scale-105 shadow-xl shadow-cyber-yellow/10">
              <CardContent className="p-8">
                <BarChart3 className="w-12 h-12 text-cyber-yellow mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Métricas Unificadas</h3>
                <p className="text-gray-400">Dashboard central con insights de todas tus herramientas IA</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-black/60 via-dark-purple/60 to-black/60 backdrop-blur-xl border border-electric-blue/30 shadow-2xl shadow-electric-blue/20">
            <CardContent className="p-12 text-center">
              <Sparkles className="w-16 h-16 text-electric-blue mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-white mb-6">Resultados Comprobados</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Nuestros clientes reportan incrementos significativos en productividad y reducción de costos operativos
                al implementar nuestro ecosistema completo de soluciones IA.
              </p>
              <div className="grid md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-electric-blue mb-2">85%</div>
                  <div className="text-gray-400">Reducción en tiempo de creación</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neon-pink mb-2">300%</div>
                  <div className="text-gray-400">Aumento en producción de contenido</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyber-yellow mb-2">60%</div>
                  <div className="text-gray-400">Ahorro en costos operativos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-electric-green mb-2">24/7</div>
                  <div className="text-gray-400">Operación continua</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">¿Listo para Revolucionar tu Negocio?</h2>
            <p className="text-gray-300 text-lg mb-8">
              Agenda una demo personalizada y descubre cómo nuestras soluciones IA pueden transformar tu productividad
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow hover:from-cyber-yellow hover:via-neon-pink hover:to-electric-blue text-black font-bold px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 rounded-full shadow-2xl shadow-electric-blue/40"
                onClick={() =>
                  window.open(
                    "https://wa.me/51953594060?text=Quiero%20agendar%20una%20demo%20de%20todas%20las%20Soluciones%20IA",
                    "_blank",
                  )
                }
              >
                Agendar Demo Gratuita
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-electric-blue text-electric-blue hover:bg-electric-blue/10 px-8 py-4 text-lg bg-transparent transform hover:scale-105 transition-all duration-300 rounded-full hover:shadow-lg hover:shadow-electric-blue/30"
                onClick={() =>
                  window.open(
                    "https://wa.me/51953594060?text=Quiero%20información%20sobre%20precios%20de%20Soluciones%20IA",
                    "_blank",
                  )
                }
              >
                Ver Precios
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
