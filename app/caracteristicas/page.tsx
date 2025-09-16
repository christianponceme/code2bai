"use client"

import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Brain, Zap, Shield, BarChart3, Globe, Clock, Users, Settings, Smartphone, Database, Headphones } from 'lucide-react'

export default function CaracteristicasPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const features = [
    {
      icon: Brain,
      title: "IA Conversacional Avanzada",
      description: "Procesamiento de lenguaje natural de última generación que entiende contexto y emociones",
      category: "Inteligencia Artificial",
    },
    {
      icon: Zap,
      title: "Integración Sencilla",
      description: "Conecta con tus herramientas existentes en minutos, no semanas",
      category: "Integración",
    },
    {
      icon: BarChart3,
      title: "Análisis y Reportes en Tiempo Real",
      description: "Dashboards interactivos con métricas clave y insights accionables",
      category: "Analytics",
    },
    {
      icon: Shield,
      title: "Seguridad Empresarial",
      description: "Encriptación de extremo a extremo y cumplimiento con estándares internacionales",
      category: "Seguridad",
    },
    {
      icon: Globe,
      title: "Multicanal",
      description: "WhatsApp, web, email, redes sociales - todos tus canales en una plataforma",
      category: "Comunicación",
    },
    {
      icon: Clock,
      title: "Disponibilidad 24/7",
      description: "Tus agentes de IA nunca duermen, siempre listos para atender clientes",
      category: "Disponibilidad",
    },
    {
      icon: Users,
      title: "Escalabilidad Infinita",
      description: "Maneja miles de conversaciones simultáneas sin degradar la calidad",
      category: "Escalabilidad",
    },
    {
      icon: Settings,
      title: "Personalización Total",
      description: "Adapta la personalidad, tono y conocimiento de tus agentes de IA",
      category: "Personalización",
    },
    {
      icon: Smartphone,
      title: "Optimizado para Móviles",
      description: "Experiencia perfecta en todos los dispositivos y tamaños de pantalla",
      category: "Experiencia",
    },
    {
      icon: Database,
      title: "Gestión Inteligente de Datos",
      description: "Almacenamiento seguro y análisis predictivo de interacciones",
      category: "Datos",
    },
    {
      icon: MessageSquare,
      title: "Conversaciones Contextuales",
      description: "Mantiene el contexto a través de múltiples interacciones y sesiones",
      category: "Conversación",
    },
    {
      icon: Headphones,
      title: "Soporte 24/7",
      description: "Equipo de expertos disponible para ayudarte cuando lo necesites",
      category: "Soporte",
    },
  ]

  const categories = [...new Set(features.map((f) => f.category))]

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
              <Settings className="w-4 h-4 mr-2" />
              Características Técnicas
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              Tecnología de Vanguardia
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              Descubre todas las características que hacen de nuestros agentes de IA la solución más avanzada del
              mercado.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-lg text-gray-300 leading-relaxed">
            Nuestros agentes de IA están construidos con la tecnología más avanzada del mercado. Cada característica ha
            sido diseñada para maximizar la eficiencia, seguridad y escalabilidad de tu negocio. Descubre por qué somos
            la elección preferida de empresas innovadoras alrededor del mundo.
          </p>
        </div>
      </section>

      {/* Features by Category */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {categories.map((category, categoryIndex) => (
            <div
              key={category}
              className={`mb-20 ${categoryIndex > 0 ? "pt-16 border-t border-electric-blue/20" : ""} animate-in fade-in-0 slide-in-from-bottom-4 duration-700`}
              style={{ animationDelay: `${categoryIndex * 200}ms` }}
            >
              {/* Category Header - Centered */}
              <div className="text-center mb-16 max-w-4xl mx-auto">
                <Badge className="mb-6 bg-black/60 backdrop-blur-sm text-electric-blue border border-electric-blue/30 px-6 py-2 rounded-full animate-pulse">
                  {category}
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                  {category === "Inteligencia Artificial" && "Inteligencia Artificial de Última Generación"}
                  {category === "Integración" && "Integración Sin Fricciones con tus Herramientas"}
                  {category === "Analytics" && "Análisis Avanzado y Métricas en Tiempo Real"}
                  {category === "Seguridad" && "Seguridad Empresarial de Nivel Bancario"}
                  {category === "Comunicación" && "Comunicación Omnicanal Inteligente"}
                  {category === "Disponibilidad" && "Disponibilidad Continua 24/7/365"}
                  {category === "Escalabilidad" && "Escalabilidad Infinita para tu Crecimiento"}
                  {category === "Personalización" && "Personalización Total a tu Medida"}
                  {category === "Experiencia" && "Experiencia de Usuario Excepcional"}
                  {category === "Datos" && "Gestión Inteligente de Datos"}
                  {category === "Conversación" && "Conversaciones Naturales y Contextuales"}
                  {category === "Soporte" && "Soporte Profesional Cuando lo Necesites"}
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {category === "Inteligencia Artificial" &&
                    "Algoritmos de machine learning y procesamiento de lenguaje natural que entienden y responden como humanos"}
                  {category === "Integración" &&
                    "Conecta fácilmente con más de 1000+ aplicaciones y servicios que ya utilizas"}
                  {category === "Analytics" &&
                    "Dashboards interactivos con insights accionables para tomar mejores decisiones"}
                  {category === "Seguridad" &&
                    "Protección de datos con estándares internacionales y cumplimiento normativo"}
                  {category === "Comunicación" &&
                    "Unifica todos tus canales de comunicación en una sola plataforma inteligente"}
                  {category === "Disponibilidad" &&
                    "Sistemas redundantes que garantizan operación continua sin interrupciones"}
                  {category === "Escalabilidad" && "Crece sin límites, desde startups hasta empresas Fortune 500"}
                  {category === "Personalización" &&
                    "Adapta cada aspecto de la IA a tu marca, industria y necesidades específicas"}
                  {category === "Experiencia" &&
                    "Interfaces intuitivas diseñadas para maximizar la productividad del usuario"}
                  {category === "Datos" &&
                    "Almacenamiento seguro, análisis predictivo y extracción de insights valiosos"}
                  {category === "Conversación" &&
                    "Mantiene contexto a través de múltiples interacciones para experiencias fluidas"}
                  {category === "Soporte" && "Equipo de expertos disponible para resolver cualquier duda o problema"}
                </p>
              </div>

              {/* Features Grid - Perfectly Centered */}
              <div className="w-full flex justify-center">
                <div className="w-full max-w-6xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                    {features
                      .filter((feature) => feature.category === category)
                      .map((feature, index) => (
                        <Card
                          key={index}
                          className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 group animate-in fade-in-0 slide-in-from-bottom-4 hover:scale-105 hover:shadow-xl hover:shadow-electric-blue/20 w-full max-w-sm"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <CardHeader className="text-center pb-4">
                            <div className="w-16 h-16 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform mx-auto shadow-lg shadow-electric-blue/30">
                              <feature.icon className="w-8 h-8 text-white" />
                            </div>
                            <CardTitle className="text-xl text-white leading-tight px-2 py-1">{feature.title}</CardTitle>
                          </CardHeader>
                          <CardContent className="text-center pt-0">
                            <p className="text-gray-400 leading-relaxed px-2 py-2">{feature.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Specs */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Especificaciones Técnicas</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Rendimiento y capacidades técnicas de nuestros sistemas
            </p>
          </div>

          <div className="w-full flex justify-center">
            <div className="w-full max-w-5xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
                <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 text-center hover:border-electric-blue transition-all duration-300 hover:scale-105 shadow-xl shadow-electric-blue/10 w-full max-w-xs">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-electric-blue mb-2 py-1">99.9%</div>
                    <div className="text-white font-medium mb-1 py-1">Uptime</div>
                    <div className="text-gray-400 text-sm py-1">Disponibilidad garantizada</div>
                  </CardContent>
                </Card>

                <Card className="bg-black/60 backdrop-blur-xl border border-neon-pink/30 text-center hover:border-neon-pink transition-all duration-300 hover:scale-105 shadow-xl shadow-neon-pink/10 w-full max-w-xs">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-neon-pink mb-2 py-1">{"<"}200ms</div>
                    <div className="text-white font-medium mb-1 py-1">Latencia</div>
                    <div className="text-gray-400 text-sm py-1">Tiempo de respuesta promedio</div>
                  </CardContent>
                </Card>

                <Card className="bg-black/60 backdrop-blur-xl border border-cyber-yellow/30 text-center hover:border-cyber-yellow transition-all duration-300 hover:scale-105 shadow-xl shadow-cyber-yellow/10 w-full max-w-xs">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-cyber-yellow mb-2 py-1">50+</div>
                    <div className="text-white font-medium mb-1 py-1">Idiomas</div>
                    <div className="text-gray-400 text-sm py-1">Soporte multiidioma</div>
                  </CardContent>
                </Card>

                <Card className="bg-black/60 backdrop-blur-xl border border-electric-green/30 text-center hover:border-electric-green transition-all duration-300 hover:scale-105 shadow-xl shadow-electric-green/10 w-full max-w-xs">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-electric-green mb-2 py-1">∞</div>
                    <div className="text-white font-medium mb-1 py-1">Escalabilidad</div>
                    <div className="text-gray-400 text-sm py-1">Sin límites de crecimiento</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
