import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Studio() {
  const ref = useRef(null)
  useEffect(() => {
    gsap.fromTo(ref.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', delay: 0.5 })
  }, [])

  return (
    <main className="min-h-[100dvh] bg-[#fafafa]">
      <div ref={ref} className="px-4 pt-28 md:pt-32" style={{ opacity: 0 }}>
        <p className="text-[11px] tracking-[0.12em] uppercase text-[#aaa] mb-10">Studio</p>
        <h1 className="text-[42px] md:text-[64px] font-light leading-none tracking-tight text-[#0a0a0a] max-w-2xl">
          UNVEIL® is a creative studio using technology to expand human creativity.
        </h1>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-xl">
          <div>
            <p className="text-[11px] tracking-[0.1em] uppercase text-[#aaa] mb-4">Services</p>
            <ul className="space-y-2 text-[13px] text-[#555]">
              <li>AI Direction</li>
              <li>Campaign</li>
              <li>Film</li>
              <li>Photography</li>
              <li>Graphic Identity</li>
              <li>Book Design</li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.1em] uppercase text-[#aaa] mb-4">Location</p>
            <p className="text-[13px] text-[#555] leading-loose">
              25 Rue Henry Monnier<br />
              75009 Paris, France
            </p>
            <p className="text-[11px] tracking-[0.1em] uppercase text-[#aaa] mt-8 mb-4">Contact</p>
            <a href="mailto:contact@unveil.fr" className="text-[13px] text-[#555] hover:text-[#0a0a0a] transition-colors duration-200">
              contact@unveil.fr
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
