import { useEffect, useRef, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import * as THREE from 'three'
import gsap from 'gsap'
import { projects } from '../data/projects'

// Build a looped list of ~22 cards to fill the cascade
const CARD_COUNT = 22
const cardItems = Array.from({ length: CARD_COUNT }, (_, i) => projects[i % projects.length])

export default function Home() {
  const canvasRef = useRef(null)
  const [view, setView] = useState('overview')
  const navigate = useNavigate()

  // ─── Three.js scene ────────────────────────────────────────────────────────
  useEffect(() => {
    if (view !== 'overview') return

    const canvas = canvasRef.current
    if (!canvas) return

    const W = window.innerWidth
    const H = window.innerHeight

    // Scene + camera
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 200)
    camera.position.set(0, 0, 9)

    // Renderer – transparent bg so the #fafafa body shows through
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    // ── Card meshes ─────────────────────────────────────────────────────────
    const loader = new THREE.TextureLoader()
    loader.crossOrigin = 'anonymous'
    const meshes = []

    cardItems.forEach((project, i) => {
      const t = i / (CARD_COUNT - 1) // 0 → 1

      // Geometry: 4:3 ish cards
      const geo = new THREE.PlaneGeometry(3.0, 2.0)

      // Start with a warm gray until texture loads
      const mat = new THREE.MeshBasicMaterial({
        color: 0xdddddd,
        transparent: true,
        opacity: 1,
        side: THREE.FrontSide,
      })

      const mesh = new THREE.Mesh(geo, mat)

      // Diagonal cascade: front-left-bottom → back-right-top
      mesh.position.set(
        THREE.MathUtils.lerp(-4.5, 5.0, t),   // left → right
        THREE.MathUtils.lerp(-2.5, 2.8, t),   // bottom → top
        THREE.MathUtils.lerp(3.5, -22, t)     // front → back (Z)
      )

      // All cards share the same tilt — shows perspective face-on from viewer
      mesh.rotation.y = -0.30
      mesh.rotation.x = 0.10

      // Subtle drop shadow via a second slightly-offset black plane
      const shadowGeo = new THREE.PlaneGeometry(3.05, 2.05)
      const shadowMat = new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.12,
        side: THREE.FrontSide,
        depthWrite: false,
      })
      const shadow = new THREE.Mesh(shadowGeo, shadowMat)
      shadow.position.set(0.06, -0.06, -0.01)
      mesh.add(shadow)

      scene.add(mesh)
      meshes.push({ mesh, project, mat })

      // Load real texture asynchronously
      loader.load(
        project.thumbnail,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace
          mat.map = tex
          mat.color.set(0xffffff)
          mat.needsUpdate = true
        },
        undefined,
        () => {} // silently fail, keep gray
      )
    })

    // ── Mouse tracking ──────────────────────────────────────────────────────
    let targetX = 0
    let targetY = 0
    const mouse = new THREE.Vector2()

    const onMouseMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 1.2
      targetY = -(e.clientY / window.innerHeight - 0.5) * 0.7
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMouseMove)

    // ── Raycaster for hover/click ────────────────────────────────────────────
    const raycaster = new THREE.Raycaster()
    let hoveredIdx = -1

    const onClick = () => {
      if (hoveredIdx >= 0) {
        navigate(`/${meshes[hoveredIdx].project.slug}`)
      }
    }
    canvas.addEventListener('click', onClick)

    // ── Animate ──────────────────────────────────────────────────────────────
    let raf
    const allMeshes = meshes.map((m) => m.mesh)

    const animate = () => {
      raf = requestAnimationFrame(animate)

      // Smooth camera parallax
      camera.position.x += (targetX - camera.position.x) * 0.04
      camera.position.y += (targetY - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)

      // Raycasting
      raycaster.setFromCamera(mouse, camera)
      const hits = raycaster.intersectObjects(allMeshes, false)

      const newIdx = hits.length > 0 ? allMeshes.indexOf(hits[0].object) : -1

      if (newIdx !== hoveredIdx) {
        // Un-hover previous
        if (hoveredIdx >= 0) {
          gsap.to(meshes[hoveredIdx].mesh.scale, { x: 1, y: 1, duration: 0.35, ease: 'power2.out' })
          gsap.to(meshes[hoveredIdx].mat, { opacity: 1, duration: 0.35 })
        }
        hoveredIdx = newIdx
        // Hover new
        if (hoveredIdx >= 0) {
          gsap.to(meshes[hoveredIdx].mesh.scale, { x: 1.04, y: 1.04, duration: 0.35, ease: 'power2.out' })
          canvas.style.cursor = 'pointer'
        } else {
          canvas.style.cursor = 'default'
        }
      }

      renderer.render(scene, camera)
    }
    animate()

    // ── Fade in the whole canvas ─────────────────────────────────────────────
    gsap.fromTo(canvas, { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'power2.out', delay: 0.6 })

    // ── Resize ───────────────────────────────────────────────────────────────
    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      canvas.removeEventListener('click', onClick)
      meshes.forEach(({ mesh, mat }) => {
        mesh.geometry.dispose()
        if (mat.map) mat.map.dispose()
        mat.dispose()
      })
      renderer.dispose()
    }
  }, [view, navigate])

  // ─── INDEX list fade in ───────────────────────────────────────────────────
  useEffect(() => {
    if (view !== 'index') return
    gsap.fromTo('.index-row',
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.04, ease: 'power2.out', delay: 0.1 }
    )
  }, [view])

  const switchView = useCallback((v) => setView(v), [])

  return (
    <div className="relative min-h-[100dvh] bg-[#fafafa]">

      {/* ── OVERVIEW: Three.js canvas ── */}
      {view === 'overview' && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 w-full h-full"
          style={{ opacity: 0 }}
        />
      )}

      {/* ── INDEX: list view ── */}
      {view === 'index' && (
        <div className="pt-24 md:pt-28 px-4 md:px-6 pb-20">
          {/* Column headers */}
          <div className="grid grid-cols-[64px_1fr_1fr] md:grid-cols-[96px_1fr_1fr] text-[10px] tracking-[0.14em] uppercase text-[#bbb] pb-3 mb-1">
            <span>Year</span>
            <span>Project</span>
            <span>Category</span>
          </div>

          {/* Rows */}
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => navigate(`/${project.slug}`)}
              className="index-row grid grid-cols-[64px_1fr_1fr] md:grid-cols-[96px_1fr_1fr] py-3 border-t border-[#ebebeb] cursor-pointer group"
              style={{ opacity: 0 }}
            >
              <span className="text-[12px] text-[#aaa] group-hover:text-[#0a0a0a] transition-colors duration-200">
                {project.year}
              </span>
              <span className="text-[12px] text-[#0a0a0a] group-hover:opacity-60 transition-opacity duration-200">
                {project.title}
              </span>
              <span className="text-[12px] text-[#aaa] group-hover:text-[#0a0a0a] transition-colors duration-200">
                {project.tags.join(' / ')}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* ── OVERVIEW / INDEX toggle — fixed bottom-right ── */}
      <div className="fixed right-1 bottom-1 z-[30] flex items-center h-[40px] rounded-[6px] overflow-hidden border border-[#e0e0e0] bg-white/90 backdrop-blur-sm">
        <button
          onClick={() => switchView('overview')}
          className={`h-full px-4 text-[10px] tracking-[0.12em] uppercase transition-colors duration-200 ${
            view === 'overview' ? 'text-[#0a0a0a]' : 'text-[#bbb] hover:text-[#666]'
          }`}
        >
          Overview
        </button>
        <div className="w-px h-5 bg-[#e0e0e0]" />
        <button
          onClick={() => switchView('index')}
          className={`h-full px-4 text-[10px] tracking-[0.12em] uppercase transition-colors duration-200 ${
            view === 'index' ? 'text-[#0a0a0a]' : 'text-[#bbb] hover:text-[#666]'
          }`}
        >
          Index
        </button>
      </div>
    </div>
  )
}
