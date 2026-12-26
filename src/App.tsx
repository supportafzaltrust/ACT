import { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  FEATURED_PILLARS,
  GOVERNANCE_PRINCIPLES,
  HERO_MEDIA,
  STRATEGIC_OBJECTIVES,
  StrategicObjective,
  TRUST_INFO,
} from './data/trustData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { ObjectivesArchive } from './components/ObjectivesArchive';
import { ObjectiveDrawer } from './components/ObjectiveDrawer';
import { GetInvolvedSection } from './components/GetInvolvedSection';
import { Footer } from './components/Footer';
import { TrustSeal } from './components/TrustSeal';
import { ChatWidget } from './components/ChatWidget';

export default function App() {
  const [activeObjective, setActiveObjective] =
    useState<StrategicObjective | null>(null);
  const [preselectedObjectiveId, setPreselectedObjectiveId] = useState<
    string | undefined
  >(undefined);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEngageObjective = (objective: StrategicObjective) => {
    setPreselectedObjectiveId(objective.id);
    setActiveObjective(null);
    setTimeout(() => {
      scrollToSection('contact');
    }, 100);
  };

  const openPillar = (objectiveIds: string[]) => {
    const target = STRATEGIC_OBJECTIVES.find((o) => o.id === objectiveIds[0]);
    if (target) setActiveObjective(target);
  };

  const leadPillar = FEATURED_PILLARS[0];
  const secondaryPillars = FEATURED_PILLARS.slice(1);

  return (
    <div id="top" className="min-h-screen bg-[#F9F8F4] text-[#181A17]">
      {/* Subtle Editorial Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-[#14452F] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Header onSupportClick={() => scrollToSection('contact')} />

      <main>
        {/* 1. Institutional Hero & Operational Utility Ribbon */}
        <section className="pt-10 sm:pt-14 pb-0 bg-[#F9F8F4]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-12 sm:pb-16">
              <div className="lg:col-span-6 flex flex-col justify-between gap-10">
                <div className="space-y-6">
                  <p className="text-xs font-sans font-medium tracking-[0.06em] text-[#575B54]">
                    {TRUST_INFO.address}
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-[#7D6237]">
                      Reg. No. {TRUST_INFO.registrationNumber}
                    </span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span className="tabular-nums">
                      Est. {TRUST_INFO.established}
                    </span>
                  </p>

                  <h1 className="font-serif text-[clamp(2.6rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#181A17]">
                    Uplifting communities with dignity, care, and lasting purpose
                  </h1>

                  <p className="text-base sm:text-lg leading-[1.7] text-[#454842] max-w-xl">
                    Afzal Charitable Trust is a nonprofit organization based in
                    Bogura, Bangladesh, advancing education, healthcare, poverty
                    relief, legal protection, and sustainable community welfare
                    guided by transparency and non-discrimination.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('objectives')}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#F9F8F4] bg-[#14452F] hover:bg-[#0E3222] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore 20 Objectives</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#mission"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#181A17] hover:text-[#14452F] border-b border-[#181A17]/30 hover:border-[#14452F] pb-1 transition-colors whitespace-nowrap shrink-0"
                  >
                    Read Mission & Vision
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <figure className="flex flex-col flex-1">
                  <div className="relative overflow-hidden bg-[#ECE8DF] flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-[440px]">
                    <ResilientImage
                      src={HERO_MEDIA.src}
                      alt={HERO_MEDIA.alt}
                      className="w-full h-full object-cover object-center"
                      fallbackTitle="Afzal Charitable Trust — Education & Community Library"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs font-serif italic text-[#575B54]">
                    {HERO_MEDIA.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* Operational Utility Strip (Full-Width Row Below Hero Split) */}
          <div className="border-t border-b border-[#DCD8CE] bg-[#F0EEE8]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D0CBC0]">
              <div className="py-5 pr-4 lg:pr-8">
                <p className="text-xs text-[#575B54]">Registration Number</p>
                <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#181A17]">
                  {TRUST_INFO.registrationNumber}
                </p>
              </div>
              <div className="py-5 pl-4 lg:px-8">
                <p className="text-xs text-[#575B54]">Year Established</p>
                <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#181A17]">
                  {TRUST_INFO.established}
                </p>
              </div>
              <div className="py-5 pr-4 lg:px-8">
                <p className="text-xs text-[#575B54]">Strategic Mandate</p>
                <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#181A17]">
                  20 Objectives
                </p>
              </div>
              <div className="py-5 pl-4 lg:pl-8">
                <p className="text-xs text-[#575B54]">Public Hotline</p>
                <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#14452F]">
                  <a
                    href={`tel:${TRUST_INFO.hotline}`}
                    className="hover:underline underline-offset-4"
                  >
                    {TRUST_INFO.hotline}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Mission & Vision — Asymmetric Editorial Reading Canvas */}
        <section id="mission" className="py-20 sm:py-28 bg-[#F9F8F4]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left: Verbatim Mission & Vision Prose */}
              <div className="lg:col-span-8 space-y-14">
                <article className="space-y-5">
                  <div className="pb-4 border-b border-[#DCD8CE] flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181A17]">
                      Our Mission
                    </h2>
                    <span className="text-xs font-mono tabular-nums text-[#7D6237]">
                      Section I
                    </span>
                  </div>
                  <p className="drop-cap text-base sm:text-[17px] leading-[1.85] text-[#2F322D] max-w-prose">
                    {TRUST_INFO.mission}
                  </p>
                </article>

                <article className="space-y-5">
                  <div className="pb-4 border-b border-[#DCD8CE] flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#181A17]">
                      Our Vision
                    </h2>
                    <span className="text-xs font-mono tabular-nums text-[#7D6237]">
                      Section II
                    </span>
                  </div>
                  <p className="drop-cap text-base sm:text-[17px] leading-[1.85] text-[#2F322D] max-w-prose">
                    {TRUST_INFO.vision}
                  </p>
                </article>

                <blockquote className="py-8 border-t border-b border-[#DCD8CE] max-w-2xl">
                  <p className="font-serif italic text-2xl sm:text-[28px] leading-[1.35] text-[#181A17]">
                    “Guided by transparency, non-discrimination, and
                    collaboration, we work tirelessly to build a brighter,
                    healthier, and more prosperous future for all.”
                  </p>
                  <footer className="mt-4 text-xs font-sans text-[#575B54]">
                    Founding Charter · {TRUST_INFO.name} ·{' '}
                    {TRUST_INFO.registrationNumber}
                  </footer>
                </blockquote>
              </div>

              {/* Right: Institutional Registry Metadata Margin Column */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-[#F0EEE8] p-7 sm:p-8 space-y-6">
                <div className="flex flex-col items-center text-center pb-5 border-b border-[#D0CBC0] space-y-4">
                  <TrustSeal sizeClass="w-28 h-28 sm:w-32 sm:h-32" className="shadow-sm" />
                  <h3 className="font-serif text-2xl font-semibold text-[#181A17]">
                    Trust Registry Record
                  </h3>
                </div>
                <dl className="divide-y divide-[#D0CBC0] text-sm">
                  <div className="py-3.5 flex flex-col gap-1">
                    <dt className="text-xs text-[#575B54]">Organization</dt>
                    <dd className="font-medium text-[#181A17]">
                      {TRUST_INFO.name}
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col gap-1">
                    <dt className="text-xs text-[#575B54]">
                      Registered Number
                    </dt>
                    <dd className="font-mono tabular-nums font-medium text-[#14452F]">
                      {TRUST_INFO.registrationNumber}
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col gap-1">
                    <dt className="text-xs text-[#575B54]">Established</dt>
                    <dd className="font-mono tabular-nums font-medium text-[#181A17]">
                      {TRUST_INFO.established}
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col gap-1">
                    <dt className="text-xs text-[#575B54]">Headquarters</dt>
                    <dd className="font-medium text-[#181A17]">
                      {TRUST_INFO.address}
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col gap-1">
                    <dt className="text-xs text-[#575B54]">Official Email</dt>
                    <dd className="font-medium text-[#181A17] break-all">
                      <a
                        href={`mailto:${TRUST_INFO.email}`}
                        className="hover:text-[#14452F] underline decoration-[#B8B2A5] underline-offset-4"
                      >
                        {TRUST_INFO.email}
                      </a>
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col gap-1">
                    <dt className="text-xs text-[#575B54]">Hotline</dt>
                    <dd className="font-mono tabular-nums font-medium text-[#181A17]">
                      <a
                        href={`tel:${TRUST_INFO.hotline}`}
                        className="hover:text-[#14452F]"
                      >
                        {TRUST_INFO.hotline}
                      </a>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* 3. Program Spotlights — 3-Tier Editorial Showcase */}
        <section
          id="spotlights"
          className="py-20 sm:py-28 border-t border-[#DCD8CE] bg-[#F0EEE8]/65"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DCD8CE]">
              <div className="space-y-3">
                <p className="text-xs font-sans font-medium tracking-[0.08em] text-[#7D6237]">
                  Program Spotlights
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#181A17]">
                  Compassionate Action in the Field
                </h2>
              </div>
              <a
                href="#objectives"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14452F] hover:text-[#0E3222] whitespace-nowrap shrink-0"
              >
                <span>View full 20-objective index</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Lead Feature */}
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col">
                <figure className="flex-1 flex flex-col">
                  <div className="overflow-hidden bg-[#E5E0D5] aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[380px]">
                    <ResilientImage
                      src={leadPillar.image}
                      alt={leadPillar.imageAlt}
                      className="w-full h-full object-cover object-center hover:scale-[1.02] transition-transform duration-300"
                      fallbackTitle={leadPillar.title}
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs font-serif italic text-[#575B54]">
                    {leadPillar.caption}
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
                <p className="text-xs font-sans font-medium text-[#575B54]">
                  {leadPillar.kicker}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#181A17]">
                  {leadPillar.title}
                </h3>
                <p className="text-[15px] sm:text-base leading-[1.75] text-[#454842]">
                  {leadPillar.deck}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openPillar(leadPillar.linkedObjectiveIds)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#14452F] border-b border-[#14452F] pb-1 hover:text-[#0E3222] transition-colors cursor-pointer"
                  >
                    <span>Explore objective details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* Secondary 3-Column Feature Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#DCD8CE]">
              {secondaryPillars.map((pillar) => (
                <article
                  key={pillar.id}
                  className="flex flex-col h-full group"
                >
                  <button
                    type="button"
                    onClick={() => openPillar(pillar.linkedObjectiveIds)}
                    className="text-left flex flex-col flex-1 cursor-pointer"
                  >
                    <figure className="space-y-2.5">
                      <div className="overflow-hidden bg-[#E5E0D5] aspect-[4/3]">
                        <ResilientImage
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                          fallbackTitle={pillar.title}
                        />
                      </div>
                      <figcaption className="text-xs font-serif italic text-[#575B54]">
                        {pillar.caption}
                      </figcaption>
                    </figure>

                    <div className="mt-5 flex-1 flex flex-col space-y-3">
                      <p className="text-xs font-sans text-[#575B54]">
                        {pillar.kicker}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold leading-[1.2] text-[#181A17] group-hover:text-[#14452F] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-[1.65] text-[#454842] flex-1">
                        {pillar.deck}
                      </p>
                      <span className="pt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#14452F] underline decoration-transparent group-hover:decoration-[#14452F] underline-offset-4 transition-colors">
                        Read charter mandate
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Complete Interactive Index of All 20 Strategic Objectives */}
        <ObjectivesArchive
          onSelectObjective={(objective) => setActiveObjective(objective)}
        />

        {/* 5. Founding Governance Principles */}
        <section
          id="governance"
          className="py-20 sm:py-24 border-t border-[#DCD8CE] bg-[#F9F8F4]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-sans font-medium tracking-[0.08em] text-[#7D6237]">
                Stewardship & Ethics
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#181A17]">
                Guiding Principles of Governance
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#DCD8CE]">
              {GOVERNANCE_PRINCIPLES.map((item, idx) => (
                <div
                  key={item.index}
                  className={`py-8 space-y-4 border-b lg:border-b-0 border-[#DCD8CE] ${
                    idx > 0 ? 'lg:border-l lg:border-[#DCD8CE] lg:pl-7' : ''
                  } ${idx < GOVERNANCE_PRINCIPLES.length - 1 ? 'lg:pr-7' : ''}`}
                >
                  <p className="font-serif text-3xl font-medium text-[#14452F]">
                    {item.index}.
                  </p>
                  <h3 className="font-serif text-2xl font-semibold leading-[1.2] text-[#181A17]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-[#454842]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Get Involved & Direct Secretariat Contact */}
        <GetInvolvedSection preselectedObjectiveId={preselectedObjectiveId} />
      </main>

      <Footer />

      <ObjectiveDrawer
        objective={activeObjective}
        allObjectives={STRATEGIC_OBJECTIVES}
        onClose={() => setActiveObjective(null)}
        onSelectObjective={(objective) => setActiveObjective(objective)}
        onEngageObjective={handleEngageObjective}
      />

      <ChatWidget />
    </div>
  );
}
