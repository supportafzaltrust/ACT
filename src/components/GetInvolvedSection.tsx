import { useState, useEffect, FormEvent } from 'react';
import { Check, Copy, Phone, Mail, MapPin, Clock, Trash2 } from 'lucide-react';
import { STRATEGIC_OBJECTIVES, TRUST_INFO } from '../data/trustData';

type InquiryType = 'Support & Pledge' | 'Volunteer' | 'Partnership';

interface SavedInquiry {
  reference: string;
  type: InquiryType;
  objectiveLabel: string;
  fullName: string;
  contact: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'afzal_trust_inquiries_v1';

interface GetInvolvedSectionProps {
  preselectedObjectiveId?: string;
}

export function GetInvolvedSection({
  preselectedObjectiveId,
}: GetInvolvedSectionProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('Support & Pledge');
  const [objectiveId, setObjectiveId] = useState<string>(
    preselectedObjectiveId || 'general'
  );
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [recentReceipt, setRecentReceipt] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);
  const [copiedField, setCopiedField] = useState<'email' | 'hotline' | null>(null);

  useEffect(() => {
    if (preselectedObjectiveId) {
      setObjectiveId(preselectedObjectiveId);
    }
  }, [preselectedObjectiveId]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedInquiries(parsed);
        }
      }
    } catch {
      setSavedInquiries([]);
    }
  }, []);

  const persistInquiries = (items: SavedInquiry[]) => {
    setSavedInquiries(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable in restricted modes
    }
  };

  const handleCopy = async (field: 'email' | 'hotline', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!contact.trim()) {
      setError('Please provide an email address or phone number so our desk can reach you.');
      return;
    }
    if (!message.trim()) {
      setError('Please share a brief note about how you would like to participate.');
      return;
    }

    setError('');
    const matchedObjective = STRATEGIC_OBJECTIVES.find((o) => o.id === objectiveId);
    const objectiveLabel = matchedObjective
      ? `${matchedObjective.number}. ${matchedObjective.title}`
      : 'General Trust Mandate (All Objectives)';

    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    const entry: SavedInquiry = {
      reference: `ACT-${new Date().getFullYear()}-${suffix}`,
      type: inquiryType,
      objectiveLabel,
      fullName: fullName.trim(),
      contact: contact.trim(),
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    const next = [entry, ...savedInquiries].slice(0, 5);
    persistInquiries(next);
    setRecentReceipt(entry);
    setFullName('');
    setContact('');
    setMessage('');
  };

  const handleClearLog = () => {
    persistInquiries([]);
    setRecentReceipt(null);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-[#DCD8CE] bg-[#F0EEE8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Channels & Institutional Details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="text-xs font-sans font-medium tracking-[0.08em] text-[#7D6237]">
                Get Involved · Headquarters & Desk
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#181A17]">
                Join Our Work Across Bangladesh
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#454842] max-w-md">
                Whether sponsoring an objective, enrolling in our volunteer corps,
                or proposing an academic or medical collaboration, our Bogura
                trust secretariat responds directly to every inquiry.
              </p>
            </div>

            <dl className="divide-y divide-[#D0CBC0] border-t border-b border-[#D0CBC0]">
              <div className="py-5 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[#14452F] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <dt className="text-xs font-medium text-[#575B54]">
                    Registered Office
                  </dt>
                  <dd className="text-[15px] font-medium text-[#181A17]">
                    {TRUST_INFO.address}
                  </dd>
                  <dd className="text-xs font-mono tabular-nums text-[#575B54]">
                    Reg. No. {TRUST_INFO.registrationNumber} · Est.{' '}
                    {TRUST_INFO.established}
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <Phone
                    className="w-5 h-5 text-[#14452F] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 min-w-0">
                    <dt className="text-xs font-medium text-[#575B54]">
                      Direct Hotline
                    </dt>
                    <dd className="text-[15px] font-mono tabular-nums font-medium text-[#181A17]">
                      <a
                        href={`tel:${TRUST_INFO.hotline}`}
                        className="hover:text-[#14452F] transition-colors"
                      >
                        {TRUST_INFO.hotline}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('hotline', TRUST_INFO.hotline)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#181A17] hover:text-[#14452F] border border-[#C7C2B6] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'hotline' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14452F]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <Mail
                    className="w-5 h-5 text-[#14452F] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 min-w-0">
                    <dt className="text-xs font-medium text-[#575B54]">
                      Secretariat Email
                    </dt>
                    <dd className="text-[15px] font-medium text-[#181A17] break-all">
                      <a
                        href={`mailto:${TRUST_INFO.email}`}
                        className="hover:text-[#14452F] transition-colors"
                      >
                        {TRUST_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', TRUST_INFO.email)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#181A17] hover:text-[#14452F] border border-[#C7C2B6] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14452F]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock
                  className="w-5 h-5 text-[#14452F] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <dt className="text-xs font-medium text-[#575B54]">
                    Secretariat Hours
                  </dt>
                  <dd className="text-[15px] font-medium text-[#181A17] tabular-nums">
                    {TRUST_INFO.officeHours}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`https://wa.me/${TRUST_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Assalamu Alaikum, I would like to connect with Afzal Charitable Trust.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#F9F8F4] bg-[#14452F] hover:bg-[#0E3222] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                WhatsApp Desk
              </a>
              <a
                href={TRUST_INFO.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#181A17] border border-[#B8B2A5] hover:border-[#14452F] hover:text-[#14452F] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                Facebook Messenger
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Engagement & Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F9F8F4] border border-[#DCD8CE] p-6 sm:p-10 space-y-7">
            <div className="space-y-4">
              <h3 className="font-serif text-3xl font-semibold text-[#181A17]">
                Prepare an Inquiry Draft
              </h3>
              <div
                role="tablist"
                aria-label="Inquiry category"
                className="inline-flex flex-wrap gap-1 bg-[#F0EEE8] p-1 rounded-sm"
              >
                {(
                  ['Support & Pledge', 'Volunteer', 'Partnership'] as InquiryType[]
                ).map((type) => {
                  const active = inquiryType === type;
                  return (
                    <button
                      key={type}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setInquiryType(type)}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#14452F] text-[#F9F8F4]'
                          : 'text-[#575B54] hover:text-[#181A17]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {recentReceipt && (
              <div
                role="status"
                className="bg-[#E6EEE9] border border-[#B8CFC0] p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-[#14452F]">
                    Inquiry Draft Recorded · {recentReceipt.reference}
                  </p>
                  <button
                    type="button"
                    onClick={() => setRecentReceipt(null)}
                    className="text-xs font-medium text-[#14452F] underline underline-offset-2 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
                <p className="text-sm text-[#2A3F33] leading-relaxed">
                  Your {recentReceipt.type.toLowerCase()} note for{' '}
                  <span className="font-medium">
                    {recentReceipt.objectiveLabel}
                  </span>{' '}
                  has been saved locally on this device for your reference. For
                  official submission, please email{' '}
                  <a
                    href={`mailto:${TRUST_INFO.email}?subject=${encodeURIComponent(
                      `${recentReceipt.reference} — ${recentReceipt.type}: ${recentReceipt.objectiveLabel}`
                    )}&body=${encodeURIComponent(
                      `Name: ${recentReceipt.fullName}\nContact: ${recentReceipt.contact}\n\n${recentReceipt.message}`
                    )}`}
                    className="font-medium underline underline-offset-2"
                  >
                    {TRUST_INFO.email}
                  </a>{' '}
                  or call {TRUST_INFO.hotline}.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-1.5">
                <label
                  htmlFor="objective-select"
                  className="block text-sm font-medium text-[#181A17]"
                >
                  Designated Strategic Objective
                </label>
                <select
                  id="objective-select"
                  value={objectiveId}
                  onChange={(e) => setObjectiveId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F4] border border-[#C7C2B6] rounded-sm text-[#181A17] focus:border-[#14452F] focus:outline-none"
                >
                  <option value="general">
                    General Trust Mandate (All 20 Objectives)
                  </option>
                  {STRATEGIC_OBJECTIVES.map((obj) => (
                    <option key={obj.id} value={obj.id}>
                      {obj.number}. {obj.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-medium text-[#181A17]"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tariqul Islam"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F4] border border-[#C7C2B6] rounded-sm text-[#181A17] placeholder:text-[#777B73] focus:border-[#14452F] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-sm font-medium text-[#181A17]"
                  >
                    Email or Phone Number
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="name@example.org or +880..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F4] border border-[#C7C2B6] rounded-sm text-[#181A17] placeholder:text-[#777B73] focus:border-[#14452F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-message"
                  className="block text-sm font-medium text-[#181A17]"
                >
                  How would you like to contribute or collaborate?
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your interest—such as student scholarship sponsorship, medical camp volunteering, Waqf consultation, or institutional partnership."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F4] border border-[#C7C2B6] rounded-sm text-[#181A17] placeholder:text-[#777B73] focus:border-[#14452F] focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-[#8F241B] font-medium">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-medium text-[#F9F8F4] bg-[#14452F] hover:bg-[#0E3222] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Save Reference Draft
                </button>
                <p className="text-xs text-[#575B54]">
                  Drafts are stored locally in your browser with a direct email
                  handoff link.
                </p>
              </div>
            </form>

            {savedInquiries.length > 0 && (
              <div className="pt-6 border-t border-[#DCD8CE] space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-[#575B54]">
                    Your Saved Drafts ({savedInquiries.length})
                  </p>
                  <button
                    type="button"
                    onClick={handleClearLog}
                    className="inline-flex items-center gap-1 text-xs text-[#575B54] hover:text-[#8F241B] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                </div>
                <ul className="divide-y divide-[#DCD8CE] border-t border-[#DCD8CE]">
                  {savedInquiries.map((item) => (
                    <li
                      key={item.reference}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <p className="font-medium text-[#181A17] truncate">
                          <span className="font-mono tabular-nums text-[#14452F] mr-2">
                            {item.reference}
                          </span>
                          {item.type} · {item.objectiveLabel}
                        </p>
                        <p className="text-[#575B54] truncate">
                          {item.fullName} · {item.submittedAt}
                        </p>
                      </div>
                      <a
                        href={`mailto:${TRUST_INFO.email}?subject=${encodeURIComponent(
                          `${item.reference} — ${item.type}: ${item.objectiveLabel}`
                        )}&body=${encodeURIComponent(
                          `Name: ${item.fullName}\nContact: ${item.contact}\n\n${item.message}`
                        )}`}
                        className="text-[#14452F] font-medium underline underline-offset-2 whitespace-nowrap shrink-0"
                      >
                        Send via Email
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
