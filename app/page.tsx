'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useCaniupezData } from '@/hooks/useCaniupezData'
import { HeroSection } from '@/components/HeroSection'
import { Module1 } from '@/components/Module1'
import { Module2 } from '@/components/Module2'
import { Module3 } from '@/components/Module3'
type Section = 'hero' | 'module1' | 'module2' | 'module3'

const particles = Array.from({ length: 18 }).map((_, i) => ({
  top: `${(i * 53) % 100}%`,
  left: `${(i * 37) % 100}%`,
  size: 4 + (i % 3) * 2,
  duration: 3 + (i % 4),
  delay: i * 0.2,
}))

const nodes: [number, number][] = [
  [120, 160], [420, 200], [760, 220],
  [300, 560], [650, 520], [820, 360],
  [340, 870], [700, 850],
]

function AnimatedBackground() {
  const { scrollYProgress } = useScroll()

  // Capas con distinta velocidad de desplazamiento -> efecto parallax
  const yBlob1 = useTransform(scrollYProgress, [0, 1], [0, -220])
  const yBlob2 = useTransform(scrollYProgress, [0, 1], [0, 260])
  const yBlob3 = useTransform(scrollYProgress, [0, 1], [0, -160])
  const yBlob4 = useTransform(scrollYProgress, [0, 1], [0, 200])
  const yBlob5 = useTransform(scrollYProgress, [0, 1], [0, -180])

  // La grilla gira/escala levemente a medida que se scrollea
  const gridRotate = useTransform(scrollYProgress, [0, 1], [0, 6])
  const gridScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  // Barra de "escaneo" que recorre la pantalla
  const scanY = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  // Las líneas de tendencia se van "dibujando" en tramos distintos del scroll
  const line1 = useTransform(scrollYProgress, [0, 0.4], [0, 1])
  const line2 = useTransform(scrollYProgress, [0.25, 0.65], [0, 1])
  const line3 = useTransform(scrollYProgress, [0.55, 0.95], [0, 1])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none [&_*]:pointer-events-none bg-gradient-to-b from-slate-50 via-blue-50 to-slate-100">
      {/* Grilla de puntos tipo "hoja de datos" */}
      <motion.svg
        className="absolute inset-0 w-full h-full opacity-[0.35]"
        style={{ rotate: gridRotate, scale: gridScale }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="dataGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" className="fill-blue-300" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dataGrid)" />
      </motion.svg>

      {/* Barra de escaneo que recorre la pantalla mientras se scrollea */}
      <motion.div
        className="absolute left-0 w-full h-48 bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent blur-2xl"
        style={{ top: scanY }}
      />

      {/* Líneas de tendencia que se dibujan progresivamente + nodos pulsantes */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.4]"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="trendLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        <motion.path
          d="M -50 120 L 120 160 L 260 60 L 420 200 L 580 90 L 760 220 L 920 130 L 1050 180"
          fill="none"
          stroke="url(#trendLine)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ pathLength: line1 }}
        />
        <motion.path
          d="M -50 480 L 140 440 L 300 560 L 480 390 L 650 520 L 820 360 L 1050 460"
          fill="none"
          stroke="url(#trendLine)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ pathLength: line2 }}
        />
        <motion.path
          d="M -50 830 L 160 790 L 340 870 L 520 750 L 700 850 L 880 730 L 1050 800"
          fill="none"
          stroke="url(#trendLine)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ pathLength: line3 }}
        />

        {nodes.map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="6"
            fill="#0ea5e9"
            animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
          />
        ))}
      </svg>

      {/* Manchas de luz con parallax: cada una se mueve a distinta velocidad */}
      <motion.div style={{ y: yBlob1 }} className="absolute -top-10 left-[-5%] w-[28rem] h-[28rem] bg-blue-500/20 rounded-full blur-3xl" />
      <motion.div style={{ y: yBlob2 }} className="absolute top-[20%] right-[-8%] w-[26rem] h-[26rem] bg-cyan-400/20 rounded-full blur-3xl" />
      <motion.div style={{ y: yBlob3 }} className="absolute top-[45%] left-[10%] w-[22rem] h-[22rem] bg-slate-500/10 rounded-full blur-3xl" />
      <motion.div style={{ y: yBlob4 }} className="absolute top-[68%] right-[5%] w-[24rem] h-[24rem] bg-blue-400/20 rounded-full blur-3xl" />
      <motion.div style={{ y: yBlob5 }} className="absolute bottom-[-8%] left-[20%] w-[26rem] h-[26rem] bg-cyan-500/15 rounded-full blur-3xl" />

      {/* Partículas flotantes tipo "puntos de datos" */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-400/40"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={{ y: [0, -18, 0], opacity: [0.25, 0.8, 0.25] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Oleaje sutil en el fondo, guiño a la pesquera */}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-[0.14]"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 100 C 240 40, 480 160, 720 100 C 960 40, 1200 160, 1440 100 L1440 200 L0 200 Z"
          fill="#0284c7"
        />
      </svg>
    </div>
  )
}

export default function Page() {
  const [currentSection, setCurrentSection] = useState<Section>('hero')
  const { rawData, cleanedData, loading } = useCaniupezData()
  const sectionsRef = useRef<{ [key: string]: HTMLDivElement | null }>({})

  useEffect(() => {
    let savedScrollY = window.scrollY

    const restoreScroll = () => {
      if (Math.abs(window.scrollY - savedScrollY) > 2) {
        window.scrollTo(0, savedScrollY)
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof HTMLIFrameElement) {
        savedScrollY = window.scrollY

        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur()
        }
      }
    }

    const handleFocusIn = (event: FocusEvent) => {
      if (event.target instanceof HTMLIFrameElement) {
        restoreScroll()
        requestAnimationFrame(restoreScroll)
        window.setTimeout(restoreScroll, 0)
        window.setTimeout(restoreScroll, 50)
        window.setTimeout(restoreScroll, 150)
      }
    }

    window.addEventListener('pointerdown', handlePointerDown, true)
    window.addEventListener('focusin', handleFocusIn, true)

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown, true)
      window.removeEventListener('focusin', handleFocusIn, true)
    }
  }, [])

  const scrollToSection = (section: Section) => {
    setCurrentSection(section)

    // Evita que un botón fuera de pantalla conserve el foco y provoque
    // saltos al inicio al hacer clic en áreas vacías.
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }

    const element = sectionsRef.current[section]
    if (element) {
      const offset = 80 // Altura de la navbar
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 mx-auto border-4 border-border border-t-accent rounded-full animate-spin" />
          <p className="text-muted-foreground">Cargando datos de Cañiupez...</p>
        </div>
      </main>
    )
  }

  if (!rawData.length || !cleanedData.length) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <p className="text-destructive">Error al cargar los datos</p>
          <p className="text-muted-foreground text-sm">Por favor, intenta recargar la página</p>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-background text-foreground relative">
      {/* Background decoration - tema análisis de datos, con parallax al scrollear */}
      <AnimatedBackground />
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="font-bold text-lg text-primary hover:text-accent transition-colors"
          >
            Cañiupez
          </button>
          <div className="hidden md:flex items-center gap-6">
            {[
              { label: 'Inicio', value: 'hero' },
              { label: 'Módulo 1', value: 'module1' },
              { label: 'Módulo 2', value: 'module2' },
              { label: 'Módulo 3', value: 'module3' },
            ].map(({ label, value }) => (
              <button
                type="button"
                key={value}
                onClick={() => scrollToSection(value as Section)}
                className={`text-sm font-medium transition-colors ${
                  currentSection === value
                    ? 'text-accent'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div ref={(el) => (sectionsRef.current['hero'] = el)} className="scroll-mt-20">
        <HeroSection onNext={() => scrollToSection('module1')} />
      </div>

      {/* Module 1 */}
      <div ref={(el) => (sectionsRef.current['module1'] = el)} className="scroll-mt-20">
        <Module1 rawData={rawData} onNext={() => scrollToSection('module2')} />
      </div>

      {/* Module 2 */}
      <div ref={(el) => (sectionsRef.current['module2'] = el)} className="scroll-mt-20">
        <Module2 cleanedData={cleanedData} onNext={() => scrollToSection('module3')} />
      </div>

      {/* Module 3 */}
      <div ref={(el) => (sectionsRef.current['module3'] = el)} className="scroll-mt-20">
        <Module3 onNext={() => scrollToSection('hero')} />
      </div>
    </main>
  )
}
