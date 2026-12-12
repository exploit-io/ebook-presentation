import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SLIDE_TRANSCRIPTIONS,
  buildExecutiveSummaryMarkdown,
  buildTranscriptionText,
} from './presentationExports';
import {
  SLIDE_TRANSCRIPTIONS_FA,
  buildExecutiveSummaryMarkdownFa,
  buildTranscriptionTextFa,
} from './presentationExportsFa';
import { generatePresentationPdfBytes, sanitizeForPdf } from './pdfGenerator';
import { assembleJpegPagesPdf, toPersianDigits } from './persianPdfGenerator';

test('SLIDE_TRANSCRIPTIONS covers all 22 slides in sequential order', () => {
  assert.equal(SLIDE_TRANSCRIPTIONS.length, 22);
  SLIDE_TRANSCRIPTIONS.forEach((s, idx) => {
    assert.equal(s.slideNumber, idx + 1);
    assert.ok(s.transcript.length > 100, `Slide ${s.slideNumber} transcript should be substantive`);
    assert.ok(s.keyTakeaway.length > 20, `Slide ${s.slideNumber} keyTakeaway should be non-empty`);
  });
});

test('SLIDE_TRANSCRIPTIONS_FA covers all 22 slides in Persian in sequential order', () => {
  assert.equal(SLIDE_TRANSCRIPTIONS_FA.length, 22);
  SLIDE_TRANSCRIPTIONS_FA.forEach((s, idx) => {
    assert.equal(s.slideNumber, idx + 1);
    assert.ok(s.transcript.length > 120, `Persian slide ${s.slideNumber} transcript should be substantive`);
    assert.ok(/[\u0600-\u06FF]/.test(s.title), `Persian slide ${s.slideNumber} title must contain Persian script`);
    assert.ok(/[\u0600-\u06FF]/.test(s.transcript), `Persian slide ${s.slideNumber} transcript must contain Persian script`);
  });
});

test('executive summary and full transcription include core findings and Table 2 values (EN & FA)', () => {
  const summary = buildExecutiveSummaryMarkdown();
  assert.ok(summary.includes('Proposition 1'));
  assert.ok(summary.includes('Proposition 2'));
  assert.ok(summary.includes('Proposition 3'));
  assert.ok(summary.includes('0.414'));
  assert.ok(summary.includes('TR_IE > TR_BE > TR_AE'));
  assert.ok(summary.includes('18.559'));

  const transcript = buildTranscriptionText();
  assert.ok(transcript.includes('SLIDE 01 / 22'));
  assert.ok(transcript.includes('SLIDE 22 / 22'));
  assert.ok(transcript.includes('Jiang and Katsamakas'));

  const summaryFa = buildExecutiveSummaryMarkdownFa();
  assert.ok(summaryFa.includes('قضیه ۱'));
  assert.ok(summaryFa.includes('قضیه ۲'));
  assert.ok(summaryFa.includes('قضیه ۳'));
  assert.ok(summaryFa.includes('0.414'));
  assert.ok(summaryFa.includes('TR_IE > TR_BE > TR_AE'));
  assert.ok(summaryFa.includes('$18.559'));

  const transcriptFa = buildTranscriptionTextFa();
  assert.ok(transcriptFa.includes('اسلاید 01 از 22'));
  assert.ok(transcriptFa.includes('اسلاید 22 از 22'));
  assert.ok(transcriptFa.includes('جیانگ'));
});

test('sanitizeForPdf maps math and typographic Unicode characters cleanly to ASCII', () => {
  assert.equal(sanitizeForPdf('ρ = 0.2 · V ≤ t_e1 → Π_A'), 'rho = 0.2 | V <= t_e1 -> Pi_A');
  assert.equal(toPersianDigits('2010 / 22'), '۲۰۱۰ / ۲۲');
});

function assertValidPdfStructure(bytes: Uint8Array, minEntries: number) {
  const text = new TextDecoder('latin1').decode(bytes);

  assert.ok(text.startsWith('%PDF-1.4\n'), 'Must start with %PDF-1.4 header');
  assert.ok(text.trimEnd().endsWith('%%EOF'), 'Must end with %%EOF marker');

  const startXrefMatch = text.match(/startxref\n(\d+)\n%%EOF/);
  assert.ok(startXrefMatch, 'Must include startxref pointer');
  const xrefPos = Number(startXrefMatch[1]);
  assert.equal(text.slice(xrefPos, xrefPos + 4), 'xref', 'startxref must point exactly to xref');

  const xrefLines = text.slice(xrefPos).split('\n');
  const countMatch = xrefLines[1].match(/^0 (\d+)$/);
  assert.ok(countMatch, 'xref header must specify object count');
  const totalEntries = Number(countMatch[1]);
  assert.ok(totalEntries >= minEntries, `Expected >= ${minEntries} objects, got ${totalEntries}`);

  for (let objNum = 1; objNum < totalEntries; objNum++) {
    const entry = xrefLines[2 + objNum];
    const m = entry.match(/^(\d{10}) 00000 n $/);
    assert.ok(m, `Invalid xref entry for obj ${objNum}: ${entry}`);
    const offset = Number(m[1]);
    const slice = text.slice(offset, offset + 12);
    assert.ok(
      slice.startsWith(`${objNum} 0 obj`),
      `Object ${objNum} offset ${offset} pointed to "${slice}" instead of "${objNum} 0 obj"`
    );
  }
}

test('generatePresentationPdfBytes emits a structurally valid multi-page PDF 1.4 with exact xref byte offsets', () => {
  const bytes = generatePresentationPdfBytes();
  assertValidPdfStructure(bytes, 15);
});

test('assembleJpegPagesPdf emits a structurally valid multi-page PDF 1.4 with /DCTDecode XObjects and exact xref offsets', () => {
  const dummyJpegA = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0xff, 0xd9]);
  const dummyJpegB = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x01, 0x02, 0xff, 0xd9]);
  const bytes = assembleJpegPagesPdf([
    { jpegBytes: dummyJpegA, widthPx: 1224, heightPx: 1584 },
    { jpegBytes: dummyJpegB, widthPx: 1224, heightPx: 1584 },
  ]);
  assertValidPdfStructure(bytes, 9);
  const text = new TextDecoder('latin1').decode(bytes);
  assert.ok(text.includes('/Filter /DCTDecode'), 'Must embed JPEG streams with /DCTDecode filter');
  assert.ok(text.includes('/Count 2'), 'Must declare 2 pages');
});

