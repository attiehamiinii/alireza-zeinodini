import { site } from '../data'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 mix-blend-difference sm:px-12">
      <a
        href="#top"
        className="font-display text-lg italic text-white sm:text-xl"
        data-cursor="Top"
      >
        {site.name}
      </a>
      <nav className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.25em] text-white sm:gap-9 sm:text-xs">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-white after:transition-transform hover:after:scale-x-100">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
