import Link from "next/link"
import { Mail, Facebook, Instagram } from "lucide-react"
import { AnimatedLogo } from "@/components/animated-logo"
import { FaTiktok } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <AnimatedLogo className="w-8 h-8" />
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                CODE2BAI
              </span>
            </Link>
            <p className="text-gray-400 mb-4 max-w-md">
              Construimos el futuro de tu negocio con soluciones inteligentes de IA y desarrollo web de vanguardia.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center text-gray-400">
                <Mail className="w-4 h-4 mr-2" />
                <span className="text-sm">info@code2bai.com</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/paginas-web" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Páginas Web
                </Link>
              </li>
              <li>
                <Link href="/agentes-ia" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Agentes de IA
                </Link>
              </li>
              <li>
                <Link href="/automatizacion" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Automatización
                </Link>
              </li>
              <li>
                <Link href="/soluciones-ia" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Soluciones IA
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/sobre-nosotros" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/precios" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Síguenos</h3>
            <ul className="flex space-x-4">
              <li>
                <Link href="https://www.facebook.com/profile.php?id=61579337979962" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Facebook className="w-6 h-6" />
                </Link>
              </li>
              <li>
                <Link href="https://www.instagram.com/code2bai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Instagram className="w-6 h-6" />
                </Link>
              </li>
              <li>
                <Link href="https://www.tiktok.com/@code2bai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <FaTiktok className="w-5 h-6" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center">
          <p className="text-gray-400 text-sm">© 2025 CODE2BAI. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}