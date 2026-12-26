import { useEffect, useState } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ArrowUpRight,
} from 'lucide-react';
import { StrategicObjective, TRUST_INFO } from '../data/trustData';
import { ResilientImage } from './ResilientImage';

interface ObjectiveDrawerProps {
  objective: StrategicObjective | null;
  allObjectives: StrategicObjective[];
  onClose: () => void;
  onSelectObjective: (objective: StrategicObjective) => void;
  onEngageObjective: (objective: StrategicObjective) => void;
}

export function ObjectiveDrawer({
  objective,
  allObjectives,
  onClose,
  onSelectObjective,
  onEngageObjective,
}: ObjectiveDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [objective?.id]);

  useEffect(() => {
    if (!objective) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [objective, onClose]);

  if (!objective) return null;

  const currentIndex = allObjectives.findIndex((o) => o.id === objective.id);
  const prevObj =
    currentIndex > 0 ? allObjectives[currentIndex - 1] : allObjectives[allObjectives.length - 1];
  const nextObj =
    currentIndex < allObjectives.length - 1 ? allObjectives[currentIndex + 1] : allObjectives[0];

  const handleCopy = async () => {
    const text = `${TRUST_INFO.name} (${TRUST_INFO.registrationNumber})\nObjective ${objective.number}: ${objective.title}\n${objective.summary}\nContact: ${TRUST_INFO.email} | Hotline: ${TRUST_INFO.hotline}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-objective-title"
    >
      <div
        className="fixed inset-0 bg-[#181A17]/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#F9F8F4] h-full overflow-y-auto border-l border-[#DCD8CE] flex flex-col">
        <div className="sticky top-0 z-20 bg-[#F9F8F4]/95 backdrop-blur-sm border-b border-[#DCD8CE] px-6 sm:px-10 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#575B54] font-sans">
            <span className="font-mono tabular-nums text-[#14452F] font-medium">
              Objective {objective.number} of 20
            </span>
            <span aria-hidden="true">·</span>
            <span>{objective.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close objective dossier"
            className="inline-flex items-center justify-center w-10 h-10 text-[#181A17] hover:bg-[#F0EEE8] rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-10 py-8 sm:py-10 flex-1 space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-sm tabular-nums text-[#7D6237]">
              Charter Reference · {TRUST_INFO.registrationNumber}-{objective.number}
            </p>
            <h2
              id="drawer-objective-title"
              className="font-serif text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#181A17]"
            >
              {objective.number}. {objective.title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#3B3E38]">
              {objective.summary}
            </p>
          </div>

          {objective.image && (
            <figure className="space-y-2.5">
              <div className="overflow-hidden bg-[#F0EEE8] aspect-[4/3]">
                <ResilientImage
                  src={objective.image}
                  alt={objective.imageCaption || objective.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={objective.title}
                />
              </div>
              {objective.imageCaption && (
                <figcaption className="text-xs font-serif italic text-[#575B54]">
                  {objective.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="border-t border-[#DCD8CE] pt-7 space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-[#181A17]">
              Operational Mandate & Scope
            </h3>
            <ul className="space-y-4">
              {objective.extendedScope.map((item, idx) => (
                <li
                  key={idx}
                  className="flex gap-4 text-[15px] leading-relaxed text-[#3B3E38] pb-4 border-b border-[#DCD8CE]/60 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs tabular-nums text-[#14452F] pt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F0EEE8] p-6 sm:p-7 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-[#181A17]">
              How You Can Participate
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3B3E38]">
              {objective.engagementNote}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onEngageObjective(objective)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#F9F8F4] bg-[#14452F] hover:bg-[#0E3222] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Support or Volunteer</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#181A17] border border-[#C7C2B6] hover:border-[#14452F] hover:text-[#14452F] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#14452F]" />
                    <span>Summary Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#DCD8CE] bg-[#F0EEE8]/60 px-6 sm:px-10 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectObjective(prevObj)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#575B54] hover:text-[#14452F] transition-colors cursor-pointer min-w-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {prevObj.number}. {prevObj.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectObjective(nextObj)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#575B54] hover:text-[#14452F] transition-colors cursor-pointer min-w-0"
          >
            <span className="truncate text-right">
              {nextObj.number}. {nextObj.title}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
