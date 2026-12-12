import React, { useState } from 'react';
import { Check, Copy, Download, FileText, Globe, Printer, X } from 'lucide-react';
import {
  EXECUTIVE_SUMMARY_SECTIONS,
  PAPER_META,
  SLIDE_TRANSCRIPTIONS,
  buildExecutiveSummaryMarkdown,
  buildTranscriptionText,
} from '../utils/presentationExports';
import {
  EXECUTIVE_SUMMARY_SECTIONS_FA,
  PAPER_META_FA,
  SLIDE_TRANSCRIPTIONS_FA,
  TABLE2_ROWS_FA,
  buildExecutiveSummaryMarkdownFa,
  buildTranscriptionTextFa,
} from '../utils/presentationExportsFa';
import { generatePresentationPdfBytes, triggerBlobDownload } from '../utils/pdfGenerator';
import {
  generatePersianPresentationPdfBytes,
  toPersianDigits,
} from '../utils/persianPdfGenerator';
import { generateVisualSlidesPdfBytes } from '../utils/visualSlidesPdf';
import { useLanguage } from '../context/LanguageContext';

type ExportTab = 'pdf' | 'summary' | 'transcript';

interface ExportModalProps {
  onClose: () => void;
  onJumpToSlide: (index: number) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ onClose, onJumpToSlide }) => {
  const { lang, setLang, isFa } = useLanguage();
  const [tab, setTab] = useState<ExportTab>('pdf');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [visualProgress, setVisualProgress] = useState<{ current: number; total: number } | null>(
    null
  );

  const flashStatus = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(null), 3200);
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf || visualProgress) return;
    if (isFa) {
      setIsGeneratingPdf(true);
      try {
        const bytes = await generatePersianPresentationPdfBytes();
        triggerBlobDownload(bytes, 'Jiang_Katsamakas_2010_Presentation_FA.pdf', 'application/pdf');
        flashStatus('فایل Jiang_Katsamakas_2010_Presentation_FA.pdf دانلود شد');
      } finally {
        setIsGeneratingPdf(false);
      }
    } else {
      const bytes = generatePresentationPdfBytes();
      triggerBlobDownload(bytes, 'Jiang_Katsamakas_2010_Presentation.pdf', 'application/pdf');
      flashStatus('Downloaded Jiang_Katsamakas_2010_Presentation.pdf');
    }
  };

  const handleDownloadVisualSlidesPdf = async () => {
    if (isGeneratingPdf || visualProgress) return;
    setVisualProgress({ current: 1, total: 22 });
    const filename = isFa
      ? 'Jiang_Katsamakas_2010_Visual_Slides_FA.pdf'
      : 'Jiang_Katsamakas_2010_Visual_Slides.pdf';
    try {
      const bytes = await generateVisualSlidesPdfBytes(lang, (current, total) => {
        setVisualProgress({ current, total });
      });
      triggerBlobDownload(bytes, filename, 'application/pdf');
      flashStatus(
        isFa
          ? `فایل ۲۲ اسلاید گرافیکی فارسی ${filename} دانلود شد`
          : `Downloaded 22-slide ${filename}`
      );
    } catch {
      flashStatus(
        isFa
          ? 'خطا در ساخت PDF گرافیکی — لطفاً دوباره تلاش کنید.'
          : 'Could not generate Visual Slides PDF — please try again.'
      );
    } finally {
      setVisualProgress(null);
    }
  };

  const handleDownloadSummary = () => {
    if (isFa) {
      const md = buildExecutiveSummaryMarkdownFa();
      triggerBlobDownload(md, 'Jiang_Katsamakas_2010_Summary_FA.md', 'text/markdown;charset=utf-8');
      flashStatus('فایل Jiang_Katsamakas_2010_Summary_FA.md دانلود شد');
    } else {
      const md = buildExecutiveSummaryMarkdown();
      triggerBlobDownload(md, 'Jiang_Katsamakas_2010_Summary.md', 'text/markdown;charset=utf-8');
      flashStatus('Downloaded Jiang_Katsamakas_2010_Summary.md');
    }
  };

  const handleDownloadTranscript = () => {
    if (isFa) {
      const txt = buildTranscriptionTextFa();
      triggerBlobDownload(
        txt,
        'Jiang_Katsamakas_2010_Transcription_FA.txt',
        'text/plain;charset=utf-8'
      );
      flashStatus('فایل Jiang_Katsamakas_2010_Transcription_FA.txt دانلود شد');
    } else {
      const txt = buildTranscriptionText();
      triggerBlobDownload(
        txt,
        'Jiang_Katsamakas_2010_Transcription.txt',
        'text/plain;charset=utf-8'
      );
      flashStatus('Downloaded Jiang_Katsamakas_2010_Transcription.txt');
    }
  };

  const handleCopy = async (key: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      flashStatus(
        isFa
          ? 'دسترسی به کلیپ‌بورد در آیفریم محدود است — از دکمه دانلود استفاده کنید.'
          : 'Clipboard access blocked in iframe — use Download instead.'
      );
    }
  };

  const summarySections = isFa ? EXECUTIVE_SUMMARY_SECTIONS_FA : EXECUTIVE_SUMMARY_SECTIONS;
  const slideTranscripts = isFa ? SLIDE_TRANSCRIPTIONS_FA : SLIDE_TRANSCRIPTIONS;

  const tabs: [ExportTab, string][] = isFa
    ? [
        ['pdf', 'جزوه PDF فارسی'],
        ['summary', 'خلاصه مدیریتی'],
        ['transcript', 'متن کامل (۲۲ اسلاید)'],
      ]
    : [
        ['pdf', 'PDF Handout'],
        ['summary', 'Executive Summary'],
        ['transcript', 'Full Transcription (22 Slides)'],
      ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Export PDF, executive summary, and full transcription"
      className="fixed inset-0 z-50 bg-[#1A1816]/50 backdrop-blur-[2px] flex items-center justify-center p-4 lg:p-8 print:hidden"
      onClick={onClose}
    >
      <div
        className="anim-modal-pop bg-[#F8F7F4] border border-[#DFDCD4] rounded-xl w-full max-w-5xl max-h-[86vh] flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#DFDCD4] flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className={isFa ? 'font-persian' : ''} dir={isFa ? 'rtl' : 'ltr'}>
            <h2 className={isFa ? 'text-lg font-bold text-[#1A1816]' : 'font-display text-lg font-semibold text-[#1A1816]'}>
              {isFa
                ? 'جزوه PDF، خلاصه مدیریتی و متن کامل ارائه (فارسی)'
                : 'Presentation PDF, Executive Summary & Full Transcription'}
            </h2>
            <p className="text-xs text-[#57534E] mt-0.5">
              {isFa
                ? 'دانلود جزوه چندصفحه‌ای فارسی با حروف‌چینی راست‌به‌چپ، خلاصه تحلیلی و متن گفتار کامل ۲۰ دقیقه‌ای.'
                : 'Download a formatted multi-page PDF handout, concise summary, or complete 20-minute spoken script.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Language Switcher */}
            <div
              className="inline-flex items-center gap-1 p-1 bg-[#EFECE6] rounded-md border border-[#DFDCD4]"
              role="group"
              aria-label="Export language"
            >
              <Globe className="w-3.5 h-3.5 text-[#57534E] mx-1.5" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLang('fa')}
                aria-pressed={isFa}
                className={`font-persian px-2.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                  isFa ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-[#57534E] hover:text-[#1A1816]'
                }`}
              >
                فارسی
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={!isFa}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                  !isFa ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-[#57534E] hover:text-[#1A1816]'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close export modal"
              className="p-2 text-[#57534E] hover:text-[#1A1816] rounded-md border border-[#DFDCD4] bg-white"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tab Strip & Primary Action Bar */}
        <div
          dir={isFa ? 'rtl' : 'ltr'}
          className="px-6 py-3 bg-[#F8F7F4] border-b border-[#DFDCD4] flex flex-wrap items-center justify-between gap-3 shrink-0"
        >
          <div
            className={`flex items-center gap-1 p-1 bg-[#EFECE6] rounded-md ${isFa ? 'font-persian' : ''}`}
            role="tablist"
            aria-label="Handout views"
          >
            {tabs.map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                  tab === key ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-[#57534E] hover:text-[#1A1816]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {statusMsg && (
              <span
                className={`text-xs font-medium text-[#15803D] whitespace-nowrap ${isFa ? 'font-persian' : ''}`}
              >
                {statusMsg}
              </span>
            )}
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf || Boolean(visualProgress)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E3A8A] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap ${
                isFa ? 'font-persian' : ''
              }`}
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isGeneratingPdf
                  ? isFa
                    ? 'در حال ساخت PDF...'
                    : 'Generating PDF...'
                  : isFa
                    ? 'دانلود PDF فارسی'
                    : 'Download PDF'}
              </span>
            </button>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div
          className={`flex-1 min-h-0 overflow-y-auto p-6 ${isFa ? 'font-persian' : ''}`}
          dir={isFa ? 'rtl' : 'ltr'}
        >
          {tab === 'pdf' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 bg-white border border-[#DFDCD4] rounded-lg p-5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isFa
                      ? 'فایل PDF 1.4 چندصفحه‌ای · راست‌به‌چپ با قلم وزیرمتن (Vazirmatn)'
                      : 'Direct PDF 1.4 Handout · Multi-Page US Letter'}
                  </span>
                </div>
                <h3
                  className={
                    isFa
                      ? 'text-xl font-bold text-[#1A1816]'
                      : 'font-display text-xl font-semibold text-[#1A1816]'
                  }
                >
                  {isFa
                    ? 'بسته کامل جزوه فارسی ارائه کلاسی (.pdf)'
                    : 'Complete Class Presentation Package (.pdf)'}
                </h3>
                <p className="text-xs text-[#57534E] leading-relaxed">
                  {isFa
                    ? 'به‌صورت مستقیم در مرورگر شما با حروف‌چینی کامل فارسی (RTL) ساخته می‌شود تا در macOS Preview، ویندوز و آیپد بدون هیچ‌گونه مشکل فونت یا شکستگی حروف باز شود. این فایل شامل موارد زیر است:'
                    : 'Generated directly in your browser for instant, reliable saving on macOS, Windows, and iPad. Includes everything you need to rehearse or distribute as a seminar handout:'}
                </p>
                <ul
                  className={`space-y-2 text-xs text-[#1A1816] leading-relaxed list-disc ${
                    isFa ? 'pr-5' : 'pl-5'
                  }`}
                >
                  {isFa ? (
                    <>
                      <li>
                        <strong>کارت عنوان و مشخصات مقاله:</strong> استناد کامل نشریه ECRA و پارامترهای پایه کالیبراسیون مدل.
                      </li>
                      <li>
                        <strong>بخش اول — خلاصه مدیریتی و جدول ۲:</strong> جمع‌بندی دقیق لم‌های ۱ تا ۶، قضایای ۱ تا ۳، نقطه کمینه منحنی U (<span className="font-mono">m* = 0.414</span>) و سلسله‌مراتب کتاب‌خوانی شکل ۶.
                      </li>
                      <li>
                        <strong>بخش دوم — راهنما و متن کامل ۲۲ اسلاید:</strong> عناوین فارسی، زمان‌بندی حدود ۲۰ دقیقه‌ای، راهنمای تعامل زنده با اسلایدرها و گفتار روان دانشگاهی برای هر اسلاید.
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <strong>Title Cover &amp; Citation Block:</strong> Full journal metadata and baseline calibration parameters.
                      </li>
                      <li>
                        <strong>Part I — Executive Summary &amp; Table 2 Reference:</strong> Concise synthesis of Lemmas 1–6, Propositions 1–3, the U-curve minimum (<span className="font-mono">m* = 0.414</span>), and Figure 6’s readership ranking.
                      </li>
                      <li>
                        <strong>Part II — All 22 Slides &amp; Full Spoken Transcription:</strong> Slide titles, timing markers (~20 min total), live interactive cues, key takeaways, and natural lecture narration.
                      </li>
                    </>
                  )}
                </ul>
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf || Boolean(visualProgress)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E3A8A] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isGeneratingPdf
                        ? isFa
                          ? 'در حال تولید جزوه PDF...'
                          : 'Generating Handout...'
                        : isFa
                          ? 'دانلود جزوه فارسی (.pdf)'
                          : 'Download Handout (.pdf)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadVisualSlidesPdf}
                    disabled={isGeneratingPdf || Boolean(visualProgress)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#1A1816] bg-[#F8F7F4] border border-[#DFDCD4] hover:border-[#1D4ED8] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                    <span>
                      {visualProgress
                        ? isFa
                          ? `در حال ذخیره اسلاید ${toPersianDigits(visualProgress.current)} از ${toPersianDigits(visualProgress.total)}...`
                          : `Capturing Slide ${visualProgress.current} / ${visualProgress.total}...`
                        : isFa
                          ? 'دانلود PDF گرافیکی ۲۲ اسلاید'
                          : 'Download Visual Slides (.pdf)'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white border border-[#DFDCD4] rounded-lg p-5 space-y-3">
                  <div className="text-xs font-semibold text-[#1A1816]">
                    {isFa ? 'خروجی‌های متنی جداگانه (قابل ویرایش)' : 'Individual Text Exports'}
                  </div>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {isFa
                      ? 'اگر فایل متنی قابل ویرایش برای نوشن، گوگل داکس، یادداشت‌برداری یا تمرین ارائه نیاز دارید:'
                      : 'Need editable text for study guides, Notion, Google Docs, or rehearsal cue cards?'}
                  </p>
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={handleDownloadSummary}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#1A1816] bg-[#F8F7F4] border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md transition-colors"
                    >
                      <span>{isFa ? 'خلاصه مدیریتی فارسی (.md)' : 'Executive Summary (.md)'}</span>
                      <Download className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadTranscript}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#1A1816] bg-[#F8F7F4] border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md transition-colors"
                    >
                      <span>
                        {isFa
                          ? 'متن کامل ۲۲ اسلاید فارسی (.txt)'
                          : 'Full 22-Slide Transcription (.txt)'}
                      </span>
                      <Download className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="bg-[#EFECE6]/70 border border-[#DFDCD4] rounded-lg p-4 text-xs text-[#57534E] leading-relaxed">
                  {isFa ? (
                    <>
                      <strong className="text-[#1A1816]">دو فایل PDF آماده:</strong> دکمه{' '}
                      <em>دانلود جزوه فارسی</em> خلاصه مدیریتی و متن کامل فارسی را می‌سازد و دکمه{' '}
                      <em>دانلود PDF گرافیکی ۲۲ اسلاید</em> هر ۲۲ اسلاید را با تمام نمودارها به‌صورت افقی (Landscape) در یک فایل PDF ذخیره می‌کند.
                    </>
                  ) : (
                    <>
                      <strong className="text-[#1A1816]">Two Direct PDF Options:</strong>{' '}
                      <em>Download Handout (.pdf)</em> builds the summary + full transcript PDF, while{' '}
                      <em>Download Visual Slides (.pdf)</em> captures all 22 visual slides (with live charts and diagrams) into a landscape 22-page PDF directly in your browser.
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'summary' && (
            <div className="bg-white border border-[#DFDCD4] rounded-lg p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EAE7DF]">
                <div>
                  <div className="text-xs font-medium text-[#57534E]">
                    {isFa ? PAPER_META_FA.journal : PAPER_META.journal}
                  </div>
                  <h3
                    className={
                      isFa
                        ? 'text-xl font-bold text-[#1A1816] mt-1'
                        : 'font-display text-xl font-semibold text-[#1A1816] mt-0.5'
                    }
                  >
                    {isFa
                      ? `خلاصه مدیریتی · ${PAPER_META_FA.authors}`
                      : `Executive Summary · ${PAPER_META.authors}`}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `summary-${lang}`,
                        isFa ? buildExecutiveSummaryMarkdownFa() : buildExecutiveSummaryMarkdown()
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A1816] bg-[#F8F7F4] border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copiedKey === `summary-${lang}` ? (
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                    )}
                    <span>
                      {copiedKey === `summary-${lang}`
                        ? isFa
                          ? 'کپی شد'
                          : 'Copied'
                        : isFa
                          ? 'کپی خلاصه'
                          : 'Copy Summary'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A1816] bg-white border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                    <span>{isFa ? 'دانلود .md' : 'Download .md'}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {summarySections.map((sec) => (
                  <div key={sec.heading} className="space-y-1.5">
                    <h4 className="text-sm font-bold text-[#1E3A8A]">{sec.heading}</h4>
                    <ul
                      className={`space-y-1.5 text-xs text-[#1A1816] leading-relaxed list-disc ${
                        isFa ? 'pr-5' : 'pl-5'
                      }`}
                    >
                      {sec.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {isFa && (
                <div className="pt-4 border-t border-[#EAE7DF] space-y-2.5">
                  <h4 className="text-sm font-bold text-[#1E3A8A]">
                    مقایسه تعادل‌های پایه (جدول ۲ · k = m = 1)
                  </h4>
                  <div className="overflow-x-auto border border-[#DFDCD4] rounded-lg">
                    <table className="w-full text-xs border-collapse">
                      <thead>
                        <tr className="bg-[#F8F7F4] border-b border-[#DFDCD4] text-[#1A1816]">
                          <th className="py-2 px-3 text-right font-semibold">رژیم بازار</th>
                          <th className="py-2 px-3 text-center font-semibold">قیمت کاغذی (A/B)</th>
                          <th className="py-2 px-3 text-center font-semibold">قیمت الکترونیکی</th>
                          <th className="py-2 px-3 text-center font-semibold">کل کتاب‌خوانی</th>
                          <th className="py-2 px-3 text-center font-semibold">سود A / B / E</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAE7DF]">
                        {TABLE2_ROWS_FA.map((row, idx) => (
                          <tr
                            key={row.regime}
                            className={idx === TABLE2_ROWS_FA.length - 1 ? 'bg-[#FEF2F2]/70' : 'bg-white'}
                          >
                            <td className="py-2 px-3 font-medium text-[#1A1816]">{row.regime}</td>
                            <td className="py-2 px-3 text-center font-mono tabular-nums" dir="ltr">
                              {row.paperPrice}
                            </td>
                            <td className="py-2 px-3 text-center font-mono tabular-nums" dir="ltr">
                              {row.ebookPrice}
                            </td>
                            <td
                              className={`py-2 px-3 text-center font-mono font-semibold tabular-nums ${
                                idx === TABLE2_ROWS_FA.length - 1 ? 'text-[#B91C1C]' : 'text-[#1A1816]'
                              }`}
                              dir="ltr"
                            >
                              {row.readership}
                            </td>
                            <td className="py-2 px-3 text-center font-mono tabular-nums" dir="ltr">
                              {row.profits}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'transcript' && (
            <div className="space-y-4">
              <div className="bg-white border border-[#DFDCD4] rounded-lg px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#57534E]">
                  {isFa ? (
                    <>
                      <strong className="text-[#1A1816]">متن کامل گفتار ۲۲ اسلاید (فارسی)</strong> · زمان تقریبی ارائه: ۲۰ دقیقه (شامل نمایش تعاملی اسلایدرها)
                    </>
                  ) : (
                    <>
                      <strong className="text-[#1A1816]">Complete 22-Slide Spoken Script</strong> · Estimated delivery time: ~20 minutes (including live interactive demos)
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `transcript-${lang}`,
                        isFa ? buildTranscriptionTextFa() : buildTranscriptionText()
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A1816] bg-[#F8F7F4] border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
                  >
                    {copiedKey === `transcript-${lang}` ? (
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                    )}
                    <span>
                      {copiedKey === `transcript-${lang}`
                        ? isFa
                          ? 'کپی شد'
                          : 'Copied'
                        : isFa
                          ? 'کپی متن کامل'
                          : 'Copy Full Script'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTranscript}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A1816] bg-white border border-[#DFDCD4] hover:border-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                    <span>{isFa ? 'دانلود .txt' : 'Download .txt'}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {slideTranscripts.map((item) => (
                  <article
                    key={item.slideNumber}
                    className="bg-white border border-[#DFDCD4] rounded-lg p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-[#B45309] tabular-nums">
                          {isFa
                            ? `اسلاید ${toPersianDigits(String(item.slideNumber).padStart(2, '0'))}`
                            : `Slide ${String(item.slideNumber).padStart(2, '0')}`}
                        </span>
                        <span aria-hidden="true" className="text-[#A8A29E]">·</span>
                        <span className="text-[#57534E]">{item.section}</span>
                        <span aria-hidden="true" className="text-[#A8A29E]">·</span>
                        <span className="font-mono text-[#57534E] tabular-nums" dir="ltr">
                          {item.duration}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToSlide(item.slideNumber - 1);
                          onClose();
                        }}
                        className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
                      >
                        {isFa ? 'رفتن به اسلاید ←' : 'Go to Slide →'}
                      </button>
                    </div>

                    <h4
                      className={
                        isFa
                          ? 'text-base font-bold text-[#1A1816]'
                          : 'font-display text-base font-semibold text-[#1A1816]'
                      }
                    >
                      {item.title}
                    </h4>

                    {item.cue && (
                      <div className="text-[11px] font-medium text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] rounded px-2.5 py-1">
                        {item.cue}
                      </div>
                    )}

                    <p className="text-xs text-[#1A1816] leading-relaxed">{item.transcript}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
