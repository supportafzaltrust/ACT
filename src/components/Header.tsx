import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { TrustSeal } from './TrustSeal';

interface HeaderProps {
  onSupportClick: () => void;
}

const NAV_LINKS = [
  { label: 'Mission', href: '#mission' },
  { label: 'Programs', href: '#spotlights' },
  { label: 'Objectives', href: '#objectives' },
  { label: 'Governance', href: '#governance' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onSupportClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F9F8F4]/95 backdrop-blur-sm border-[#DCD8CE]'
          : 'bg-[#F9F8F4] border-[#DCD8CE]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-3 font-serif text-xl sm:text-2xl font-semibold tracking-[-0.01em] text-[#181A17] hover:text-[#14452F] transition-colors whitespace-nowrap shrink-0"
        >
          <TrustSeal sizeClass="w-9 h-9 sm:w-10 sm:h-10" />
          <span>{TRUST_INFO.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#575B54] hover:text-[#14452F] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#14452F] hover:after:w-full after:transition-all after:duration-200 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSupportClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#F9F8F4] bg-[#14452F] hover:bg-[#0E3222] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get Involved
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#181A17] hover:bg-[#F0EEE8] rounded-sm transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCD8CE] bg-[#F9F8F4] px-5 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-[#181A17] hover:text-[#14452F] border-b border-[#DCD8CE]/60"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onSupportClick();
            }}
            className="mt-5 w-full py-3 text-sm font-medium text-[#F9F8F4] bg-[#14452F] hover:bg-[#0E3222] transition-colors rounded-sm cursor-pointer"
          >
            Get Involved
          </button>
        </div>
      )}
    </header>
  );
}
