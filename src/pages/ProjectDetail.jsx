import { useEffect, useRef } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  const headerRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    // Header content fade/slide in
    if (headerRef.current) {
      const els = headerRef.current.querySelectorAll('[data-reveal]')
      gsap.fromTo(
        els,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out', delay: 0.5 }
      )
    }

    // Scroll-reveal each visual
    const visuals = document.querySelectorAll('.proj-visual')
    visuals.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [slug])

  if (!project) return <Navigate to="/" replace />

  return (
    <main className="min-h-[100dvh] bg-[#fafafa] pb-32">

      {/* ── Header area: title left, description right ── */}
      <div ref={headerRef} className="px-4 md:px-6 pt-24 md:pt-28 pb-12 md:pb-16">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 md:gap-16">

          {/* Left: project title (small caps) */}
          <div data-reveal>
            <p className="text-[10px] tracking-[0.14em] uppercase text-[#aaa] mb-3">
              {project.year}
            </p>
            <h1 className="text-[13px] tracking-[0.1em] uppercase text-[#0a0a0a] font-normal">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tags.map((tag) => (
                <span key={tag} className="text-[10px] tracking-[0.08em] uppercase text-[#aaa]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: description */}
          {project.description && (
            <p
              data-reveal
              className="text-[13px] text-[#777] leading-relaxed max-w-[380px] md:text-right"
            >
              {project.description}
            </p>
          )}
        </div>
      </div>

      {/* ── Visuals ── */}
      <div className="space-y-1 md:space-y-1.5">

        {/* Cover: full bleed */}
        <div className="proj-visual w-full overflow-hidden" style={{ opacity: 0 }}>
          <img
            src={project.cover}
            alt={project.title}
            className="w-full object-cover"
            style={{ aspectRatio: '16/9' }}
          />
        </div>

        {/* Rest of visuals: alternating widths for editorial feel */}
        {project.visuals.map((src, i) => {
          const layout =
            i % 4 === 0
              ? 'w-full'                         // full width
              : i % 4 === 1
              ? 'w-full md:w-[65%]'             // left-leaning
              : i % 4 === 2
              ? 'w-full md:w-[65%] md:ml-auto'  // right-leaning
              : 'w-full md:w-[48%]'             // half

          return (
            <div key={i} className={`proj-visual overflow-hidden px-0 ${layout}`} style={{ opacity: 0 }}>
              <img
                src={src}
                alt={`${project.title} — ${i + 1}`}
                className="w-full object-cover"
              />
            </div>
          )
        })}
      </div>

      {/* ── Back link ── */}
      <div className="px-4 md:px-6 pt-16">
        <Link
          to="/"
          className="text-[11px] tracking-[0.1em] uppercase text-[#aaa] hover:text-[#0a0a0a] transition-colors duration-200"
        >
          All Projects
        </Link>
      </div>
    </main>
  )
}
