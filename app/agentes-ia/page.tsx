"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bot, MessageSquare, TrendingUp, PenTool, Clock, Target, ArrowRight } from 'lucide-react'

export default function AgentesIAPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-dark-purple to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon-pink/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-cyber-purple/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-electric-blue/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/10 via-cyber-purple/10 to-electric-blue/10" />
        <div className="relative container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-gradient-to-r from-neon-pink via-cyber-purple to-electric-blue text-white font-bold border-0 px-6 py-3 rounded-full shadow-lg shadow-neon-pink/30 animate-bounce">
              <Bot className="w-4 h-4 mr-2" />
              Inteligencia Artificial
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-neon-pink via-cyber-purple to-electric-blue bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              Agentes de IA: Tu Equipo de Ventas y Marketing Digital
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Potencia tu negocio con agentes inteligentes que trabajan 24/7, interactúan con clientes y crean contenido
              de calidad automáticamente.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-neon-pink via-cyber-purple to-electric-blue hover:from-electric-blue hover:via-cyber-purple hover:to-neon-pink text-white font-bold px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 rounded-full shadow-2xl shadow-neon-pink/40"
              onClick={() =>
                window.open(
                  "https://wa.me/51953594060?text=Hola,%20me%20interesa%20implementar%20Agentes%20de%20IA%20en%20mi%20negocio",
                  "_blank",
                )
              }
            >
              Comenzar con IA
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Sales Agents */}
          <Card className="bg-black/60 backdrop-blur-xl border border-neon-pink/30 hover:border-neon-pink transition-all duration-300 shadow-xl shadow-neon-pink/10 hover:shadow-neon-pink/30 hover:scale-105">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-r from-neon-pink to-cyber-purple rounded-full flex items-center justify-center mb-4 shadow-lg shadow-neon-pink/30">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Agentes de Ventas IA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-300 text-lg py-2">
                Agentes inteligentes que interactúan con tus clientes, califican leads y venden productos las 24 horas
                del día.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-neon-pink rounded-full mt-2" />
                  <div>
                    <h4 className="text-white font-medium">Atención al Cliente 24/7</h4>
                    <p className="text-gray-400 text-sm py-2">Respuestas instantáneas a consultas de clientes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-neon-pink rounded-full mt-2" />
                  <div>
                    <h4 className="text-white font-medium">Calificación de Leads</h4>
                    <p className="text-gray-400 text-sm py-2">Identifica y prioriza clientes potenciales</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-neon-pink rounded-full mt-2" />
                  <div>
                    <h4 className="text-white font-medium">Ventas Automatizadas</h4>
                    <p className="text-gray-400 text-sm py-2">Cierra ventas mientras duermes</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-neon-pink rounded-full mt-2" />
                  <div>
                    <h4 className="text-white font-medium">Seguimiento Inteligente</h4>
                    <p className="text-gray-400 text-sm py-2">Nurturing automático de prospectos</p>
                  </div>
                </div>
              </div>

              <Button
                className="w-full bg-gradient-to-r from-neon-pink to-cyber-purple hover:from-cyber-purple hover:to-neon-pink text-white font-bold transform hover:scale-105 transition-all duration-300 rounded-full shadow-lg shadow-neon-pink/30"
                onClick={() =>
                  window.open(
                    "https://wa.me/51953594060?text=Hola,%20me%20interesa%20configurar%20un%20Agente%20de%20Ventas%20IA%20para%20mi%20negocio",
                    "_blank",
                  )
                }
              >
                Quiero el Agente de Ventas
              </Button>
            </CardContent>
          </Card>

          {/* Content Agents */}
          <Card className="bg-black/60 backdrop-blur-xl border border-cyber-purple/30 hover:border-cyber-purple transition-all duration-300 shadow-xl shadow-cyber-purple/10 hover:shadow-cyber-purple/30 hover:scale-105">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-r from-cyber-purple to-electric-blue rounded-full flex items-center justify-center mb-4 shadow-lg shadow-cyber-purple/30">
                <PenTool className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Agentes de Contenido IA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-gray-300 text-lg py-2">
                Asistentes creativos que ayudan a generar ideas, crear contenido y desarrollar estrategias de marketing.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyber-purple rounded-full mt-2" />
                  <div>
                    <h4 className="text-white font-medium">Generación de Ideas</h4>
                    <p className="text-gray-400 text-sm py-2">Brainstorming infinito para tu negocio</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyber-purple rounded-full mt-2" />
                  <div>
                    <h4 className="text-white font-medium">Artículos de Blog</h4>
                    <p className="text-gray-400 text-sm py-2">Contenido SEO optimizado automáticamente</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyber-purple rounded-full mt-2" />
                  <div>
                    <h4 className="text-white font-medium">Redes Sociales</h4>
                    <p className="text-gray-400 text-sm py-2">Posts atractivos para todas las plataformas</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyber-purple rounded-full mt-2" />
                  <div>
                    <h4 className="text-white font-medium">Desarrollo de Productos</h4>
                    <p className="text-gray-400 text-sm py-2">Conceptos innovadores para tu mercado</p>
                  </div>
                </div>
              </div>

              <Button
                className="w-full bg-gradient-to-r from-cyber-purple to-electric-blue hover:from-electric-blue hover:to-cyber-purple text-white font-bold transform hover:scale-105 transition-all duration-300 rounded-full shadow-lg shadow-cyber-purple/30"
                onClick={() =>
                  window.open(
                    "https://wa.me/51953594060?text=Hola,%20quiero%20activar%20un%20Agente%20de%20Contenido%20IA%20para%20crear%20contenido%20automáticamente",
                    "_blank",
                  )
                }
              >
                Quiero el Agente de Contenido
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-neon-pink/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Por qué elegir nuestros Agentes de IA?</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Ventajas competitivas que transformarán tu negocio
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 text-center hover:border-electric-blue transition-all duration-300 shadow-xl shadow-electric-blue/10 hover:shadow-electric-blue/30 hover:scale-105">
              <CardContent className="p-8">
                <Clock className="w-12 h-12 text-electric-blue mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Disponibilidad 24/7</h3>
                <p className="text-gray-400">Nunca pierdas una oportunidad de venta, sin importar la hora</p>
              </CardContent>
            </Card>

            <Card className="bg-black/60 backdrop-blur-xl border border-neon-pink/30 text-center hover:border-neon-pink transition-all duration-300 shadow-xl shadow-neon-pink/10 hover:shadow-neon-pink/30 hover:scale-105">
              <CardContent className="p-8">
                <TrendingUp className="w-12 h-12 text-neon-pink mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Escalabilidad Infinita</h3>
                <p className="text-gray-400">Atiende miles de clientes simultáneamente sin costos adicionales</p>
              </CardContent>
            </Card>

            <Card className="bg-black/60 backdrop-blur-xl border border-cyber-purple/30 text-center hover:border-cyber-purple transition-all duration-300 shadow-xl shadow-cyber-purple/10 hover:shadow-cyber-purple/30 hover:scale-105">
              <CardContent className="p-8">
                <Target className="w-12 h-12 text-cyber-purple mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-4">Precisión Perfecta</h3>
                <p className="text-gray-400">Respuestas consistentes y personalizadas para cada cliente</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
