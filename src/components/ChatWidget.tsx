import { useState, useRef, useEffect, FormEvent } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Copy,
  Check,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { STRATEGIC_OBJECTIVES, TRUST_INFO } from '../data/trustData';
import { TrustSeal } from './TrustSeal';

type ChatChannel = 'assistant' | 'whatsapp' | 'messenger';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_PROMPTS = [
  'How can I volunteer?',
  'Scholarships & STEM labs',
  'Legal aid clinic details',
  'বাংলায় ট্রাস্ট সম্পর্কে জানুন',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: `Welcome to ${TRUST_INFO.name} (${TRUST_INFO.registrationNumber}). Ask me anything about our Mission, Vision, all 20 strategic objectives, volunteering, or contact details in English or Bangla.`,
};

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5.02-1.48A9.94 9.94 0 1 0 12.04 2Zm0 18.2a8.25 8.25 0 0 1-4.2-1.15l-.3-.18-2.98.88.88-2.9-.2-.3A8.26 8.26 0 1 1 12.04 20.2Zm4.53-6.18c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.78 6.78 0 0 1-2-1.23 7.52 7.52 0 0 1-1.39-1.72c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.74 2.66 4.21 3.73.59.25 1.05.41 1.4.52.59.19 1.13.16 1.55.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.16-.47-.29Z" />
    </svg>
  );
}

function MessengerIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.45 5.49 3.71 7.18V22l3.4-1.87c.91.25 1.88.39 2.89.39 5.52 0 10-4.14 10-9.27S17.52 2 12 2Zm1.01 12.46-2.55-2.72-4.97 2.72 5.46-5.8 2.61 2.72 4.91-2.72-5.46 5.8Z" />
    </svg>
  );
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [channel, setChannel] = useState<ChatChannel>('assistant');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // WhatsApp & Messenger composer state
  const [selectedTopic, setSelectedTopic] = useState('general');
  const [composeText, setComposeText] = useState(
    'Assalamu Alaikum, I would like to learn more about Afzal Charitable Trust and how I can get involved.'
  );
  const [copiedKey, setCopiedKey] = useState<'wa' | 'ms' | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && channel === 'assistant') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, channel, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const lastUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === 'user')?.text;

  const whatsappHref = `https://wa.me/${TRUST_INFO.whatsappNumber}?text=${encodeURIComponent(
    composeText.trim()
  )}`;

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError('');
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25000);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map(({ role, text: body }) => ({ role, text: body }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        setError(
          data.error ||
            'Unable to reach the assistant right now. Please try WhatsApp, Messenger, or hotline 09617401208.'
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
        },
      ]);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError(
          'The response took too long. Please try again or continue directly via WhatsApp or Messenger.'
        );
      } else {
        setError(
          'Network error while connecting to the assistant. You can message us directly via WhatsApp or Messenger.'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage();
  };

  const handleTopicChange = (value: string) => {
    setSelectedTopic(value);
    if (value === 'general') {
      setComposeText(
        'Assalamu Alaikum, I would like to learn more about Afzal Charitable Trust and how I can get involved.'
      );
      return;
    }
    const obj = STRATEGIC_OBJECTIVES.find((o) => o.id === value);
    if (obj) {
      setComposeText(
        `Assalamu Alaikum, I am reaching out regarding Objective ${obj.number} (${obj.title}) at Afzal Charitable Trust.`
      );
    }
  };

  const handleCopyCompose = async (target: 'wa' | 'ms') => {
    try {
      await navigator.clipboard.writeText(composeText.trim());
      setCopiedKey(target);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handoffToChannel = (target: 'whatsapp' | 'messenger') => {
    if (lastUserMessage) {
      setComposeText(
        `Assalamu Alaikum, regarding Afzal Charitable Trust: ${lastUserMessage}`
      );
    }
    setChannel(target);
  };

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setError('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Afzal Charitable Trust chat and messaging desk"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[min(560px,calc(100vh-7rem))] bg-[#F9F8F4] border border-[#C7C2B6] shadow-xl rounded-sm flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#14452F] text-[#F9F8F4] px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <TrustSeal sizeClass="w-9 h-9" />
              <div className="min-w-0">
                <p className="font-serif text-lg font-semibold leading-tight truncate">
                  {TRUST_INFO.name}
                </p>
                <p className="text-[11px] text-[#DCE9E2] truncate">
                  Automated Desk · WhatsApp · Messenger
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {channel === 'assistant' && messages.length > 1 && (
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  title="Start new conversation"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-sm text-[#DCE9E2] hover:text-white hover:bg-[#0E3222] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat panel"
                className="w-8 h-8 inline-flex items-center justify-center rounded-sm text-[#DCE9E2] hover:text-white hover:bg-[#0E3222] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 3-Channel Switcher */}
          <div
            role="tablist"
            aria-label="Messaging channel"
            className="grid grid-cols-3 bg-[#F0EEE8] border-b border-[#DCD8CE] p-1 gap-1 shrink-0"
          >
            <button
              role="tab"
              type="button"
              aria-selected={channel === 'assistant'}
              onClick={() => setChannel('assistant')}
              className={`py-2 px-2 text-xs font-medium rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                channel === 'assistant'
                  ? 'bg-[#F9F8F4] text-[#14452F] shadow-sm'
                  : 'text-[#575B54] hover:text-[#181A17]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" />
              <span>Assistant</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={channel === 'whatsapp'}
              onClick={() => setChannel('whatsapp')}
              className={`py-2 px-2 text-xs font-medium rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                channel === 'whatsapp'
                  ? 'bg-[#F9F8F4] text-[#14452F] shadow-sm'
                  : 'text-[#575B54] hover:text-[#181A17]'
              }`}
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={channel === 'messenger'}
              onClick={() => setChannel('messenger')}
              className={`py-2 px-2 text-xs font-medium rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                channel === 'messenger'
                  ? 'bg-[#F9F8F4] text-[#14452F] shadow-sm'
                  : 'text-[#575B54] hover:text-[#181A17]'
              }`}
            >
              <MessengerIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Messenger</span>
            </button>
          </div>

          {/* ASSISTANT TAB */}
          {channel === 'assistant' && (
            <>
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F9F8F4]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed rounded-sm whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-[#14452F] text-[#F9F8F4]'
                          : 'bg-[#F0EEE8] text-[#181A17] border border-[#E2DDD2]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-[#F0EEE8] border border-[#E2DDD2] text-[#575B54] px-3.5 py-2.5 text-xs rounded-sm">
                      Drafting reply...
                    </div>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="bg-[#F9ECEA] border border-[#DFB9B3] text-[#7D2118] px-3.5 py-2.5 text-xs leading-relaxed rounded-sm"
                  >
                    {error}
                  </div>
                )}

                {messages.length === 1 && !isLoading && (
                  <div className="pt-2 space-y-2">
                    <p className="text-[11px] font-medium text-[#575B54]">
                      Suggested questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {STARTER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void sendMessage(prompt)}
                          className="text-xs px-2.5 py-1.5 bg-[#F0EEE8] hover:bg-[#E6EEE9] hover:text-[#14452F] text-[#2F322D] border border-[#DCD8CE] rounded-sm transition-colors cursor-pointer text-left"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-[#DCD8CE] bg-[#F9F8F4] px-3 pt-2.5 pb-2 space-y-2 shrink-0">
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask in English or Bangla..."
                    aria-label="Message assistant"
                    disabled={isLoading}
                    className="flex-1 min-w-0 px-3 py-2 text-sm bg-[#FFFFFF] border border-[#C7C2B6] rounded-sm text-[#181A17] placeholder:text-[#777B73] focus:border-[#14452F] focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    aria-label="Send message"
                    className="inline-flex items-center justify-center w-9 h-9 bg-[#14452F] hover:bg-[#0E3222] disabled:opacity-45 text-[#F9F8F4] rounded-sm transition-colors shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex items-center justify-between gap-2 text-[11px] text-[#575B54] px-0.5">
                  <span>Prefer direct chat?</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handoffToChannel('whatsapp')}
                      className="inline-flex items-center gap-1 font-medium text-[#14452F] hover:underline underline-offset-2 cursor-pointer"
                    >
                      <WhatsAppIcon className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handoffToChannel('messenger')}
                      className="inline-flex items-center gap-1 font-medium text-[#14452F] hover:underline underline-offset-2 cursor-pointer"
                    >
                      <MessengerIcon className="w-3 h-3" />
                      <span>Messenger</span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* WHATSAPP TAB */}
          {channel === 'whatsapp' && (
            <div className="flex-1 overflow-y-auto p-5 flex flex-col justify-between gap-5 bg-[#F9F8F4]">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-2xl font-semibold text-[#181A17]">
                    Chat on WhatsApp
                  </h3>
                  <p className="text-xs leading-relaxed text-[#575B54]">
                    Message our Bogura secretariat directly on WhatsApp{' '}
                    <span className="font-mono tabular-nums text-[#181A17]">
                      ({TRUST_INFO.whatsappDisplay})
                    </span>
                    . Choose a topic to pre-fill your greeting.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wa-topic"
                    className="block text-xs font-medium text-[#181A17]"
                  >
                    Topic
                  </label>
                  <select
                    id="wa-topic"
                    value={selectedTopic}
                    onChange={(e) => handleTopicChange(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#C7C2B6] rounded-sm text-[#181A17] focus:border-[#14452F] focus:outline-none"
                  >
                    <option value="general">General Trust Inquiry</option>
                    {STRATEGIC_OBJECTIVES.map((obj) => (
                      <option key={obj.id} value={obj.id}>
                        {obj.number}. {obj.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wa-message"
                    className="block text-xs font-medium text-[#181A17]"
                  >
                    Pre-filled Message
                  </label>
                  <textarea
                    id="wa-message"
                    rows={4}
                    value={composeText}
                    onChange={(e) => setComposeText(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#C7C2B6] rounded-sm text-[#181A17] focus:border-[#14452F] focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium text-[#F9F8F4] bg-[#14452F] hover:bg-[#0E3222] transition-colors rounded-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Continue on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyCompose('wa')}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium text-[#181A17] border border-[#C7C2B6] hover:border-[#14452F] hover:text-[#14452F] rounded-sm transition-colors cursor-pointer"
                >
                  {copiedKey === 'wa' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14452F]" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* MESSENGER TAB */}
          {channel === 'messenger' && (
            <div className="flex-1 overflow-y-auto p-5 flex flex-col justify-between gap-5 bg-[#F9F8F4]">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-2xl font-semibold text-[#181A17]">
                    Chat on Messenger
                  </h3>
                  <p className="text-xs leading-relaxed text-[#575B54]">
                    Connect with our official Facebook Messenger desk (
                    <span className="font-mono text-[#181A17]">
                      @{TRUST_INFO.messengerHandle}
                    </span>
                    ). Copy your drafted note below to paste directly into the
                    chat thread.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ms-topic"
                    className="block text-xs font-medium text-[#181A17]"
                  >
                    Topic
                  </label>
                  <select
                    id="ms-topic"
                    value={selectedTopic}
                    onChange={(e) => handleTopicChange(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#C7C2B6] rounded-sm text-[#181A17] focus:border-[#14452F] focus:outline-none"
                  >
                    <option value="general">General Trust Inquiry</option>
                    {STRATEGIC_OBJECTIVES.map((obj) => (
                      <option key={obj.id} value={obj.id}>
                        {obj.number}. {obj.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="ms-message"
                    className="block text-xs font-medium text-[#181A17]"
                  >
                    Message Draft
                  </label>
                  <textarea
                    id="ms-message"
                    rows={4}
                    value={composeText}
                    onChange={(e) => setComposeText(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#C7C2B6] rounded-sm text-[#181A17] focus:border-[#14452F] focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={TRUST_INFO.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium text-[#F9F8F4] bg-[#14452F] hover:bg-[#0E3222] transition-colors rounded-sm"
                >
                  <MessengerIcon className="w-4 h-4" />
                  <span>Open Messenger</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyCompose('ms')}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium text-[#181A17] border border-[#C7C2B6] hover:border-[#14452F] hover:text-[#14452F] rounded-sm transition-colors cursor-pointer"
                >
                  {copiedKey === 'ms' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14452F]" />
                      <span>Draft Copied for Messenger</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Draft for Messenger</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
        className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#14452F] hover:bg-[#0E3222] text-[#F9F8F4] rounded-full shadow-lg border border-[#2C6247] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="w-5 h-5" />
            <span className="text-sm font-medium pr-0.5">Close</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-5 h-5" />
            <span className="text-sm font-medium pr-0.5">Chat</span>
          </>
        )}
      </button>
    </div>
  );
}
