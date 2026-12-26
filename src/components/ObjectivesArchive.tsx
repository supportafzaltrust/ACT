import { useState, useMemo } from 'react';
import { Search, ArrowUpRight, X } from 'lucide-react';
import {
  OBJECTIVE_CATEGORIES,
  ObjectiveCategory,
  STRATEGIC_OBJECTIVES,
  StrategicObjective,
} from '../data/trustData';

interface ObjectivesArchiveProps {
  onSelectObjective: (objective: StrategicObjective) => void;
}

export function ObjectivesArchive({ onSelectObjective }: ObjectivesArchiveProps) {
  const [selectedCategory, setSelectedCategory] = useState<ObjectiveCategory>('All');
  const [query, setQuery] = useState('');

  const filteredObjectives = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return STRATEGIC_OBJECTIVES.filter((obj) => {
      const matchesCategory =
        selectedCategory === 'All' || obj.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return (
        obj.number.includes(trimmed) ||
        obj.title.toLowerCase().includes(trimmed) ||
        obj.summary.toLowerCase().includes(trimmed) ||
        obj.category.toLowerCase().includes(trimmed)
      );
    });
  }, [selectedCategory, query]);

  return (
    <section
      id="objectives"
      className="py-20 sm:py-28 border-t border-[#DCD8CE] bg-[#F9F8F4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-[#DCD8CE]">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-sans font-medium tracking-[0.08em] text-[#7D6237]">
              Charter Mandate · Objectives 01–20
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#181A17]">
              Twenty Strategic Objectives Serving Bangladesh
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-base leading-relaxed text-[#575B54] max-w-xl">
              Every initiative of Afzal Charitable Trust operates under a unified
              charter spanning education, healthcare, humanitarian relief, legal
              aid, heritage preservation, and public utility. Select any objective
              to review its full mandate and participation pathways.
            </p>
          </div>
        </div>

        {/* Functional Filter Controls + Inline Search */}
        <div className="py-6 border-b border-[#DCD8CE] flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter objectives by category"
            className="flex flex-wrap items-center gap-1.5 bg-[#F0EEE8] p-1 rounded-sm"
          >
            {OBJECTIVE_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? STRATEGIC_OBJECTIVES.length
                  : STRATEGIC_OBJECTIVES.filter((o) => o.category === category).length;
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#14452F] text-[#F9F8F4]'
                      : 'text-[#575B54] hover:text-[#181A17] hover:bg-[#E7E3D9]'
                  }`}
                >
                  {category}
                  <span
                    className={`ml-1.5 font-mono tabular-nums text-[11px] ${
                      isActive ? 'text-[#DCE9E2]' : 'text-[#777B73]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="relative w-full xl:w-64">
              <Search
                className="w-4 h-4 text-[#575B54] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search objectives..."
                aria-label="Search strategic objectives"
                className="w-full pl-9 pr-9 py-2 text-sm bg-[#F9F8F4] border border-[#C7C2B6] rounded-sm text-[#181A17] placeholder:text-[#777B73] focus:border-[#14452F] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#575B54] hover:text-[#181A17] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="hidden sm:block text-xs font-mono tabular-nums text-[#575B54] whitespace-nowrap">
              {filteredObjectives.length} / {STRATEGIC_OBJECTIVES.length}
            </p>
          </div>
        </div>

        {/* Hairline-Divided Editorial Ledger Grid */}
        {filteredObjectives.length === 0 ? (
          <div className="py-16 text-center space-y-3 border-b border-[#DCD8CE]">
            <p className="font-serif text-2xl text-[#181A17]">
              No objectives match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="text-sm font-medium text-[#14452F] underline underline-offset-4 hover:text-[#0E3222] cursor-pointer"
            >
              Show all 20 objectives
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2">
            {filteredObjectives.map((obj, idx) => {
              const isRightColumn = idx % 2 === 1;
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => onSelectObjective(obj)}
                  className={`group text-left py-8 px-1 sm:px-6 border-b border-[#DCD8CE] transition-colors hover:bg-[#F0EEE8]/70 cursor-pointer flex flex-col justify-between gap-5 ${
                    isRightColumn ? 'md:border-l md:border-[#DCD8CE]' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-[#575B54]">
                        <span className="font-mono tabular-nums font-medium text-[#14452F]">
                          {obj.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{obj.category}</span>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#777B73] group-hover:text-[#14452F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[26px] font-semibold leading-[1.2] text-[#181A17] group-hover:text-[#14452F] transition-colors">
                      {obj.number}. {obj.title}
                    </h3>

                    <p className="text-[15px] leading-[1.65] text-[#454842] max-w-prose">
                      {obj.summary}
                    </p>
                  </div>

                  <span className="text-xs font-medium text-[#14452F] tracking-wide underline decoration-transparent group-hover:decoration-[#14452F] underline-offset-4 transition-colors">
                    Read charter mandate
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
