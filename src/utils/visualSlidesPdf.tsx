import React from 'react';
import { createRoot } from 'react-dom/client';
import { toJpeg } from 'html-to-image';
import { LanguageProvider, type Lang } from '../context/LanguageContext';
import { getAllSlides } from '../slides/deck';
import type { SlideDefinition } from '../slides/slideTypes';
import { assembleJpegPagesPdf, toPersianDigits, type JpegPageInput } from './persianPdfGenerator';

const SLIDE_W = 1200;
const SLIDE_H = 760;
const PIXEL_RATIO = 1.5;

function dataUrlToBytes(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1] ?? '';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function nextFrames(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.setTimeout(resolve, 35);
      });
    });
  });
}

const PrintableSlideFrame: React.FC<{
  slide: SlideDefinition;
  totalSlides: number;
  lang: Lang;
}> = ({ slide, totalSlides, lang }) => {
  const isFa = lang === 'fa';
  const numStr = String(slide.number).padStart(2, '0');
  const totalStr = String(totalSlides);

  return (
    <LanguageProvider initialLang={lang} syncDocumentLang={false}>
      <div
        dir={isFa ? 'rtl' : 'ltr'}
        className={`w-[1200px] h-[760px] bg-[#F8F7F4] text-[#1A1816] flex flex-col overflow-hidden ${
          isFa ? 'font-persian' : ''
        }`}
        style={{ width: `${SLIDE_W}px`, height: `${SLIDE_H}px` }}
      >
        <div className="flex-1 min-h-0 px-10 pt-7 pb-4 flex flex-col overflow-hidden">
          {slide.number > 1 && (
            <div className="pb-3.5 mb-4 border-b border-[#DFDCD4] shrink-0">
              <div className="flex items-baseline justify-between gap-4">
                <div className="text-xs font-medium text-[#57534E]">{slide.sectionLabel}</div>
                <div className="text-xs text-[#78716C] tabular-nums whitespace-nowrap">
                  {isFa
                    ? `اسلاید ${toPersianDigits(numStr)} از ${toPersianDigits(totalStr)}`
                    : `Slide ${numStr} / ${totalStr}`}
                </div>
              </div>
              <h2
                className={`${
                  isFa
                    ? 'text-2xl font-bold'
                    : 'font-display text-[1.75rem] font-semibold tracking-tight'
                } text-[#1A1816] mt-1 leading-tight`}
              >
                {slide.title}
              </h2>
              {slide.subtitle && (
                <p className="text-xs text-[#57534E] mt-1">{slide.subtitle}</p>
              )}
            </div>
          )}
          <div className="flex-1 min-h-0 flex flex-col justify-center overflow-hidden">
            {slide.render(() => {})}
          </div>
        </div>

        <div className="h-9 px-10 bg-[#EFECE6] border-t border-[#DFDCD4] flex items-center justify-between text-[11px] text-[#57534E] shrink-0">
          <span>
            {isFa
              ? 'جیانگ و کاتساماکاس (۲۰۱۰) · نشریه پژوهش‌ها و کاربردهای تجارت الکترونیک (ECRA)'
              : 'Jiang & Katsamakas (2010) · Electronic Commerce Research and Applications'}
          </span>
          <span className="tabular-nums">
            {isFa
              ? `${toPersianDigits(numStr)} / ${toPersianDigits(totalStr)} · ${slide.shortTitle}`
              : `${numStr} / ${totalStr} · ${slide.shortTitle}`}
          </span>
        </div>
      </div>
    </LanguageProvider>
  );
};

/**
 * Renders every one of the 22 visual slides (with live SVG charts, Salop diagrams,
 * 3D surfaces, and tables) offscreen in either Persian (RTL) or English (LTR) and
 * packages them into a crisp landscape PDF 1.4 file that downloads directly in any
 * browser—even inside sandboxed iframes where window.print() is blocked.
 */
export async function generateVisualSlidesPdfBytes(
  lang: Lang = 'fa',
  onProgress?: (current: number, total: number) => void
): Promise<Uint8Array> {
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1500)),
      ]);
    } catch {
      // Proceed with fallback fonts if font readiness times out
    }
  }

  const slides = getAllSlides(lang);
  const host = document.createElement('div');
  host.className = 'pdf-capture-static';
  host.setAttribute('aria-hidden', 'true');
  host.style.position = 'fixed';
  host.style.left = '-10000px';
  host.style.top = '0';
  host.style.width = `${SLIDE_W}px`;
  host.style.height = `${SLIDE_H}px`;
  host.style.overflow = 'hidden';
  host.style.pointerEvents = 'none';
  document.body.appendChild(host);

  const root = createRoot(host);
  const pages: JpegPageInput[] = [];
  const totalSlides = slides.length;

  try {
    for (let i = 0; i < totalSlides; i++) {
      const slide = slides[i];
      onProgress?.(i + 1, totalSlides);

      root.render(
        <PrintableSlideFrame key={`${lang}-${slide.id}`} slide={slide} totalSlides={totalSlides} lang={lang} />
      );
      await nextFrames();

      const target = host.firstElementChild as HTMLElement | null;
      if (!target) {
        throw new Error(`Failed to mount slide ${slide.number} for PDF capture`);
      }

      let dataUrl: string;
      try {
        dataUrl = await toJpeg(target, {
          width: SLIDE_W,
          height: SLIDE_H,
          pixelRatio: PIXEL_RATIO,
          quality: 0.9,
          backgroundColor: '#F8F7F4',
          cacheBust: false,
        });
      } catch {
        // Fallback if any cross-origin stylesheet blocks font inlining
        dataUrl = await toJpeg(target, {
          width: SLIDE_W,
          height: SLIDE_H,
          pixelRatio: PIXEL_RATIO,
          quality: 0.9,
          backgroundColor: '#F8F7F4',
          skipFonts: true,
          cacheBust: false,
        });
      }

      pages.push({
        jpegBytes: dataUrlToBytes(dataUrl),
        widthPx: Math.round(SLIDE_W * PIXEL_RATIO),
        heightPx: Math.round(SLIDE_H * PIXEL_RATIO),
      });
    }
  } finally {
    root.unmount();
    if (host.parentNode) {
      host.parentNode.removeChild(host);
    }
  }

  // Exact 1200:760 landscape aspect ratio in PDF points (US Letter Landscape width 792pt x 502pt)
  return assembleJpegPagesPdf(pages, 792, 502);
}
