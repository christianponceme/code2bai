"use client"

import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Target, Eye, Users, Lightbulb, ArrowRight, Award, Globe, Zap } from 'lucide-react'

export default function SobreNosotrosPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const values = [
    {
      icon: Lightbulb,
      title: "Innovación",
      description: "Siempre a la vanguardia de la tecnología, creando soluciones que definen el futuro",
    },
    {
      icon: Users,
      title: "Colaboración",
      description: "Trabajamos como socios estratégicos, no solo como proveedores de servicios",
    },
    {
      icon: Award,
      title: "Excelencia",
      description: "Comprometidos con la calidad superior en cada proyecto que emprendemos",
    },
    {
      icon: Globe,
      title: "Impacto Global",
      description: "Transformamos negocios alrededor del mundo con tecnología accesible",
    },
  ]

  const stats = [
    { number: "3+", label: "Proyectos Completados" },
    { number: "100%", label: "Satisfacción del Cliente" },
    { number: "10,000+", label: "Personas Satisfechas" },
    { number: "24/7", label: "Soporte Disponible" },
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
              <Users className="w-4 h-4 mr-2" />
              Nuestra Historia
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              Conexión, Optmización, Desarrollo y Escalabilidad para Negocios IA
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Somos pioneros en soluciones de inteligencia artificial y desarrollo web, comprometidos con transformar la
              manera en que los negocios interactúan con la tecnología.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 shadow-xl shadow-electric-blue/10 hover:shadow-electric-blue/30 hover:scale-105">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-r from-electric-blue to-cyber-purple rounded-full flex items-center justify-center mb-4 shadow-lg shadow-electric-blue/30">
                <Target className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Nuestra Misión</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300 text-lg leading-relaxed">
                Democratizar el acceso a tecnologías avanzadas de inteligencia artificial, permitiendo que empresas de
                todos los tamaños puedan competir en la era digital.
              </p>
              <p className="text-gray-400">
                Creemos que cada negocio merece tener acceso a herramientas que antes solo estaban disponibles para
                grandes corporaciones. Nuestra misión es hacer que la IA sea accesible, comprensible y rentable para
                todos.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-black/60 backdrop-blur-xl border border-neon-pink/30 hover:border-neon-pink transition-all duration-300 shadow-xl shadow-neon-pink/10 hover:shadow-neon-pink/30 hover:scale-105">
            <CardHeader>
              <div className="w-16 h-16 bg-gradient-to-r from-neon-pink to-cyber-yellow rounded-full flex items-center justify-center mb-4 shadow-lg shadow-neon-pink/30">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Nuestra Visión</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300 text-lg leading-relaxed">
                Ser la empresa líder mundial en soluciones de IA empresarial, reconocida por nuestra innovación, calidad
                y compromiso con el éxito de nuestros clientes.
              </p>
              <p className="text-gray-400">
                Visualizamos un futuro donde la inteligencia artificial no reemplace a los humanos, sino que los
                empodere para alcanzar su máximo potencial, automatizando tareas repetitivas y liberando tiempo para la
                creatividad y la estrategia.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestros Valores</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Los principios que guían cada decisión y proyecto que emprendemos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 text-center hover:border-electric-blue transition-all duration-300 group shadow-xl shadow-electric-blue/10 hover:shadow-electric-blue/30 hover:scale-105"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-electric-blue/30">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestro Impacto en Números</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Resultados que hablan por sí solos</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent mb-2 animate-gradient bg-[length:400%_400%]">
                {stat.number}
              </div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Philosophy */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Zap className="w-16 h-16 text-electric-blue mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Un Equipo, Una Pasión</h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed px-2 py-2">
              Nuestro equipo está formado por expertos en inteligencia artificial, desarrolladores full-stack,
              diseñadores UX/UI y estrategas digitales. Todos compartimos la misma pasión: crear tecnología que
              realmente marque la diferencia.
            </p>
            <p className="text-gray-400 mb-8 px-2 py-2">
              No somos solo un proveedor de servicios; somos tu socio estratégico en la transformación digital. Cada
              proyecto es una oportunidad para innovar, aprender y crear soluciones que superen las expectativas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow hover:from-cyber-yellow hover:via-neon-pink hover:to-electric-blue text-black font-bold px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 rounded-full shadow-2xl shadow-electric-blue/40"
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
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 container mx-auto px-4 relative">
        <Card className="bg-gradient-to-br from-black/60 via-dark-purple/60 to-black/60 backdrop-blur-xl border border-electric-blue/30 max-w-4xl mx-auto shadow-2xl shadow-electric-blue/20">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">¿Listo para Transformar tu Negocio?</h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Únete a cientos de empresas que ya están aprovechando el poder de la inteligencia artificial para crecer
              más rápido y operar más eficientemente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow hover:from-cyber-yellow hover:via-neon-pink hover:to-electric-blue text-black font-bold px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 rounded-full shadow-2xl shadow-electric-blue/40"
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
                    "https://wa.me/51953594060?text=Hola,%20me%20gustaría%20agendar%20una%20consulta%20gratuita",
                    "_blank",
                  )
                }
              >
                Agendar Consulta
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
