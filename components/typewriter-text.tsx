"use client"

import { useState, useEffect } from "react"

interface TypewriterTextProps {
  words: string[]
  className?: string
}

export function TypewriterText({ words, className = "" }: TypewriterTextProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const currentWord = words[currentWordIndex]

    const timeout = setTimeout(
      () => {
        if (isPaused) {
          // Pausa de 3 segundos antes de empezar a borrar
          setIsPaused(false)
          setIsDeleting(true)
          return
        }

        if (isDeleting) {
          // Borrando texto
          if (currentText.length > 0) {
            setCurrentText(currentText.slice(0, -1))
          } else {
            // Terminó de borrar, cambiar a la siguiente palabra
            setIsDeleting(false)
            setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length)
          }
        } else {
          // Escribiendo texto
          if (currentText.length < currentWord.length) {
            setCurrentText(currentWord.slice(0, currentText.length + 1))
          } else {
            // Terminó de escribir, pausar por 3 segundos
            setIsPaused(true)
          }
        }
      },
      isPaused ? 3000 : isDeleting ? 100 : 150,
    ) // 3s pausa, 100ms borrar, 150ms escribir

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, isPaused, currentWordIndex, words])

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse text-electric-blue">|</span>
    </span>
  )
}
