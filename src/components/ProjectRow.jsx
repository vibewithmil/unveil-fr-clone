import { Link } from 'react-router-dom'

export default function ProjectRow({ project, index, onMouseEnter, onMouseLeave }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="project-row block border-b border-[#ebebeb] group"
      onMouseEnter={() => onMouseEnter(project)}
      onMouseLeave={onMouseLeave}
      style={{ opacity: 0, transform: 'translateY(20px)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-14 py-6 flex items-center justify-between">
        <h2 className="text-[28px] md:text-[38px] lg:text-[48px] font-light leading-none tracking-tight text-ink group-hover:opacity-60 transition-opacity duration-500">
          {project.title}
        </h2>

        <div className="flex items-center gap-6 shrink-0 ml-4">
          <span className="text-[12px] text-[#999] tabular-nums hidden md:block">
            {project.year}
          </span>
          <div className="hidden md:flex items-center gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] text-[#999] tracking-[0.06em] uppercase border border-[#e0e0e0] px-2 py-[2px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
