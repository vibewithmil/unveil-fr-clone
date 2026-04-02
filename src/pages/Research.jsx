import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Research() {
  const ref = useRef(null)
  useEffect(() => {
    gsap.fromTo(ref.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', delay: 0.5 })
  }, [])

  return (
    <main className="min-h-[100dvh] bg-[#fafafa]">
      <div ref={ref} className="px-4 pt-28 md:pt-32" style={{ opacity: 0 }}>
        <p className="text-[11px] tracking-[0.12em] uppercase text-[#aaa] mb-10">Research</p>
        <h1 className="text-[42px] md:text-[64px] font-light leading-none tracking-tight text-[#0a0a0a] max-w-2xl">
          Ongoing explorations in AI and visual culture.
        </h1>
        <p className="mt-10 text-[13px] text-[#777] leading-relaxed max-w-[480px]">
          We investigate the intersection of generative systems and human authorship. Our research spans image synthesis, motion, and the evolving grammar of visual communication.
        </p>
      </div>
    </main>
  )
}
