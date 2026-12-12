import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

export interface WarGovRecord {
  id: string;
  name: string;
  category: string;
  description: string;
  date?: string | number;
  coordinates?: [number, number];
  source?: string;
  images?: string[];
  type?: string;
}

// In-memory dataset cache
let recordsMap: Map<string, WarGovRecord> | null = null;

function loadAllRecords(): Map<string, WarGovRecord> {
  if (recordsMap) return recordsMap;

  const map = new Map<string, WarGovRecord>();
  const datasetFiles = [
    'warGovData.json',
    'warGovData-2.json',
    'warGovData-3.json',
    'warGovData-4.json',
    'warGovData-5.json',
    'warGovData-6.json',
    'warGovData-7.json',
    'warGovData-8.json',
    'warGovData-9.json'
  ];

  for (const filename of datasetFiles) {
    const fullPath = path.resolve(process.cwd(), 'src', filename);
    if (fs.existsSync(fullPath)) {
      try {
        const raw = fs.readFileSync(fullPath, 'utf-8');
        const items: WarGovRecord[] = JSON.parse(raw);
        for (const item of items) {
          if (item.id) map.set(item.id.toLowerCase(), item);
          if (item.name) map.set(item.name.toLowerCase(), item);
          if (Array.isArray(item.images)) {
            for (const img of item.images) {
              const basename = path.basename(img).toLowerCase();
              map.set(basename, item);
              const noExt = basename.replace(/\.[a-z0-9]+$/i, '');
              map.set(noExt, item);
              map.set(img.toLowerCase(), item);
            }
          }
        }
      } catch (err) {
        console.error(`[PDF Gen] Error reading ${filename}:`, err);
      }
    }
  }

  recordsMap = map;
  return map;
}

export function findRecordForUrl(urlOrId: string): WarGovRecord | null {
  const map = loadAllRecords();
  const rawKey = urlOrId.toLowerCase().trim();
  if (map.has(rawKey)) return map.get(rawKey)!;

  // Try extracting filename
  try {
    const parsed = new URL(urlOrId.startsWith('http') ? urlOrId : `http://dummy.com/${urlOrId}`);
    const pathname = parsed.pathname;
    const basename = path.basename(pathname).toLowerCase();
    if (map.has(basename)) return map.get(basename)!;
    const noExt = basename.replace(/\.[a-z0-9]+$/i, '');
    if (map.has(noExt)) return map.get(noExt)!;
  } catch {
    const basename = path.basename(rawKey);
    if (map.has(basename)) return map.get(basename)!;
    const noExt = basename.replace(/\.[a-z0-9]+$/i, '');
    if (map.has(noExt)) return map.get(noExt)!;
  }

  // Substring fuzzy match
  for (const [key, rec] of map.entries()) {
    if (key.length > 5 && rawKey.includes(key)) {
      return rec;
    }
  }

  return null;
}

function sanitizePdfText(str: string): string {
  if (!str) return '';
  return str
    .replace(/[\u2018\u2019]/g, "'") // smart single quotes
    .replace(/[\u201C\u201D]/g, '"') // smart double quotes
    .replace(/[\u2013\u2014]/g, '-') // en-dash, em-dash
    .replace(/[\u2022\u00B7]/g, '*') // bullet, middle dot
    .replace(/[\u2713\u2714]/g, '[X]') // check marks
    .replace(/[\u00B0]/g, ' deg') // degree symbol
    .replace(/[^\x20-\x7E\n]/g, ' '); // remove any other non-ASCII printable chars
}

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const sanitized = sanitizePdfText(text);
  const lines: string[] = [];
  const paragraphs = sanitized.split(/\n+/);

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) continue;
    const words = paragraph.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      if ((currentLine + (currentLine ? ' ' : '') + word).length <= maxCharsPerLine) {
        currentLine += (currentLine ? ' ' : '') + word;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) lines.push(currentLine);
    lines.push(''); // Paragraph spacing
  }

  if (lines.length > 0 && lines[lines.length - 1] === '') {
    lines.pop();
  }

  return lines;
}

function formatCoordinates(coords?: [number, number]): string {
  if (!coords || coords.length < 2 || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) {
    return 'Not mapped';
  }
  const [lng, lat] = coords;
  return `${Math.abs(lat).toFixed(4)} ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lng).toFixed(4)} ${lng >= 0 ? 'E' : 'W'}`;
}

// The original-document URL behind a Wayback Machine link, or the link itself.
function originalDocumentUrl(url: string): string {
  const m = url.match(/^https?:\/\/web\.archive\.org\/web\/[^/]+\/(https?:\/\/.+)$/i);
  return m ? m[1] : url;
}

/**
 * Fallback served by /api/proxy-resource when the real PDF cannot be fetched.
 * It is a plainly labelled summary of OUR map entry for the file, not a copy or
 * imitation of the government document, and it points readers to the original.
 */
export async function generateRecordSummaryPdf(targetUrlOrId: string): Promise<Uint8Array> {
  const record = findRecordForUrl(targetUrlOrId);
  const originalUrl = originalDocumentUrl(targetUrlOrId);

  const fileId = sanitizePdfText(record?.id || path.basename(originalUrl).replace(/\.[a-z0-9]+$/i, '') || 'Unknown file');
  const title = sanitizePdfText(record?.name || fileId.replace(/[-_]/g, ' '));
  const source = sanitizePdfText(record?.source || 'Unknown');
  const year = sanitizePdfText(record?.date ? String(record.date) : 'Not recorded');
  const location = formatCoordinates(record?.coordinates);
  const summary = record?.description || 'This site has no map entry for this file, so no summary is available. Use the original link above to view the document.';

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`Record summary: ${title}`);
  pdfDoc.setProducer('MTRH Interactive Map');
  pdfDoc.setCreator('MTRH Interactive Map');

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdfDoc.embedFont(StandardFonts.Courier);

  const pageWidth = 612; // US Letter
  const pageHeight = 792;
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  const ink = rgb(0.12, 0.12, 0.12);
  const muted = rgb(0.4, 0.4, 0.4);

  const noticeLines = wrapText(
    'This is NOT the original document. The original file could not be loaded right now, so this page shows the summary from the Mapping the Rabbit Hole map entry for it. It was generated by this website and is not a government record. To read the real document, open the original link below.',
    92
  );
  const cleanUrl = sanitizePdfText(originalUrl);
  const urlLines: string[] = [];
  for (let i = 0; i < cleanUrl.length && urlLines.length < 4; i += 84) urlLines.push(cleanUrl.slice(i, i + 84));
  const titleLines = wrapText(title, 70);
  const summaryLines = wrapText(summary, 92);

  const linesFirstPage = 22;
  const linesOtherPages = 50;
  const totalPages = summaryLines.length <= linesFirstPage
    ? 1
    : 1 + Math.ceil((summaryLines.length - linesFirstPage) / linesOtherPages);

  let lineOffset = 0;
  for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
    const page = pdfDoc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin;

    // Header
    page.drawText('MTRH INTERACTIVE MAP  |  RECORD SUMMARY', { x: margin, y: y - 10, size: 10, font: fontBold, color: muted });
    y -= 20;
    page.drawLine({ start: { x: margin, y }, end: { x: pageWidth - margin, y }, thickness: 0.8, color: rgb(0.75, 0.75, 0.75) });
    y -= 22;

    if (pageIdx === 0) {
      // Notice box
      const boxHeight = 22 + noticeLines.length * 12 + 14 + urlLines.length * 11;
      page.drawRectangle({
        x: margin, y: y - boxHeight, width: contentWidth, height: boxHeight,
        color: rgb(1, 0.97, 0.88), borderColor: rgb(0.85, 0.65, 0.2), borderWidth: 1,
      });
      let by = y - 16;
      for (const line of noticeLines) {
        if (line) page.drawText(line, { x: margin + 12, y: by, size: 9.5, font: fontBold, color: ink });
        by -= 12;
      }
      by -= 4;
      page.drawText('Original:', { x: margin + 12, y: by, size: 8.5, font: fontBold, color: ink });
      by -= 11;
      for (const line of urlLines) {
        if (line) page.drawText(line, { x: margin + 12, y: by, size: 8, font: fontMono, color: rgb(0.1, 0.25, 0.6) });
        by -= 11;
      }
      y -= boxHeight + 24;

      // Title
      for (const line of titleLines) {
        if (line) page.drawText(line, { x: margin, y, size: 15, font: fontBold, color: ink });
        y -= 19;
      }
      y -= 6;

      // Facts
      const facts: [string, string][] = [
        ['File ID', fileId],
        ['Source', source],
        ['Year', year],
        ['Map location', location],
      ];
      for (const [label, value] of facts) {
        page.drawText(label, { x: margin, y, size: 9, font: fontBold, color: muted });
        page.drawText(value.length > 80 ? value.slice(0, 77) + '...' : value, { x: margin + 90, y, size: 9.5, font, color: ink });
        y -= 15;
      }
      y -= 10;
      page.drawText('Summary (from this site\'s map entry)', { x: margin, y, size: 10, font: fontBold, color: ink });
      y -= 18;
    }

    const capacity = pageIdx === 0 ? linesFirstPage : linesOtherPages;
    const pageLines = summaryLines.slice(lineOffset, lineOffset + capacity);
    lineOffset += pageLines.length;
    for (const line of pageLines) {
      if (line === '') { y -= 6; continue; }
      page.drawText(line, { x: margin, y, size: 10, font, color: ink });
      y -= 13.5;
    }

    // Footer
    page.drawLine({ start: { x: margin, y: margin + 14 }, end: { x: pageWidth - margin, y: margin + 14 }, thickness: 0.5, color: rgb(0.8, 0.8, 0.8) });
    page.drawText('Generated by MTRH Interactive Map from its own map data. Not a government document.', { x: margin, y: margin, size: 7.5, font, color: muted });
    page.drawText(`Page ${pageIdx + 1} of ${totalPages}`, { x: pageWidth - margin - 60, y: margin, size: 7.5, font, color: muted });
  }

  return await pdfDoc.save();
}
