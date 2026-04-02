export default function Footer() {
  return (
    <footer className="border-t border-[#ebebeb] mt-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-14 py-10 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <p className="text-[12px] tracking-[0.08em] text-ink font-medium">UNVEIL®</p>
          <p className="text-[12px] text-[#999] mt-1">Contemporary Creative Studio</p>
        </div>

        <div className="flex flex-col md:items-end gap-1">
          <a
            href="mailto:contact@unveil.fr"
            className="text-[12px] text-[#999] hover:text-ink transition-colors duration-300"
          >
            contact@unveil.fr
          </a>
          <a
            href="https://instagram.com/byunveil"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] text-[#999] hover:text-ink transition-colors duration-300"
          >
            @byunveil
          </a>
          <p className="text-[12px] text-[#999]">25 Rue Henry Monnier, 75009 Paris</p>
        </div>
      </div>
    </footer>
  )
}
