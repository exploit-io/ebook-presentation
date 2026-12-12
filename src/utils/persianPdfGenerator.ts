import {
  EXECUTIVE_SUMMARY_SECTIONS_FA,
  PAPER_META_FA,
  SLIDE_TRANSCRIPTIONS_FA,
  TABLE2_ROWS_FA,
} from './presentationExportsFa';

export interface JpegPageInput {
  jpegBytes: Uint8Array;
  widthPx: number;
  heightPx: number;
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

/**
 * Packages an array of JPEG-encoded page images into a standards-compliant
 * multi-page PDF 1.4 document using /Filter /DCTDecode XObjects and exact
 * byte-offset xref tables. Pure TypeScript with zero DOM dependency.
 */
export function assembleJpegPagesPdf(
  pages: JpegPageInput[],
  pageWidthPt = 612,
  pageHeightPt = 792
): Uint8Array {
  if (pages.length === 0) {
    throw new Error('assembleJpegPagesPdf requires at least one page');
  }

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // Object 0 is the free head
  let byteOffset = 0;

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    byteOffset += bytes.length;
  };

  const pushStr = (s: string) => {
    pushBytes(encoder.encode(s));
  };

  // Binary comment line signals binary PDF streams cleanly to readers
  pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // Object numbering:
  //   1 = Catalog
  //   2 = Pages
  //   For each page i (0..N-1):
  //     pageObjId    = 3 + i * 3
  //     imageObjId   = 4 + i * 3
  //     contentObjId = 5 + i * 3
  const pageIds = pages.map((_, i) => 3 + i * 3);
  const totalObjects = 2 + pages.length * 3;

  // 1: Catalog
  offsets.push(byteOffset);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  offsets.push(byteOffset);
  pushStr(
    `2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`
  );

  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    const pageId = 3 + i * 3;
    const imageId = 4 + i * 3;
    const contentId = 5 + i * 3;

    // Page object
    offsets.push(byteOffset);
    pushStr(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidthPt} ${pageHeightPt}] /Resources << /XObject << /Im0 ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );

    // Image XObject (raw JPEG stream with /DCTDecode)
    offsets.push(byteOffset);
    pushStr(
      `${imageId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.widthPx} /Height ${p.heightPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpegBytes.length} >>\nstream\n`
    );
    pushBytes(p.jpegBytes);
    pushStr('\nendstream\nendobj\n');

    // Page Content Stream drawing /Im0 across full US Letter MediaBox
    const contentStream = `q ${pageWidthPt} 0 0 ${pageHeightPt} 0 0 cm /Im0 Do Q`;
    const contentBytes = encoder.encode(contentStream);
    offsets.push(byteOffset);
    pushStr(
      `${contentId} 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`
    );
  }

  const xrefOffset = byteOffset;
  pushStr(`xref\n0 ${totalObjects + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i <= totalObjects; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  const totalBytes = chunks.reduce((sum, c) => sum + c.length, 0);
  const out = new Uint8Array(totalBytes);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1] ?? '';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Renders the complete Persian (RTL) class presentation handout onto crisp 2x US Letter
 * HTML5 canvases using the browser's native HarfBuzz/CoreText Persian glyph shaping & BiDi,
 * then packs every page into a standards-compliant multi-page PDF 1.4 binary.
 */
export async function generatePersianPresentationPdfBytes(): Promise<Uint8Array> {
  if (typeof document === 'undefined') {
    throw new Error('Persian canvas PDF rendering requires a browser environment');
  }

  // Ensure Vazirmatn webfont is ready before measuring/drawing Persian text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1800)),
      ]);
    } catch {
      // Fall back gracefully to system Persian fonts
    }
  }

  const W = 1224; // 2x US Letter width (144 DPI)
  const H = 1584; // 2x US Letter height (144 DPI)
  const MARGIN_X = 96;
  const TOP_Y = 120;
  const BOTTOM_Y = H - 108;
  const CONTENT_W = W - MARGIN_X * 2;
  const RIGHT_X = W - MARGIN_X;
  const FONT_FA = '"Vazirmatn", "Tahoma", "Geeza Pro", "DejaVu Sans", sans-serif';
  const FONT_MONO = '"IBM Plex Mono", ui-monospace, monospace';

  const canvases: HTMLCanvasElement[] = [];
  let canvas!: HTMLCanvasElement;
  let ctx!: CanvasRenderingContext2D;
  let y = TOP_Y;

  const createPage = () => {
    canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Failed to acquire 2D canvas context for Persian PDF rendering');
    }
    ctx = context;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    ctx.direction = 'rtl';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'right';
    canvases.push(canvas);
    y = TOP_Y;
  };

  const ensureSpace = (neededPx: number) => {
    if (y + neededPx > BOTTOM_Y) {
      createPage();
    }
  };

  const drawRule = (ruleY: number, color = '#DFDCD4', lineWidth = 1.5) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, ruleY);
    ctx.lineTo(RIGHT_X, ruleY);
    ctx.stroke();
    ctx.restore();
  };

  const drawBox = (
    x: number,
    topY: number,
    w: number,
    h: number,
    fill: string,
    stroke?: string
  ) => {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.fillRect(x, topY, w, h);
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, topY, w, h);
    }
    ctx.restore();
  };

  const writeRtlParagraph = (
    text: string,
    opts: {
      size?: number;
      weight?: number;
      color?: string;
      lineHeight?: number;
      indentRight?: number;
      bullet?: boolean;
      fontFamily?: string;
    } = {}
  ) => {
    const size = opts.size ?? 19;
    const weight = opts.weight ?? 400;
    const color = opts.color ?? '#292524';
    const lineHeight = opts.lineHeight ?? Math.round(size * 1.62);
    const indentRight = opts.indentRight ?? 0;
    const family = opts.fontFamily ?? FONT_FA;

    ctx.font = `${weight} ${size}px ${family}`;
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    const maxW = CONTENT_W - indentRight;
    const lines = wrapCanvasText(ctx, text, maxW);

    for (let i = 0; i < lines.length; i++) {
      ensureSpace(lineHeight);
      // Re-apply font & RTL after any page break
      ctx.font = `${weight} ${size}px ${family}`;
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      if (i === 0 && opts.bullet) {
        ctx.fillStyle = '#1D4ED8';
        ctx.fillText('•', RIGHT_X - indentRight + 18, y);
      }
      ctx.fillStyle = color;
      ctx.fillText(lines[i], RIGHT_X - indentRight, y);
      y += lineHeight;
    }
  };

  // =========================================================================
  // PAGE 1: COVER HEADER + PART I (EXECUTIVE SUMMARY)
  // =========================================================================
  createPage();

  // Cover Card
  const coverTop = y - 10;
  const coverH = 212;
  drawBox(MARGIN_X, coverTop, CONTENT_W, coverH, '#F8F7F4', '#DFDCD4');

  ctx.font = `600 16px ${FONT_FA}`;
  ctx.fillStyle = '#1D4ED8';
  ctx.fillText('جزوه خلاصه مدیریتی و متن کامل ارائه کلاسی (نسخه فارسی)', RIGHT_X - 24, coverTop + 20);

  ctx.font = `700 28px ${FONT_FA}`;
  ctx.fillStyle = '#1A1816';
  const coverTitleLines = wrapCanvasText(ctx, PAPER_META_FA.title, CONTENT_W - 48);
  let titleY = coverTop + 56;
  for (const line of coverTitleLines) {
    ctx.fillText(line, RIGHT_X - 24, titleY);
    titleY += 40;
  }

  ctx.font = `500 16px ${FONT_FA}`;
  ctx.fillStyle = '#57534E';
  ctx.fillText(`${PAPER_META_FA.authors}`, RIGHT_X - 24, coverTop + 144);
  ctx.font = `400 15px ${FONT_FA}`;
  ctx.fillText(`${PAPER_META_FA.journal}`, RIGHT_X - 24, coverTop + 174);

  y = coverTop + coverH + 34;

  // Part I Heading
  ctx.font = `700 23px ${FONT_FA}`;
  ctx.fillStyle = '#1D4ED8';
  ctx.fillText('بخش اول: خلاصه مدیریتی و یافته‌های کلیدی مقاله', RIGHT_X, y);
  y += 38;
  drawRule(y, '#1D4ED8', 2.2);
  y += 24;

  for (const sec of EXECUTIVE_SUMMARY_SECTIONS_FA) {
    ensureSpace(92);
    ctx.font = `700 20px ${FONT_FA}`;
    ctx.fillStyle = '#1A1816';
    ctx.fillText(sec.heading, RIGHT_X, y);
    y += 34;

    for (const b of sec.bullets) {
      writeRtlParagraph(b, {
        size: 18,
        weight: 400,
        lineHeight: 30,
        indentRight: 26,
        bullet: true,
        color: '#292524',
      });
      y += 8;
    }
    y += 12;
  }

  // Table 2 RTL Comparison Card
  ensureSpace(320);
  ctx.font = `700 19px ${FONT_FA}`;
  ctx.fillStyle = '#1D4ED8';
  ctx.fillText(
    'جدول ۲: مقایسه تعادل‌های پایه (V=26, c=10, t=35, t_e1=20, ρ=0.20, k=m=1)',
    RIGHT_X,
    y
  );
  y += 34;

  const colWidths = [350, 175, 130, 140, 237]; // sum = 1032 == CONTENT_W
  const rowH = 40;
  const headerH = 44;
  const tableH = headerH + TABLE2_ROWS_FA.length * rowH;

  drawBox(MARGIN_X, y, CONTENT_W, tableH, '#FFFFFF', '#DFDCD4');
  drawBox(MARGIN_X, y, CONTENT_W, headerH, '#F8F7F4', '#DFDCD4');

  const headers = [
    'رژیم بازار',
    'قیمت کاغذی (A/B)',
    'قیمت P_e',
    'کل کتاب‌خوانی',
    'سود A / B / E',
  ];

  // Draw RTL columns from right to left
  const drawTableRow = (
    cells: string[],
    rowTop: number,
    isHeader: boolean,
    highlightRow = false
  ) => {
    if (highlightRow) {
      drawBox(MARGIN_X + 1, rowTop, CONTENT_W - 2, rowH, '#FEF2F2');
    }
    let colRight = RIGHT_X;
    for (let c = 0; c < cells.length; c++) {
      const colW = colWidths[c];
      const cellCenter = colRight - colW / 2;
      ctx.save();
      if (c === 0) {
        ctx.direction = 'rtl';
        ctx.textAlign = 'right';
        ctx.font = `${isHeader ? 700 : 500} ${isHeader ? 16 : 15}px ${FONT_FA}`;
        ctx.fillStyle = isHeader ? '#1A1816' : '#292524';
        ctx.fillText(cells[c], colRight - 14, rowTop + (isHeader ? 13 : 11));
      } else {
        ctx.direction = isHeader ? 'rtl' : 'ltr';
        ctx.textAlign = 'center';
        ctx.font = isHeader ? `700 15px ${FONT_FA}` : `500 15px ${FONT_MONO}`;
        ctx.fillStyle = isHeader ? '#1A1816' : highlightRow && c === 3 ? '#B91C1C' : '#292524';
        ctx.fillText(cells[c], cellCenter, rowTop + (isHeader ? 13 : 12));
      }
      ctx.restore();

      colRight -= colW;
      if (c < cells.length - 1) {
        ctx.save();
        ctx.strokeStyle = '#EAE7DF';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(colRight, rowTop);
        ctx.lineTo(colRight, rowTop + (isHeader ? headerH : rowH));
        ctx.stroke();
        ctx.restore();
      }
    }
  };

  drawTableRow(headers, y, true);
  let tableRowY = y + headerH;
  TABLE2_ROWS_FA.forEach((r, idx) => {
    drawRule(tableRowY, '#EAE7DF', 1);
    drawTableRow(
      [r.regime, r.paperPrice, r.ebookPrice, r.readership, r.profits],
      tableRowY,
      false,
      idx === TABLE2_ROWS_FA.length - 1
    );
    tableRowY += rowH;
  });

  y += tableH + 14;
  ctx.font = `400 15px ${FONT_FA}`;
  ctx.fillStyle = '#57534E';
  ctx.fillText(
    '*در حالت ۳، سود کل فروشنده یکپارچه A برابر است با 3.619 (کاغذی) + 0.162 (الکترونیکی) = 3.781.',
    RIGHT_X,
    y
  );
  y += 28;

  // =========================================================================
  // PART II: COMPLETE 22-SLIDE PERSIAN GUIDE & SPOKEN TRANSCRIPTION
  // =========================================================================
  createPage();

  ctx.font = `700 23px ${FONT_FA}`;
  ctx.fillStyle = '#1D4ED8';
  ctx.fillText('بخش دوم: راهنما و متن کامل ارائه کلاسی (۲۲ اسلاید)', RIGHT_X, y);
  y += 38;
  drawRule(y, '#1D4ED8', 2.2);
  y += 26;

  for (const slide of SLIDE_TRANSCRIPTIONS_FA) {
    // Keep slide header + title + key takeaway + opening lines together
    ensureSpace(250);

    // Slide metadata bar
    ctx.font = `700 16px ${FONT_FA}`;
    ctx.fillStyle = '#B45309';
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    const slideNumFa = toPersianDigits(String(slide.slideNumber).padStart(2, '0'));
    ctx.fillText(
      `اسلاید ${slideNumFa} از ۲۲  ·  ${slide.section}  ·  زمان تقریبی: ${slide.duration}`,
      RIGHT_X,
      y
    );
    y += 28;

    // Slide title
    writeRtlParagraph(slide.title, {
      size: 21,
      weight: 700,
      lineHeight: 33,
      color: '#1A1816',
    });
    y += 4;

    // Key takeaway
    writeRtlParagraph(`نکته کلیدی: ${slide.keyTakeaway}`, {
      size: 17,
      weight: 600,
      lineHeight: 28,
      color: '#1E3A8A',
    });

    // Optional live interaction cue
    if (slide.cue) {
      y += 4;
      writeRtlParagraph(`[${slide.cue}]`, {
        size: 15.5,
        weight: 500,
        lineHeight: 25,
        color: '#15803D',
      });
    }

    y += 6;
    // Full spoken transcript
    writeRtlParagraph(slide.transcript, {
      size: 18,
      weight: 400,
      lineHeight: 31,
      color: '#292524',
    });

    y += 14;
    drawRule(y, '#EAE7DF', 1.2);
    y += 24;
  }

  // Add running header & footer to every rendered page
  const totalPages = canvases.length;
  for (let i = 0; i < totalPages; i++) {
    const pCtx = canvases[i].getContext('2d');
    if (!pCtx) continue;

    pCtx.save();
    pCtx.direction = 'rtl';
    pCtx.textBaseline = 'top';
    pCtx.textAlign = 'right';
    pCtx.font = `500 14px ${FONT_FA}`;
    pCtx.fillStyle = '#78716C';
    pCtx.fillText(
      'جیانگ و کاتساماکاس (۲۰۱۰) — تأثیر فناوری کتاب الکترونیکی و عدم تقارن‌های بازار',
      RIGHT_X,
      46
    );

    // Subtle header rule
    pCtx.strokeStyle = '#EAE7DF';
    pCtx.lineWidth = 1;
    pCtx.beginPath();
    pCtx.moveTo(MARGIN_X, 78);
    pCtx.lineTo(RIGHT_X, 78);
    pCtx.stroke();

    // Footer rule & page counter
    pCtx.beginPath();
    pCtx.moveTo(MARGIN_X, H - 82);
    pCtx.lineTo(RIGHT_X, H - 82);
    pCtx.stroke();

    pCtx.textAlign = 'left';
    pCtx.fillText(
      `صفحه ${toPersianDigits(i + 1)} از ${toPersianDigits(totalPages)}`,
      MARGIN_X,
      H - 64
    );
    pCtx.restore();
  }

  // Convert canvases to JPEG bytes and assemble into PDF 1.4
  const jpegPages: JpegPageInput[] = canvases.map((c) => ({
    jpegBytes: dataUrlToUint8Array(c.toDataURL('image/jpeg', 0.92)),
    widthPx: W,
    heightPx: H,
  }));

  return assembleJpegPagesPdf(jpegPages);
}
