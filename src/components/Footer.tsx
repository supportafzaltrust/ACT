import { TRUST_INFO } from '../data/trustData';
import { TrustSeal } from './TrustSeal';

export function Footer() {
  return (
    <footer className="bg-[#11241B] text-[#E6E5DF] border-t border-[#1D392B]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#254435]">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-3.5 font-serif text-2xl sm:text-3xl font-semibold text-[#F9F8F4] tracking-[-0.01em]"
            >
              <TrustSeal sizeClass="w-12 h-12 sm:w-14 sm:h-14" />
              <span>{TRUST_INFO.name}</span>
            </a>
            <p className="text-sm leading-relaxed text-[#B9C5BE] max-w-sm">
              Dedicated to uplifting underprivileged and vulnerable communities
              across Bangladesh through compassionate service, education,
              healthcare, and sustainable development.
            </p>
            <p className="text-xs font-mono tabular-nums text-[#9DB0A5] pt-1">
              Registered Number: {TRUST_INFO.registrationNumber} · Established{' '}
              {TRUST_INFO.established}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-sans font-semibold tracking-[0.08em] text-[#B9C5BE]">
              Directory
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#mission"
                  className="text-[#E6E5DF] hover:text-white transition-colors"
                >
                  Mission & Vision
                </a>
              </li>
              <li>
                <a
                  href="#spotlights"
                  className="text-[#E6E5DF] hover:text-white transition-colors"
                >
                  Program Spotlights
                </a>
              </li>
              <li>
                <a
                  href="#objectives"
                  className="text-[#E6E5DF] hover:text-white transition-colors"
                >
                  All 20 Strategic Objectives
                </a>
              </li>
              <li>
                <a
                  href="#governance"
                  className="text-[#E6E5DF] hover:text-white transition-colors"
                >
                  Governance Principles
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-[#E6E5DF] hover:text-white transition-colors"
                >
                  Get Involved
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-sans font-semibold tracking-[0.08em] text-[#B9C5BE]">
              Secretariat
            </h3>
            <address className="not-italic space-y-2.5 text-sm text-[#E6E5DF]">
              <p>{TRUST_INFO.address}</p>
              <p>
                <a
                  href={`mailto:${TRUST_INFO.email}`}
                  className="hover:text-white transition-colors underline decoration-[#4F6D5C] underline-offset-4"
                >
                  {TRUST_INFO.email}
                </a>
              </p>
              <p className="font-mono tabular-nums">
                Hotline:{' '}
                <a
                  href={`tel:${TRUST_INFO.hotline}`}
                  className="hover:text-white transition-colors"
                >
                  {TRUST_INFO.hotline}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9DB0A5]">
          <p>
            © {TRUST_INFO.established} {TRUST_INFO.name}. All rights reserved.
          </p>
          <p>{TRUST_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
}
