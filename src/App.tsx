import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Globe,
  LayoutGrid,
  Maximize2,
  Minimize2,
  StickyNote,
  X,
} from 'lucide-react';
import { ExportModal } from './components/ExportModal';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { getAllSlides } from './slides/deck';
import { getDeckSections } from './slides/slideTypes';
import { toPersianDigits } from './utils/persianPdfGenerator';
import { downloadProjectZip } from './utils/projectSourceBundle';

function PresentationApp() {
  const { lang, isFa, toggleLang } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showOverview, setShowOverview] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zipDownloaded, setZipDownloaded] = useState(false);

  const slides = useMemo(() => getAllSlides(lang), [lang]);
  const sections = useMemo(() => getDeckSections(lang), [lang]);
  const sectionLabelMap = useMemo(
    () => Object.fromEntries(sections.map((s) => [s.id, s.label])),
    [sections]
  );

  const handleDownloadZip = useCallback(() => {
    downloadProjectZip();
    setZipDownloaded(true);
    window.setTimeout(() => setZipDownloaded(false), 2200);
  }, []);

  const totalSlides = slides.length;
  const slide = slides[currentIndex];
  const fmtNum = (n: number, pad = false) => {
    const raw = pad ? String(n).padStart(2, '0') : String(n);
    return isFa ? toPersianDigits(raw) : raw;
  };

  const goToSlide = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, target));
      setDirection(clamped >= currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
      setShowOverview(false);
    },
    [currentIndex, totalSlides]
  );

  const nextSlide = useCallback(() => {
    if (currentIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setShowOverview((v) => !v);
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        setShowExport((v) => !v);
      } else if (e.key === 'Escape') {
        setShowOverview(false);
        setShowExport(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, goToSlide, totalSlides]);

  const progressPct = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <>
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className={`h-screen w-screen overflow-hidden bg-[#EFECE6] text-[#1A1816] flex flex-col print:hidden ${
          isFa ? 'font-persian' : ''
        }`}
      >
        {/* Top Bar: Clean 3-Zone Contract */}
        <header className="h-14 px-5 lg:px-8 bg-[#EFECE6] border-b border-[#DFDCD4] flex items-center justify-between gap-8 shrink-0">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className={`${
              isFa ? 'font-persian font-bold text-sm lg:text-base' : 'font-display text-base font-semibold tracking-tight'
            } text-[#1A1816] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors`}
          >
            {isFa ? 'جیانگ و کاتساماکاس (۲۰۱۰)' : 'Jiang & Katsamakas (2010)'}
          </button>

          {/* Zone 2: 5 concise single-line section links */}
          <nav
            aria-label={isFa ? 'بخش‌های ارائه' : 'Presentation sections'}
            className="hidden md:flex items-center gap-6 text-xs font-medium"
          >
            {sections.map((sec) => {
              const isActive = slide.section === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => goToSlide(sec.startSlide)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#1D4ED8] border-[#1D4ED8] font-semibold'
                      : 'text-[#57534E] border-transparent hover:text-[#1A1816]'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setShowOverview(true)}
              aria-label={isFa ? 'باز کردن نمای کلی ۲۲ اسلاید' : 'Open slide overview grid'}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-[#1A1816] bg-white border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
              <span>{isFa ? `مرور (${fmtNum(totalSlides)})` : `Overview (${totalSlides})`}</span>
            </button>
          </div>
        </header>

        {/* Main Slide Stage */}
        <main className="flex-1 min-h-0 flex flex-col items-center justify-center px-4 py-4 lg:px-8 lg:py-5 overflow-hidden">
          <div className="w-full max-w-[1260px] h-full bg-[#F8F7F4] border border-[#DFDCD4] rounded-xl shadow-[0_2px_12px_rgba(26,24,22,0.05)] flex flex-col overflow-hidden">
            {/* Slide Content Container */}
            <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5 lg:px-10 lg:py-7">
              <section
                key={`${lang}-${slide.id}`}
                aria-label={
                  isFa
                    ? `اسلاید ${fmtNum(slide.number)} از ${fmtNum(totalSlides)}: ${slide.shortTitle}`
                    : `Slide ${slide.number} of ${totalSlides}: ${slide.shortTitle}`
                }
                className={`min-h-full flex flex-col ${direction >= 0 ? 'anim-slide-next' : 'anim-slide-prev'}`}
              >
                {/* Standard Slide Header (omitted on Title Slide 1 so Hero owns the stage) */}
                {slide.number > 1 && (
                  <div className="pb-4 mb-5 border-b border-[#DFDCD4] shrink-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="text-xs font-medium text-[#57534E]">{slide.sectionLabel}</div>
                      <div className="text-xs text-[#78716C] tabular-nums whitespace-nowrap">
                        {isFa
                          ? `اسلاید ${fmtNum(slide.number, true)} از ${fmtNum(totalSlides)}`
                          : `Slide ${String(slide.number).padStart(2, '0')} / ${totalSlides}`}
                      </div>
                    </div>
                    <h2
                      className={`${
                        isFa
                          ? 'text-xl lg:text-2xl font-bold'
                          : 'font-display text-2xl lg:text-[1.85rem] font-semibold tracking-tight'
                      } text-[#1A1816] mt-1 leading-tight`}
                    >
                      {slide.title}
                    </h2>
                    {slide.subtitle && (
                      <p className="text-xs lg:text-sm text-[#57534E] mt-1">{slide.subtitle}</p>
                    )}
                  </div>
                )}

                {/* Slide Body */}
                <div className="flex-1 flex flex-col justify-center">{slide.render(goToSlide)}</div>
              </section>
            </div>

            {/* Optional Speaker Notes Drawer inside stage footer */}
            {showNotes && (
              <aside
                aria-label={isFa ? 'یادداشت‌های ارائه‌دهنده' : 'Speaker notes'}
                className="anim-drawer-rise bg-[#FFFFFF] border-t border-[#DFDCD4] px-6 py-3.5 lg:px-10 shrink-0 max-h-44 overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#1D4ED8]">
                    {isFa
                      ? `یادداشت‌های ارائه‌دهنده · اسلاید ${fmtNum(slide.number)}: ${slide.shortTitle}`
                      : `Presenter Notes · Slide ${slide.number}: ${slide.shortTitle}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowNotes(false)}
                    aria-label={isFa ? 'بستن یادداشت‌های ارائه‌دهنده' : 'Close speaker notes'}
                    className="p-1 text-[#57534E] hover:text-[#1A1816] rounded"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                <ul
                  className={`space-y-1 text-xs text-[#1A1816] leading-relaxed list-disc ${
                    isFa ? 'pr-4' : 'pl-4'
                  }`}
                >
                  {slide.speakerNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </main>

        {/* Bottom Presenter Control Bar */}
        <footer className="bg-[#EFECE6] border-t border-[#DFDCD4] shrink-0">
          {/* Thin Progress Track */}
          <div className="h-[3px] w-full bg-[#DFDCD4]">
            <div
              className="h-full bg-[#1D4ED8] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="h-12 px-5 lg:px-8 flex items-center justify-between gap-4">
            {/* Start: Slide Index & Current Title */}
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-semibold text-[#1A1816] tabular-nums whitespace-nowrap">
                {fmtNum(slide.number, true)} / {fmtNum(totalSlides)}
              </span>
              <span className="text-[#A8A29E]" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-[#57534E] truncate">{slide.shortTitle}</span>
            </div>

            {/* Center: Previous / Next Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevSlide}
                disabled={currentIndex === 0}
                aria-label={isFa ? 'اسلاید قبلی' : 'Previous slide'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#DFDCD4] rounded-md text-[#1A1816] hover:border-[#1D4ED8] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
              >
                {isFa ? (
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{isFa ? 'قبلی' : 'Previous'}</span>
              </button>
              <button
                type="button"
                onClick={nextSlide}
                disabled={currentIndex === totalSlides - 1}
                aria-label={isFa ? 'اسلاید بعدی' : 'Next slide'}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#1D4ED8] hover:bg-[#1E3A8A] text-white rounded-md disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
              >
                <span>{isFa ? 'بعدی' : 'Next'}</span>
                {isFa ? (
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* End: Language Toggle, Export PDF/Script, Download ZIP, Speaker Notes & Fullscreen Utilities */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={isFa ? 'Switch presentation language to English' : 'تغییر زبان ارائه به فارسی'}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border bg-white text-[#1E3A8A] border-[#DFDCD4] hover:border-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                <span>{isFa ? 'EN' : 'فارسی'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowExport(true)}
                aria-label="Export PDF, summary, and transcription"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border bg-white text-[#1A1816] border-[#DFDCD4] hover:border-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                <span className="hidden md:inline">{isFa ? 'جزوه و متن' : 'PDF & Script'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadZip}
                aria-label={isFa ? 'دانلود کد پروژه به‌صورت ZIP' : 'Download project source code as ZIP'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border bg-white text-[#1A1816] border-[#DFDCD4] hover:border-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                <span className="hidden lg:inline">
                  {zipDownloaded
                    ? isFa
                      ? 'ZIP ذخیره شد'
                      : 'ZIP Saved'
                    : isFa
                      ? 'دانلود ZIP'
                      : 'Download ZIP'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowNotes((v) => !v)}
                aria-pressed={showNotes}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                  showNotes
                    ? 'bg-[#1A1816] text-white border-[#1A1816]'
                    : 'bg-white text-[#1A1816] border-[#DFDCD4] hover:border-[#1D4ED8]'
                }`}
              >
                <StickyNote className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{isFa ? 'یادداشت ارائه' : 'Speaker Notes'}</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={
                  isFullscreen
                    ? isFa
                      ? 'خروج از تمام‌صفحه'
                      : 'Exit fullscreen'
                    : isFa
                      ? 'نمایش تمام‌صفحه'
                      : 'Enter fullscreen'
                }
                className="inline-flex items-center justify-center p-1.5 bg-white border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md text-[#1A1816] transition-colors"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </footer>

        {/* Slide Overview Grid Modal */}
        {showOverview && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isFa ? 'نمای کلی تمام ۲۲ اسلاید' : 'All 22 slides overview'}
            className="fixed inset-0 z-50 bg-[#1A1816]/50 backdrop-blur-[2px] flex items-center justify-center p-4 lg:p-8"
            onClick={() => setShowOverview(false)}
          >
            <div
              className="anim-modal-pop bg-[#F8F7F4] border border-[#DFDCD4] rounded-xl w-full max-w-5xl max-h-[85vh] flex flex-col overflow-hidden shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 bg-white border-b border-[#DFDCD4] flex items-center justify-between">
                <div>
                  <h2
                    className={`${
                      isFa ? 'text-lg font-bold' : 'font-display text-lg font-semibold'
                    } text-[#1A1816]`}
                  >
                    {isFa ? 'مرور ارائه · ۲۲ اسلاید' : 'Presentation Overview · 22 Slides'}
                  </h2>
                  <p className="text-xs text-[#57534E]">
                    {isFa
                      ? 'روی هر اسلاید کلیک کنید تا مستقیماً به آن بروید · میانبرها: کلیدهای جهت‌نما، N یادداشت، G مرور'
                      : 'Click any slide to jump directly · Keyboard: ←/→ navigate, N notes, G overview'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOverview(false)}
                  aria-label={isFa ? 'بستن نمای کلی اسلایدها' : 'Close slide overview'}
                  className="p-2 text-[#57534E] hover:text-[#1A1816] rounded-md border border-[#DFDCD4] bg-white"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {slides.map((s, idx) => {
                  const isCurrent = idx === currentIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`${
                        isFa ? 'text-right' : 'text-left'
                      } p-3.5 rounded-lg border transition-colors flex flex-col justify-between min-h-[96px] ${
                        isCurrent
                          ? 'bg-[#EFF6FF] border-[#1D4ED8]'
                          : 'bg-white border-[#DFDCD4] hover:border-[#1D4ED8]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className={`tabular-nums ${isCurrent ? 'text-[#1D4ED8] font-bold' : 'text-[#57534E]'}`}>
                          {fmtNum(s.number, true)}
                        </span>
                        <span className="text-[#78716C]">{sectionLabelMap[s.section] ?? s.section}</span>
                      </div>
                      <div className="text-xs font-semibold text-[#1A1816] mt-2 leading-snug">
                        {s.shortTitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Export PDF, Summary & Transcription Modal */}
        {showExport && (
          <ExportModal
            onClose={() => setShowExport(false)}
            onJumpToSlide={(idx) => goToSlide(idx)}
          />
        )}
      </div>

      {/* Print-Only Full 22-Slide Landscape View for Browser Print -> Save as PDF */}
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className={`hidden print:block bg-white text-[#1A1816] ${isFa ? 'font-persian' : ''}`}
      >
        {slides.map((s) => (
          <section key={`print-${s.id}`} className="print-slide-page p-8 bg-[#F8F7F4] border-b border-[#DFDCD4]">
            {s.number > 1 && (
              <div className="pb-3 mb-4 border-b border-[#DFDCD4]">
                <div className="flex items-baseline justify-between">
                  <div className="text-xs text-[#57534E]">{s.sectionLabel}</div>
                  <div className="text-xs text-[#78716C] tabular-nums">
                    {isFa
                      ? `اسلاید ${fmtNum(s.number, true)} از ${fmtNum(totalSlides)}`
                      : `Slide ${String(s.number).padStart(2, '0')} / ${totalSlides}`}
                  </div>
                </div>
                <h2 className={`${isFa ? 'text-xl font-bold' : 'font-display text-2xl font-semibold'} text-[#1A1816] mt-1`}>
                  {s.title}
                </h2>
                {s.subtitle && <p className="text-xs text-[#57534E] mt-0.5">{s.subtitle}</p>}
              </div>
            )}
            <div>{s.render(() => {})}</div>
          </section>
        ))}
      </div>
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider initialLang="fa">
      <PresentationApp />
    </LanguageProvider>
  );
}
