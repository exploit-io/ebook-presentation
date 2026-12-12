import {
  EXECUTIVE_SUMMARY_SECTIONS,
  PAPER_META,
  SLIDE_TRANSCRIPTIONS,
} from './presentationExports';

/**
 * Converts Unicode math & typographic punctuation into crisp WinAnsi-safe ASCII
 * so standard PDF Type1 fonts (Helvetica / Courier) render cleanly in macOS Preview,
 * Acrobat, Chrome, and Safari with zero missing glyphs.
 */
export function sanitizeForPdf(text: string): string {
  return text
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/—/g, ' -- ')
    .replace(/–/g, '-')
    .replace(/−/g, '-')
    .replace(/·/g, ' | ')
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/↓/g, '(down)')
    .replace(/↑/g, '(up)')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≈/g, '~=')
    .replace(/ρ/g, 'rho')
    .replace(/Π/g, 'Pi')
    .replace(/∂/g, 'd')
    .replace(/√/g, 'sqrt')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapePdfString(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = sanitizeForPdf(text);
  if (!clean) return [];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

type FontKey = 'F1' | 'F2' | 'F3' | 'F4';

interface PageBuilder {
  ops: string[];
  y: number;
}

/**
 * Generates a standards-compliant, multi-page PDF 1.4 handout containing:
 *  - Title cover & citation block
 *  - Executive summary & Table 2 equilibrium reference
 *  - Complete 22-slide guide with key takeaways, interactive cues, and spoken transcription
 */
export function generatePresentationPdfBytes(): Uint8Array {
  const PAGE_W = 612; // US Letter width (pt)
  const PAGE_H = 792; // US Letter height (pt)
  const MARGIN_X = 52;
  const TOP_Y = 736;
  const BOTTOM_Y = 58;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;

  const pages: PageBuilder[] = [];
  let page: PageBuilder = { ops: [], y: TOP_Y };
  pages.push(page);

  const newPage = () => {
    page = { ops: [], y: TOP_Y };
    pages.push(page);
  };

  const ensureSpace = (neededPt: number) => {
    if (page.y - neededPt < BOTTOM_Y) {
      newPage();
    }
  };

  const drawText = (
    text: string,
    x: number,
    y: number,
    font: FontKey,
    size: number,
    rgb: [number, number, number] = [0.1, 0.09, 0.08]
  ) => {
    const escaped = escapePdfString(sanitizeForPdf(text));
    page.ops.push(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg 1 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Tm (${escaped}) Tj ET`
    );
  };

  const drawRule = (y: number, rgb: [number, number, number] = [0.85, 0.84, 0.8], width = 0.75) => {
    page.ops.push(
      `${width} w ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG ${MARGIN_X} ${y.toFixed(1)} m ${(PAGE_W - MARGIN_X).toFixed(1)} ${y.toFixed(1)} l S`
    );
  };

  const drawRect = (
    x: number,
    y: number,
    w: number,
    h: number,
    fillRgb: [number, number, number],
    strokeRgb?: [number, number, number]
  ) => {
    page.ops.push(
      `${fillRgb[0].toFixed(3)} ${fillRgb[1].toFixed(3)} ${fillRgb[2].toFixed(3)} rg ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`
    );
    if (strokeRgb) {
      page.ops.push(
        `0.6 w ${strokeRgb[0].toFixed(3)} ${strokeRgb[1].toFixed(3)} ${strokeRgb[2].toFixed(3)} RG ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re S`
      );
    }
  };

  const writeWrapped = (
    text: string,
    opts: {
      font?: FontKey;
      size?: number;
      lineHeight?: number;
      maxChars?: number;
      indent?: number;
      rgb?: [number, number, number];
      bullet?: string;
    } = {}
  ) => {
    const font = opts.font ?? 'F1';
    const size = opts.size ?? 10;
    const lineHeight = opts.lineHeight ?? size * 1.42;
    const maxChars = opts.maxChars ?? Math.floor((CONTENT_W - (opts.indent ?? 0)) / (size * 0.51));
    const indent = opts.indent ?? 0;
    const rgb = opts.rgb ?? [0.15, 0.14, 0.13];

    const lines = wrapText(text, maxChars);
    for (let i = 0; i < lines.length; i++) {
      ensureSpace(lineHeight);
      if (i === 0 && opts.bullet) {
        drawText(opts.bullet, MARGIN_X + indent - 10, page.y, 'F2', size, [0.11, 0.31, 0.85]);
      }
      drawText(lines[i], MARGIN_X + indent, page.y, font, size, rgb);
      page.y -= lineHeight;
    }
  };

  // =========================================================================
  // PAGE 1: COVER HEADER + EXECUTIVE SUMMARY
  // =========================================================================
  drawRect(MARGIN_X, page.y - 82, CONTENT_W, 96, [0.97, 0.97, 0.96], [0.87, 0.86, 0.83]);
  drawText('ACADEMIC CLASS PRESENTATION HANDOUT, SUMMARY & TRANSCRIPTION', MARGIN_X + 14, page.y - 4, 'F2', 8.5, [0.11, 0.31, 0.85]);

  const titleLines = wrapText(PAPER_META.title, 58);
  let ty = page.y - 24;
  for (const tl of titleLines) {
    drawText(tl, MARGIN_X + 14, ty, 'F2', 15, [0.1, 0.09, 0.08]);
    ty -= 19;
  }
  drawText(`${PAPER_META.authors}  |  ${PAPER_META.journal}`, MARGIN_X + 14, page.y - 68, 'F3', 8.8, [0.34, 0.33, 0.31]);

  page.y -= 104;

  // Executive Summary Section Heading
  drawText('PART I: EXECUTIVE SUMMARY', MARGIN_X, page.y, 'F2', 12, [0.11, 0.31, 0.85]);
  page.y -= 8;
  drawRule(page.y, [0.11, 0.31, 0.85], 1.1);
  page.y -= 16;

  for (const sec of EXECUTIVE_SUMMARY_SECTIONS) {
    ensureSpace(44);
    drawText(sec.heading, MARGIN_X, page.y, 'F2', 10.5, [0.1, 0.09, 0.08]);
    page.y -= 15;
    for (const bullet of sec.bullets) {
      writeWrapped(bullet, {
        font: 'F1',
        size: 9.4,
        lineHeight: 13.4,
        indent: 14,
        maxChars: 92,
        bullet: '-',
      });
      page.y -= 3;
    }
    page.y -= 6;
  }

  // Table 2 Compact Reference Box
  ensureSpace(125);
  drawText('Baseline Equilibrium Reference (Table 2: V=26, c=10, t=35, t_e1=20, rho=0.2, k=m=1)', MARGIN_X, page.y, 'F2', 9.8, [0.11, 0.31, 0.85]);
  page.y -= 12;

  const tableRows = [
    'Regime                        | Paper P_A/P_B   | P_e    | Readership | Profit A / B / E',
    '------------------------------+-----------------+--------+------------+---------------------',
    'Physical Duopoly (Pre-Entry)  | $18.000         |   --   |   0.914    | 3.657 / 3.657 /  --',
    'Simultaneous (Indep. E)       | $17.724         | $3.237 |   0.957    | 3.409 / 3.409 / 0.239',
    'Case 1 (Indep. E Leads)       | $17.742         | $3.417 |   0.955    | 3.425 / 3.425 / 0.240',
    'Case 2 (Paper Sellers Lead)   | $18.153         | $3.451 |   0.916    | 3.418 / 3.418 / 0.272',
    'Case 3 (Integrated A Owns E)  | $18.559/$17.979 | $5.794 |   0.907    | 3.781*/ 3.638 / 0.162',
  ];

  drawRect(MARGIN_X, page.y - 98, CONTENT_W, 102, [0.97, 0.97, 0.96], [0.87, 0.86, 0.83]);
  let rowY = page.y - 10;
  for (let i = 0; i < tableRows.length; i++) {
    drawText(tableRows[i], MARGIN_X + 10, rowY, 'F4', 7.8, i === 0 ? [0.1, 0.09, 0.08] : [0.22, 0.21, 0.2]);
    rowY -= 12.5;
  }
  page.y -= 114;

  // =========================================================================
  // PART II: FULL 22-SLIDE PRESENTATION GUIDE & LECTURE TRANSCRIPTION
  // =========================================================================
  newPage();
  drawText('PART II: COMPLETE 22-SLIDE GUIDE & LECTURE TRANSCRIPTION', MARGIN_X, page.y, 'F2', 12, [0.11, 0.31, 0.85]);
  page.y -= 8;
  drawRule(page.y, [0.11, 0.31, 0.85], 1.1);
  page.y -= 18;

  for (const slide of SLIDE_TRANSCRIPTIONS) {
    // Keep slide header + takeaway + first 2 transcript lines together
    ensureSpace(120);

    drawText(
      `SLIDE ${String(slide.slideNumber).padStart(2, '0')} / 22  |  ${slide.section.toUpperCase()}  |  ${slide.duration}`,
      MARGIN_X,
      page.y,
      'F2',
      8.5,
      [0.71, 0.33, 0.04]
    );
    page.y -= 14;

    writeWrapped(slide.title, {
      font: 'F2',
      size: 11.2,
      lineHeight: 14.5,
      maxChars: 78,
      rgb: [0.1, 0.09, 0.08],
    });
    page.y -= 2;

    writeWrapped(`Key Takeaway: ${slide.keyTakeaway}`, {
      font: 'F3',
      size: 9.2,
      lineHeight: 12.8,
      maxChars: 94,
      rgb: [0.12, 0.23, 0.54],
    });

    if (slide.cue) {
      writeWrapped(`[${slide.cue}]`, {
        font: 'F4',
        size: 8.2,
        lineHeight: 11.8,
        maxChars: 92,
        rgb: [0.08, 0.5, 0.24],
      });
    }

    page.y -= 3;
    writeWrapped(slide.transcript, {
      font: 'F1',
      size: 9.5,
      lineHeight: 13.6,
      maxChars: 94,
      rgb: [0.18, 0.17, 0.16],
    });

    page.y -= 8;
    drawRule(page.y, [0.9, 0.89, 0.86], 0.5);
    page.y -= 14;
  }

  // Add running header & footer to every page
  const totalPages = pages.length;
  for (let idx = 0; idx < totalPages; idx++) {
    const p = pages[idx];
    const headerStr = escapePdfString('Jiang & Katsamakas (2010) -- E-Book Technology & Market Asymmetries');
    const footerStr = escapePdfString(`Page ${idx + 1} of ${totalPages}`);
    p.ops.push(
      `BT /F1 8 Tf 0.450 0.440 0.420 rg 1 0 0 1 ${MARGIN_X} ${(PAGE_H - 30).toFixed(1)} Tm (${headerStr}) Tj ET`,
      `0.5 w 0.880 0.870 0.840 RG ${MARGIN_X} 42 m ${PAGE_W - MARGIN_X} 42 l S`,
      `BT /F1 8 Tf 0.450 0.440 0.420 rg 1 0 0 1 ${(PAGE_W - MARGIN_X - 54).toFixed(1)} 28 Tm (${footerStr}) Tj ET`
    );
  }

  // Assemble PDF 1.4 objects with exact byte-offset xref table
  // Object numbering:
  //   1 = Catalog
  //   2 = Pages
  //   3 = Font F1 (Helvetica)
  //   4 = Font F2 (Helvetica-Bold)
  //   5 = Font F3 (Helvetica-Oblique)
  //   6 = Font F4 (Courier)
  //   For each page i (0..totalPages-1):
  //     pageObjId = 7 + i * 2
  //     contentObjId = 8 + i * 2
  const objects: string[] = [];
  const pageIds: number[] = [];
  for (let i = 0; i < totalPages; i++) {
    pageIds.push(7 + i * 2);
  }

  objects.push('<< /Type /Catalog /Pages 2 0 R >>');
  objects.push(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${totalPages} >>`);
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>');
  objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>');

  const encoder = new TextEncoder();
  for (let i = 0; i < totalPages; i++) {
    const contentId = 8 + i * 2;
    const stream = pages[i].ops.join('\n');
    const streamLen = encoder.encode(stream).length;
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    objects.push(`<< /Length ${streamLen} >>\nstream\n${stream}\nendstream`);
  }

  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // Object 0 is free head
  let byteOffset = 0;

  const pushStr = (s: string) => {
    const b = encoder.encode(s);
    chunks.push(b);
    byteOffset += b.length;
  };

  pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  for (let i = 0; i < objects.length; i++) {
    offsets.push(byteOffset);
    pushStr(`${i + 1} 0 obj\n${objects[i]}\nendobj\n`);
  }

  const xrefOffset = byteOffset;
  pushStr(`xref\n0 ${objects.length + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i <= objects.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  const totalBytes = chunks.reduce((acc, c) => acc + c.length, 0);
  const result = new Uint8Array(totalBytes);
  let pos = 0;
  for (const c of chunks) {
    result.set(c, pos);
    pos += c.length;
  }
  return result;
}

export function triggerBlobDownload(bytes: Uint8Array | string, filename: string, mimeType: string): void {
  const blob =
    typeof bytes === 'string'
      ? new Blob([bytes], { type: mimeType })
      : new Blob([bytes.buffer as ArrayBuffer], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}
