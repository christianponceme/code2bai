"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MessageCircle, Send, Clock, ArrowRight } from "lucide-react"

export default function ContactoPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "Respuesta en menos de 24 horas",
      contact: "info@code2bai.com",
      action: "mailto:info@code2bai.com",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Respuesta inmediata",
      contact: "+51 953 594 060",
      action: "https://wa.me/51953594060",
    },
    {
      icon: Phone,
      title: "Teléfono",
      description: "Lunes a Viernes 9AM - 6PM",
      contact: "+51 953 594 060",
      action: "tel:+51953594060",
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
              <MessageCircle className="w-4 h-4 mr-2" />
              Contacto
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow bg-clip-text text-transparent animate-gradient bg-[length:400%_400%]">
              Hablemos de tu Proyecto
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Estamos aquí para ayudarte a transformar tu negocio con tecnología de vanguardia. Contáctanos y descubre
              cómo podemos impulsar tu crecimiento.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 container mx-auto px-4 relative">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <Card
              key={index}
              className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 group cursor-pointer shadow-xl shadow-electric-blue/10 hover:shadow-electric-blue/30 hover:scale-105"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-electric-blue/30">
                  <method.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
                <p className="text-gray-400 mb-4">{method.description}</p>
                <a
                  href={method.action}
                  className="text-electric-blue hover:text-neon-pink font-medium transition-colors"
                  target={method.action.startsWith("http") ? "_blank" : undefined}
                  rel={method.action.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {method.contact}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-black/40 backdrop-blur-xl border-y border-electric-blue/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Envíanos un Mensaje</h2>
              <p className="text-gray-400 text-lg">
                Completa el formulario y nos pondremos en contacto contigo en menos de 24 horas
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form */}
              <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 shadow-xl shadow-electric-blue/10">
                <CardHeader>
                  <CardTitle className="text-white text-xl">Información del Proyecto</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-white font-medium mb-2">
                          Nombre Completo *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="bg-dark-purple/50 border-electric-blue/30 text-white placeholder-gray-400 focus:border-neon-pink backdrop-blur-sm"
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-white font-medium mb-2">
                          Email *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="bg-dark-purple/50 border-electric-blue/30 text-white placeholder-gray-400 focus:border-neon-pink backdrop-blur-sm"
                          placeholder="tu@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-white font-medium mb-2">
                        Empresa
                      </label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        className="bg-dark-purple/50 border-electric-blue/30 text-white placeholder-gray-400 focus:border-neon-pink backdrop-blur-sm"
                        placeholder="Nombre de tu empresa"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-white font-medium mb-2">
                        Mensaje *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="bg-dark-purple/50 border-electric-blue/30 text-white placeholder-gray-400 focus:border-neon-pink backdrop-blur-sm"
                        placeholder="Cuéntanos sobre tu proyecto, necesidades y objetivos..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-electric-blue via-neon-pink to-cyber-yellow hover:from-cyber-yellow hover:via-neon-pink hover:to-electric-blue text-black font-bold transform hover:scale-105 transition-all duration-300 rounded-full shadow-lg shadow-electric-blue/30"
                    >
                      Enviar Mensaje
                      <Send className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Info */}
              <div className="space-y-8">
                <Card className="bg-gradient-to-br from-electric-blue/10 via-neon-pink/10 to-cyber-yellow/10 border border-electric-blue/30 backdrop-blur-sm shadow-xl shadow-electric-blue/10">
                  <CardContent className="p-8">
                    <Clock className="w-12 h-12 text-electric-blue mb-4" />
                    <h3 className="text-xl font-bold text-white mb-4">Tiempo de Respuesta</h3>
                    <p className="text-gray-300 mb-4">
                      Nos comprometemos a responder todos los mensajes en menos de 24 horas. Para consultas urgentes,
                      contáctanos directamente por WhatsApp.
                    </p>
                    <Button
                      className="bg-gradient-to-r from-neon-green to-electric-green hover:from-electric-green hover:to-neon-green text-white font-bold rounded-full shadow-lg shadow-neon-green/30 transform hover:scale-105 transition-all duration-300"
                      onClick={() => window.open("https://wa.me/51953594060", "_blank")}
                    >
                      WhatsApp Directo
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-black/60 backdrop-blur-xl border border-electric-blue/30 shadow-xl shadow-electric-blue/10">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-white mb-6">¿Qué Incluir en tu Mensaje?</h3>
                    <ul className="space-y-3 text-gray-300">
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 flex-shrink-0" />
                        <span>Descripción de tu negocio o proyecto</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-neon-pink rounded-full mt-2 flex-shrink-0" />
                        <span>Objetivos que quieres alcanzar</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-cyber-yellow rounded-full mt-2 flex-shrink-0" />
                        <span>Presupuesto aproximado</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-electric-green rounded-full mt-2 flex-shrink-0" />
                        <span>Cronograma deseado</span>
                      </li>
                    </ul>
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
