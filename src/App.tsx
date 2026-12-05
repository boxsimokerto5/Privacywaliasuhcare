import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Printer,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DEVELOPER_CONTACT,
  PACKAGE_ID,
  POLICY_CONTENT,
  type Language,
  type PolicySection,
} from './data/privacyPolicyData';

function sectionMatchesQuery(section: PolicySection, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  if (
    section.title.toLowerCase().includes(q) ||
    section.shortTitle.toLowerCase().includes(q) ||
    section.number.toLowerCase().includes(q)
  ) {
    return true;
  }

  if (section.intro && section.intro.toLowerCase().includes(q)) return true;

  if (
    section.paragraphs?.some((paragraph) => paragraph.toLowerCase().includes(q))
  ) {
    return true;
  }

  if (
    section.items?.some(
      (item) =>
        item.description.toLowerCase().includes(q) ||
        (item.label && item.label.toLowerCase().includes(q)) ||
        (item.code && item.code.toLowerCase().includes(q))
    )
  ) {
    return true;
  }

  if (section.id === 'kontak-pengembang') {
    const contactText = `${DEVELOPER_CONTACT.email} ${DEVELOPER_CONTACT.phoneDisplay}`.toLowerCase();
    if (contactText.includes(q)) return true;
  }

  return false;
}

export default function App() {
  const [language, setLanguage] = useState<Language>('id');
  const [activeSectionId, setActiveSectionId] = useState<string>(
    POLICY_CONTENT.id.sections[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [logoLoadError, setLogoLoadError] = useState(false);

  const content = POLICY_CONTENT[language];

  useEffect(() => {
    document.title = content.htmlTitle;
    document.documentElement.lang = language;
  }, [content.htmlTitle, language]);

  const filteredSections = useMemo(
    () =>
      content.sections.filter((section) =>
        sectionMatchesQuery(section, searchQuery)
      ),
    [content.sections, searchQuery]
  );

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = Math.min(
          100,
          Math.max(0, (window.scrollY / docHeight) * 100)
        );
        setScrollProgress(progress);
      }

      const scrollOffset = 140;
      let currentId = filteredSections[0]?.id ?? content.sections[0].id;
      for (const section of filteredSections) {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= scrollOffset) {
            currentId = section.id;
          }
        }
      }
      setActiveSectionId(currentId);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filteredSections, content.sections]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedKey(key);
        window.setTimeout(() => {
          setCopiedKey((prev) => (prev === key ? null : prev));
        }, 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleJumpToSection = (id: string) => {
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] selection:bg-[#14532D]/15 selection:text-[#14532D]">
      {/* Thin top reading-depth bar */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 z-50 h-0.5 bg-[#E7E2D8]"
      >
        <div
          className="h-full bg-[#14532D] transition-transform duration-150 ease-out origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Top Bar: 3-zone contract */}
      <header className="no-print sticky top-0 z-40 border-b border-[#E5E0D5] bg-[#FBF9F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-8 px-4 py-3.5 sm:px-8">
          <a
            href="#top"
            className="font-editorial text-lg font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            Waliasuh Care
          </a>

          <nav
            aria-label={
              language === 'id'
                ? 'Navigasi utama kebijakan'
                : 'Primary policy navigation'
            }
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E]"
          >
            <a
              href="#ringkasan"
              className="hover:text-[#14532D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.summary}
            </a>
            <a
              href="#data-dikelola"
              className="hover:text-[#14532D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.dataPermissions}
            </a>
            <a
              href="#penghapusan-akun"
              className="hover:text-[#14532D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.deletion}
            </a>
            <a
              href="#kontak-pengembang"
              className="hover:text-[#14532D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.contact}
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-md bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{content.nav.printButton}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main
        id="top"
        className="print-only-full mx-auto max-w-[1160px] px-4 pt-10 pb-20 sm:px-8 lg:pt-14"
      >
        {/* Editorial Hero / Document Masthead */}
        <section
          id="ringkasan"
          className="scroll-mt-24 border-b border-[#DFD8CA] pb-10 lg:pb-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_240px] lg:items-start lg:gap-12">
            <div>
              {/* Hero Utility Row: Unboxed metadata + Bilingual Segmented Control */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#57534E]">
                  <span>{content.meta.lastUpdatedLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-code text-[#1C1917]">
                    {PACKAGE_ID}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{content.meta.audienceBadge}</span>
                </div>

                {/* Language Segmented Control (ID / EN) */}
                <div
                  role="group"
                  aria-label={content.languageLabel}
                  className="no-print inline-flex items-center gap-1 rounded-lg border border-[#DFD8CA] bg-[#F3EFE6] p-1"
                >
                  <Globe
                    className="ml-1.5 mr-1 h-3.5 w-3.5 text-[#57534E]"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => setLanguage('id')}
                    aria-pressed={language === 'id'}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      language === 'id'
                        ? 'bg-white text-[#14532D] shadow-sm'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    Indonesia
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    aria-pressed={language === 'en'}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      language === 'en'
                        ? 'bg-white text-[#14532D] shadow-sm'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <h1 className="font-editorial text-balance-heading mt-4 text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                {content.meta.heroTitle}
              </h1>

              <p className="mt-5 max-w-[66ch] text-base leading-[1.75] text-[#292524] sm:text-[17px]">
                <span className="font-editorial float-left mr-3 mt-1 text-5xl font-semibold leading-[0.85] text-[#14532D]">
                  {content.meta.dropCapLetter}
                </span>
                {content.meta.introRestPrefix}{' '}
                <strong className="font-semibold text-[#1C1917]">
                  Waliasuh Care
                </strong>{' '}
                ({content.meta.introPackageLabel}:{' '}
                <code className="font-mono-code rounded bg-[#F0ECE2] px-1.5 py-0.5 text-[13px] text-[#1C1917]">
                  {PACKAGE_ID}
                </code>
                ) {content.meta.introRestSuffix}
              </p>

              {/* Disclaimer block: subtle surface contrast + 1px all-around hairline border */}
              <div className="mt-7 rounded-lg border border-[#DFD8CA] bg-[#F3EFE6] p-5 sm:p-6">
                <h2 className="text-sm font-semibold text-[#1C1917]">
                  {content.meta.disclaimerTitle}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#44403C]">
                  {content.meta.disclaimerBody}
                </p>
              </div>
            </div>

            {/* Official Emblem Frame */}
            <div className="mx-auto w-full max-w-[220px] lg:mx-0 lg:max-w-none">
              <div className="overflow-hidden rounded-lg border border-[#DFD8CA] bg-white p-3">
                {!logoLoadError ? (
                  <img
                    src="/assets/aistudio/1795824713857_1cf836a0.jpg"
                    alt={content.meta.logoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoLoadError(true)}
                    className="aspect-square w-full rounded object-cover"
                  />
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center rounded bg-[#F3EFE6] p-4 text-center">
                    <ShieldCheck
                      className="h-10 w-10 text-[#14532D]"
                      aria-hidden="true"
                    />
                    <span className="font-editorial mt-2 text-base font-semibold text-[#1C1917]">
                      Waliasuh Care
                    </span>
                  </div>
                )}
              </div>
              <p className="mt-2.5 text-center text-xs leading-snug text-[#78716C] lg:text-left">
                {content.meta.logoCaption}
              </p>
            </div>
          </div>

          {/* 4-column Institutional Quick-Reference Strip */}
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E5E0D5] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {content.quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium text-[#78716C]">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#1C1917]">
                  {fact.value}
                </dd>
                <dd className="mt-0.5 text-xs leading-relaxed text-[#57534E]">
                  {fact.note}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Mobile Table of Contents Accordion */}
        <div className="no-print mt-6 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileTocOpen((prev) => !prev)}
            aria-expanded={mobileTocOpen}
            className="flex w-full items-center justify-between rounded-lg border border-[#DFD8CA] bg-white px-4 py-3 text-sm font-medium text-[#1C1917] cursor-pointer"
          >
            <span>
              {content.toc.mobileLabel} ({content.sections.length}{' '}
              {content.toc.articlesUnit})
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[#57534E] transition-transform duration-150 ${
                mobileTocOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileTocOpen && (
            <div className="mt-2 rounded-lg border border-[#DFD8CA] bg-white p-4">
              <nav
                aria-label={content.toc.mobileLabel}
                className="space-y-1"
              >
                {content.sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleJumpToSection(section.id)}
                    className={`flex w-full items-baseline gap-3 rounded px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                      activeSectionId === section.id
                        ? 'bg-[#F3EFE6] font-semibold text-[#14532D]'
                        : 'text-[#44403C] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <span className="font-mono-code tabular-nums text-xs text-[#78716C]">
                      {section.number}.
                    </span>
                    <span>{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          )}
        </div>

        {/* Two-Column Asymmetric Reading Layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-[260px_1fr] lg:gap-14">
          {/* Left Sticky Margin Navigation Rail */}
          <aside className="no-print hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Filter / Search within policy */}
              <div>
                <label
                  htmlFor="policy-search"
                  className="block text-xs font-semibold text-[#57534E]"
                >
                  {content.toc.searchLabel}
                </label>
                <div className="relative mt-2">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#78716C]"
                    aria-hidden="true"
                  />
                  <input
                    id="policy-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={content.toc.searchPlaceholder}
                    className="w-full rounded-md border border-[#DFD8CA] bg-white py-2 pr-8 pl-8 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#14532D] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={content.toc.clearSearchAria}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Section Index */}
              <nav
                aria-label={content.toc.sectionListTitle}
                className="border-t border-[#E5E0D5] pt-5"
              >
                <p className="mb-3 text-xs font-semibold text-[#57534E]">
                  {content.toc.sectionListTitle}
                </p>
                <ul className="space-y-1">
                  {content.sections.map((section) => {
                    const isActive = activeSectionId === section.id;
                    const isVisible = filteredSections.some(
                      (s) => s.id === section.id
                    );
                    return (
                      <li key={section.id}>
                        <button
                          type="button"
                          onClick={() => handleJumpToSection(section.id)}
                          disabled={!isVisible}
                          className={`group flex w-full items-baseline gap-2.5 rounded py-1.5 px-2 text-left text-[13px] leading-snug transition-colors ${
                            !isVisible
                              ? 'cursor-not-allowed text-[#A8A29E] opacity-50'
                              : isActive
                                ? 'bg-[#F3EFE6] font-semibold text-[#14532D] cursor-pointer'
                                : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#F3EFE6]/60 cursor-pointer'
                          }`}
                        >
                          <span className="font-mono-code tabular-nums text-[11px] text-[#78716C] shrink-0">
                            {section.number}.
                          </span>
                          <span className="truncate">{section.shortTitle}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Package ID Quick Copy */}
              <div className="border-t border-[#E5E0D5] pt-5">
                <p className="text-xs font-medium text-[#78716C]">
                  {content.toc.packageIdentityTitle}
                </p>
                <p className="font-mono-code mt-1 break-all text-xs text-[#1C1917]">
                  {PACKAGE_ID}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(PACKAGE_ID, 'package')}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:underline underline-offset-4 cursor-pointer"
                >
                  {copiedKey === 'package' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{content.toc.copiedPackageButton}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{content.toc.copyPackageButton}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>

          {/* Right Main Reading Column */}
          <div className="min-w-0">
            {/* Mobile Search Bar */}
            <div className="no-print mb-8 lg:hidden">
              <label htmlFor="mobile-policy-search" className="sr-only">
                {content.toc.searchLabel}
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#78716C]"
                  aria-hidden="true"
                />
                <input
                  id="mobile-policy-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={content.toc.mobileSearchPlaceholder}
                  className="w-full rounded-lg border border-[#DFD8CA] bg-white py-2.5 pr-10 pl-10 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#14532D] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={content.toc.clearSearchAria}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-[#78716C] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {filteredSections.length === 0 ? (
              <div className="rounded-lg border border-[#DFD8CA] bg-white p-8 text-center">
                <p className="font-editorial text-lg font-medium text-[#1C1917]">
                  {content.toc.emptyTitle} &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-2 text-sm text-[#57534E]">
                  {content.toc.emptyHint}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-5 inline-flex items-center rounded-md border border-[#DFD8CA] bg-[#FBF9F5] px-4 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
                >
                  {content.toc.resetSearchButton}
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                {filteredSections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className={`scroll-mt-24 ${
                      index > 0 ? 'border-t border-[#E5E0D5] pt-10' : ''
                    }`}
                  >
                    <div className="max-w-[68ch]">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-code tabular-nums text-sm font-medium text-[#14532D]">
                          {section.number}.
                        </span>
                        <h2 className="font-editorial text-balance-heading text-2xl font-semibold tracking-tight text-[#1C1917]">
                          {section.title}
                        </h2>
                      </div>

                      {section.intro && (
                        <p className="mt-4 text-[15.5px] leading-[1.78] text-[#292524]">
                          {section.intro}
                        </p>
                      )}

                      {section.paragraphs &&
                        section.id !== 'kontak-pengembang' && (
                          <div className="mt-4 space-y-4">
                            {section.paragraphs.map((paragraph, idx) => (
                              <p
                                key={idx}
                                className="text-[15.5px] leading-[1.78] text-[#292524]"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        )}

                      {/* Standard Bullet List for non-permission sections */}
                      {section.items && section.id !== 'izin-perangkat' && (
                        <ul className="mt-5 space-y-4">
                          {section.items.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-3.5 text-[15.5px] leading-[1.78] text-[#292524]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#14532D]"
                              />
                              <div>
                                {item.label && (
                                  <strong className="font-semibold text-[#1C1917]">
                                    {item.label}:{' '}
                                  </strong>
                                )}
                                <span>{item.description}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Dedicated Clean Specification Table for Device Permissions (Section 4) */}
                      {section.id === 'izin-perangkat' && section.items && (
                        <div className="mt-5 overflow-hidden rounded-lg border border-[#DFD8CA] bg-white">
                          <div className="divide-y divide-[#E5E0D5]">
                            {section.items.map((item, idx) => (
                              <div
                                key={idx}
                                className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-[230px_1fr] sm:gap-6 sm:p-5"
                              >
                                <div>
                                  <div className="text-sm font-semibold text-[#1C1917]">
                                    {item.label}
                                  </div>
                                  {item.code && (
                                    <div className="font-mono-code mt-1 text-[11.5px] leading-snug text-[#14532D]">
                                      {item.code}
                                    </div>
                                  )}
                                </div>
                                <p className="text-[15px] leading-[1.7] text-[#292524]">
                                  {item.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Dedicated Developer Contact Section (Section 9) */}
                      {section.id === 'kontak-pengembang' && (
                        <div className="mt-5 space-y-6">
                          <div className="overflow-hidden rounded-lg border border-[#DFD8CA] bg-white divide-y divide-[#E5E0D5]">
                            {/* Email Row (Single Official Email: eccko.w4@gmail.com) */}
                            <div className="p-5">
                              <div className="flex items-center gap-2 text-xs font-semibold text-[#57534E]">
                                <Mail
                                  className="h-3.5 w-3.5 text-[#14532D]"
                                  aria-hidden="true"
                                />
                                <span>{content.contactUi.emailHeading}</span>
                              </div>
                              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                                <a
                                  href={`mailto:${DEVELOPER_CONTACT.email}`}
                                  className="font-mono-code text-sm font-medium text-[#14532D] hover:underline underline-offset-4 break-all"
                                >
                                  {DEVELOPER_CONTACT.email}
                                </a>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopy(
                                      DEVELOPER_CONTACT.email,
                                      'email'
                                    )
                                  }
                                  className="no-print inline-flex items-center gap-1.5 rounded border border-[#DFD8CA] bg-[#FBF9F5] px-2.5 py-1 text-xs font-medium text-[#44403C] hover:bg-[#F3EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  {copiedKey === 'email' ? (
                                    <>
                                      <Check
                                        className="h-3 w-3 text-[#14532D]"
                                        aria-hidden="true"
                                      />
                                      <span className="text-[#14532D]">
                                        {content.contactUi.copiedButton}
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                      <span>
                                        {content.contactUi.copyEmailButton}
                                      </span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Phone & WhatsApp Row */}
                            <div className="p-5">
                              <div className="flex items-center gap-2 text-xs font-semibold text-[#57534E]">
                                <Phone
                                  className="h-3.5 w-3.5 text-[#14532D]"
                                  aria-hidden="true"
                                />
                                <span>{content.contactUi.phoneHeading}</span>
                              </div>
                              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                                <a
                                  href={DEVELOPER_CONTACT.phoneHref}
                                  className="font-mono-code tabular-nums text-base font-medium text-[#1C1917] hover:text-[#14532D] hover:underline underline-offset-4"
                                >
                                  {DEVELOPER_CONTACT.phoneDisplay}
                                </a>

                                <div className="no-print flex flex-wrap items-center gap-2">
                                  <a
                                    href={DEVELOPER_CONTACT.whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-md bg-[#14532D] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0"
                                  >
                                    <MessageCircle
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>
                                      {content.contactUi.whatsappButton}
                                    </span>
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleCopy(
                                        DEVELOPER_CONTACT.phoneDisplay,
                                        'phone'
                                      )
                                    }
                                    className="inline-flex items-center gap-1.5 rounded border border-[#DFD8CA] bg-[#FBF9F5] px-2.5 py-1.5 text-xs font-medium text-[#44403C] hover:bg-[#F3EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                  >
                                    {copiedKey === 'phone' ? (
                                      <>
                                        <Check
                                          className="h-3 w-3 text-[#14532D]"
                                          aria-hidden="true"
                                        />
                                        <span className="text-[#14532D]">
                                          {content.contactUi.copiedButton}
                                        </span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy
                                          className="h-3 w-3"
                                          aria-hidden="true"
                                        />
                                        <span>
                                          {content.contactUi.copyPhoneButton}
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <p className="font-editorial text-lg italic text-[#44403C]">
                            {content.contactUi.closingNote}
                          </p>
                        </div>
                      )}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-[#E5E0D5] bg-[#F3EFE6]/60">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#57534E] sm:flex-row sm:items-center sm:px-8">
          <div className="space-y-1">
            <p className="font-medium text-[#1C1917]">
              {content.footer.title}
            </p>
            <p>
              {content.meta.introPackageLabel}:{' '}
              <span className="font-mono-code">{PACKAGE_ID}</span> ·{' '}
              {content.footer.updatedPrefix} {content.meta.lastUpdated}
            </p>
          </div>

          <a
            href="#top"
            className="no-print inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.footer.backToTop}</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
