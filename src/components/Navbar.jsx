import { useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'

const NAV_ITEMS = [
  { label: 'UNVEIL', sup: '\u00ae', sub: 'Projects', href: '/' },
  { label: 'Research', href: '/research' },
  { label: 'Studio', href: '/studio' },
  { label: 'Contact', href: 'mailto:contact@unveil.fr', external: true },
]

export default function Navbar() {
  const headerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.4 }
    )
  }, [])

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed top-0 left-0 z-[10] w-full p-1"
      style={{ opacity: 0 }}
    >
      <nav className="flex w-full sm:max-w-[36.25rem]">
        <ul className="flex w-full gap-x-0.5">
          {NAV_ITEMS.map((item, i) => {
            const isActive =
              item.href === '/'
                ? location.pathname === '/' || (!['/', '/research', '/studio'].includes(location.pathname))
                : location.pathname === item.href
            const isFirst = i === 0

            const tabClass = `pointer-events-auto flex w-full items-start gap-x-[2px] rounded-[6px] px-2.5 pt-10 pb-[7px] transition-colors duration-200 ${
              isActive
                ? 'bg-white text-[#0a0a0a]'
                : 'bg-[#efefef] text-[#aaaaaa] hover:bg-[#e8e8e8]'
            }`

            const inner = (
              <>
                <span className="text-[11px] tracking-[0.06em] font-normal leading-none">
                  {item.label}
                </span>
                {item.sup && (
                  <small className="text-[8px] mt-[-0.5px] leading-none">{item.sup}</small>
                )}
                {item.sub && (
                  <span className="hidden md:flex text-[11px] tracking-[0.06em] leading-none ml-[2px]">
                    {item.sub}
                  </span>
                )}
              </>
            )

            return (
              <li key={item.href} className={`flex ${isFirst ? 'w-1/4 flex-shrink-0 md:w-[12.5rem]' : 'flex-1'}`}>
                {item.external ? (
                  <a href={item.href} className={tabClass}>
                    {inner}
                  </a>
                ) : (
                  <Link to={item.href} className={tabClass}>
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
