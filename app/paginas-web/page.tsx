"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Globe, Smartphone, Search, Zap, ArrowRight } from 'lucide-react'

export default function PaginasWebPage() {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["responsive", "contact", "hosting"])
  const [complexity, setComplexity] = useState([2])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const features = [
    { id: "responsive", name: "Diseño Responsivo + Certificado SSL+ Integracion RR.SS + FAVICON [logo en internet]", price: 0, included: true },
    { id: "contact", name: "Auto-Adminisrtable + Formulario de Contacto + 1 asesoria", price: 0, included: true },
    { id: "hosting", name: "Dominio(.com) + Hosting + Pocisionamiento SEO + Frameworks potentes y modernos", price: 0, included: true },
    { id: "blog", name: "Blog Integrado (10 páginas), ", price: 25 },
    { id: "social", name: "Agente de IA en web y Whatsapp (Open AI)", price: 350 },
    { id: "ecommerce", name: "Tienda Online 30 productos y Pasarela de pagos STRIPE", price: 100},
    { id: "members", name: "Área de 100 Miembros (log in)", price: 200 },
    { id: "support", name: "Soporte Técnicoso Chatbot 24/7 + 12 asesorias", price: 30 },
    { id: "logo", name: "Logo (png, jpg y svg) + logo con movimiento", price: 30 },
    { id: "RR.SS", name: "Creacion de RR.SS", price: 30 },
    { id: "seo", name: "VPS: CRM personalizado + Automatizaciones básicas + chatwoot(para ver Agente IA) + seguridad extrema", price: 1500 },
  ]

  const complexityLevels = [
    { level: 1, name: "Básico", basePrice: 100, description: "Landing Page o 4 paginas informativas" },
    { level: 2, name: "Negocios", basePrice: 200, description: "Sitio de 15 páginas" },
    { level: 3, name: "Profesional", basePrice: 300, description: "Sitio completo, 30 paginas" },
    { level: 4, name: "Corporativo", basePrice: 900, description: "Solución empresarial a medida, 60 paginas" },
  ]

  const currentLevel = complexityLevels[complexity[0] - 1]
  const featuresPrice = selectedFeatures.reduce((total, featureId) => {
    const feature = features.find((f) => f.id === featureId)
    return total + (feature?.price || 0)
  }, 0)
  const totalPrice = currentLevel.basePrice + featuresPrice

  const handleFeatureChange = (featureId: string, checked: boolean) => {
    const feature = features.find((f) => f.id === featureId)
    if (feature?.included) return // No permitir cambios en características incluidas

    if (checked) {
      setSelectedFeatures([...selectedFeatures, featureId])
    } else {
      setSelectedFeatures(selectedFeatures.filter((id) => id !== featureId))
    }
  }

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
              <Globe className="w-4 h-4 mr-2" />
              Desarrollo Web
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              Páginas Web  potenciadas con Inteligencia Artificial que Cautivan y Convierten
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              No hacemos páginas web, diseñamos experiencias con Inteligencia Artificial que convierten visitas en clientes.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 shadow-xl shadow-electric-blue/10 hover:shadow-electric-blue/30 hover:scale-105">
            <CardContent className="p-8 text-center">
              <Smartphone className="w-12 h-12 text-electric-blue mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4 py-1">Diseño Responsivo</h3>
              <p className="text-gray-400 py-2">Perfecto en todos los dispositivos, desde móviles hasta desktop</p>
            </CardContent>
          </Card>

          <Card className="bg-black/60 backdrop-blur-xl border border-neon-pink/30 hover:border-neon-pink transition-all duration-300 shadow-xl shadow-neon-pink/10 hover:shadow-neon-pink/30 hover:scale-105">
            <CardContent className="p-8 text-center">
              <Search className="w-12 h-12 text-neon-pink mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4 py-1">SEO Optimizado</h3>
              <p className="text-gray-400 py-2">Posicionamiento en buscadores para máxima visibilidad</p>
            </CardContent>
          </Card>

          <Card className="bg-black/60 backdrop-blur-xl border border-cyber-yellow/30 hover:border-cyber-yellow transition-all duration-300 shadow-xl shadow-cyber-yellow/10 hover:shadow-cyber-yellow/30 hover:scale-105">
            <CardContent className="p-8 text-center">
              <Zap className="w-12 h-12 text-cyber-yellow mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-4 py-1">Carga Rápida</h3>
              <p className="text-gray-400 py-2">Optimización de velocidad para mejor experiencia de usuario</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Price Calculator */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Calculadora de Precios Anuales Interactiva</h2>
            <p className="text-gray-400 text-lg">Personaliza tu proyecto y ve el precio en tiempo real</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 shadow-2xl shadow-electric-blue/20 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
              <CardContent className="p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-6">Configuración del Proyecto</h3>

                    {/* Complexity Slider */}
                    <div className="mb-8">
                      <label className="block text-white font-medium mb-4">
                        Nivel de Complejidad: <span className="text-electric-blue">{currentLevel.name}</span>
                      </label>
                      <Slider
                        value={complexity}
                        onValueChange={setComplexity}
                        max={4}
                        min={1}
                        step={1}
                        className="mb-2"
                      />
                      <p className="text-gray-400 text-sm">{currentLevel.description}</p>
                    </div>

                    {/* Features Checkboxes */}
                    <div>
                      <label className="block text-white font-medium mb-4">Características Adicionales</label>
                      <div className="space-y-3">
                        {features.map((feature) => (
                          <div key={feature.id} className="flex items-center space-x-3">
                            <Checkbox
                              id={feature.id}
                              checked={selectedFeatures.includes(feature.id)}
                              onCheckedChange={(checked) => handleFeatureChange(feature.id, checked as boolean)}
                              disabled={feature.included}
                            />
                            <label
                              htmlFor={feature.id}
                              className={`text-sm ${
                                feature.included ? "text-electric-blue" : "text-gray-300"
                              } cursor-pointer`}
                            >
                              {feature.name}
                              {feature.included && " (Incluido)"}
                              {!feature.included && feature.price > 0 && (
                                <span className="text-gray-500 ml-2">+${feature.price}</span>
                              )}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Card className="bg-gradient-to-br from-electric-blue/10 via-neon-pink/10 to-cyber-yellow/10 border border-electric-blue/30 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-white text-center">Resumen del Proyecto, COSTO ANUAL</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between text-gray-300">
                          <span>Plan {currentLevel.name}:</span>
                          <span>${currentLevel.basePrice}</span>
                        </div>
                        {selectedFeatures
                          .filter((id) => {
                            const feature = features.find((f) => f.id === id)
                            return feature && !feature.included && feature.price > 0
                          })
                          .map((featureId) => {
                            const feature = features.find((f) => f.id === featureId)
                            return (
                              <div key={featureId} className="flex justify-between text-gray-300">
                                <span>{feature?.name}:</span>
                                <span>+${feature?.price}</span>
                              </div>
                            )
                          })}
                        <hr className="border-electric-blue/30" />
                        <div className="flex justify-between text-white font-bold text-xl">
                          <span>Total:</span>
                          <span className="text-electric-blue">${totalPrice}</span>
                        </div>
                        <Button
                          className="w-full bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow hover:from-cyber-yellow hover:via-neon-pink hover:to-electric-blue text-black font-bold mt-6 transform hover:scale-105 transition-all duration-300 rounded-full shadow-lg shadow-electric-blue/30"
                          onClick={() =>
                            window.open(
                              `https://wa.me/51953594060?text=Hola,%20me%20interesa%20una%20cotización%20para%20un%20sitio%20web%20${currentLevel.name}%20por%20$${totalPrice}`,
                              "_blank",
                            )
                          }
                        >
                          Solicitar Cotización
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
