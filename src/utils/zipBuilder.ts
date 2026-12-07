export interface ZipInputFile {
  /** POSIX path inside the archive, e.g. "ebook-presentation/src/App.tsx" */
  path: string;
  /** UTF-8 file contents */
  content: string;
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

export function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc = CRC32_TABLE[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function encodeDosDateTime(date: Date): { dosTime: number; dosDate: number } {
  const year = Math.max(1980, Math.min(2107, date.getUTCFullYear()));
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const seconds = Math.floor(date.getUTCSeconds() / 2);

  const dosTime = ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f);
  const dosDate = (((year - 1980) & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f);
  return { dosTime, dosDate };
}

interface ArchiveEntry {
  nameBytes: Uint8Array;
  dataBytes: Uint8Array;
  crc: number;
  isDir: boolean;
  localHeaderOffset: number;
}

/**
 * Builds a macOS Archive Utility / Windows Explorer / Linux unzip compliant
 * uncompressed (STORE, method 0) ZIP archive with explicit directory entries,
 * proper POSIX permissions (0755 dirs, 0644 files), DOS directory flags, and UTF-8 flags.
 */
export function buildZipArchive(
  files: ZipInputFile[],
  timestamp: Date = new Date(Date.UTC(2026, 11, 7, 12, 0, 0))
): Uint8Array {
  const encoder = new TextEncoder();
  const { dosTime, dosDate } = encodeDosDateTime(timestamp);

  // Collect all unique parent directories in sorted order so macOS Archive Utility
  // always sees explicit directory records with 0755 permissions before files.
  const dirSet = new Set<string>();
  const normalizedFiles = files
    .map((f) => ({
      path: f.path.replace(/^\/+/, '').replace(/\\/g, '/'),
      content: f.content,
    }))
    .sort((a, b) => a.path.localeCompare(b.path));

  for (const f of normalizedFiles) {
    const parts = f.path.split('/');
    let prefix = '';
    for (let i = 0; i < parts.length - 1; i++) {
      prefix += `${parts[i]}/`;
      dirSet.add(prefix);
    }
  }

  const entries: ArchiveEntry[] = [];

  for (const dir of Array.from(dirSet).sort()) {
    entries.push({
      nameBytes: encoder.encode(dir),
      dataBytes: new Uint8Array(0),
      crc: 0,
      isDir: true,
      localHeaderOffset: 0,
    });
  }

  for (const f of normalizedFiles) {
    const dataBytes = encoder.encode(f.content);
    entries.push({
      nameBytes: encoder.encode(f.path),
      dataBytes,
      crc: crc32(dataBytes),
      isDir: false,
      localHeaderOffset: 0,
    });
  }

  // Compute exact total buffer size
  let localSectionSize = 0;
  let centralSectionSize = 0;
  for (const entry of entries) {
    entry.localHeaderOffset = localSectionSize;
    localSectionSize += 30 + entry.nameBytes.length + entry.dataBytes.length;
    centralSectionSize += 46 + entry.nameBytes.length;
  }

  const eocdSize = 22;
  const totalSize = localSectionSize + centralSectionSize + eocdSize;
  const out = new Uint8Array(totalSize);
  const view = new DataView(out.buffer);

  // General purpose bit flag: bit 11 (0x0800) = UTF-8 filename encoding
  const gpFlag = 0x0800;
  // Version made by: Unix (3) + ZIP 2.0 (20)
  const versionMadeBy = (3 << 8) | 20;
  // Version needed to extract: 2.0 (20)
  const versionNeeded = 20;

  // 1. Write Local File Headers + File Data
  let offset = 0;
  for (const entry of entries) {
    view.setUint32(offset, 0x04034b50, true); // Local file header signature
    view.setUint16(offset + 4, versionNeeded, true);
    view.setUint16(offset + 6, gpFlag, true);
    view.setUint16(offset + 8, 0, true); // Compression method 0 = STORE
    view.setUint16(offset + 10, dosTime, true);
    view.setUint16(offset + 12, dosDate, true);
    view.setUint32(offset + 14, entry.crc, true);
    view.setUint32(offset + 18, entry.dataBytes.length, true); // Compressed size
    view.setUint32(offset + 22, entry.dataBytes.length, true); // Uncompressed size
    view.setUint16(offset + 26, entry.nameBytes.length, true);
    view.setUint16(offset + 28, 0, true); // Extra field length
    out.set(entry.nameBytes, offset + 30);
    offset += 30 + entry.nameBytes.length;
    if (entry.dataBytes.length > 0) {
      out.set(entry.dataBytes, offset);
      offset += entry.dataBytes.length;
    }
  }

  // 2. Write Central Directory Headers
  const centralDirOffset = offset;
  for (const entry of entries) {
    // External file attributes: high 16 bits = POSIX mode, low 16 bits = MS-DOS attributes
    const externalAttr = entry.isDir
      ? ((0o040755 << 16) | 0x10) >>> 0
      : ((0o100644 << 16) | 0x20) >>> 0;

    view.setUint32(offset, 0x02014b50, true); // Central directory header signature
    view.setUint16(offset + 4, versionMadeBy, true);
    view.setUint16(offset + 6, versionNeeded, true);
    view.setUint16(offset + 8, gpFlag, true);
    view.setUint16(offset + 10, 0, true); // Compression method 0 = STORE
    view.setUint16(offset + 12, dosTime, true);
    view.setUint16(offset + 14, dosDate, true);
    view.setUint32(offset + 16, entry.crc, true);
    view.setUint32(offset + 20, entry.dataBytes.length, true);
    view.setUint32(offset + 24, entry.dataBytes.length, true);
    view.setUint16(offset + 28, entry.nameBytes.length, true);
    view.setUint16(offset + 30, 0, true); // Extra field length
    view.setUint16(offset + 32, 0, true); // Comment length
    view.setUint16(offset + 34, 0, true); // Disk number start
    view.setUint16(offset + 36, 0, true); // Internal file attributes
    view.setUint32(offset + 38, externalAttr, true);
    view.setUint32(offset + 42, entry.localHeaderOffset, true);
    out.set(entry.nameBytes, offset + 46);
    offset += 46 + entry.nameBytes.length;
  }

  // 3. Write End of Central Directory Record (EOCD)
  view.setUint32(offset, 0x06054b50, true); // EOCD signature
  view.setUint16(offset + 4, 0, true); // Disk number
  view.setUint16(offset + 6, 0, true); // Disk with central dir
  view.setUint16(offset + 8, entries.length, true); // Entries on this disk
  view.setUint16(offset + 10, entries.length, true); // Total entries
  view.setUint32(offset + 12, centralSectionSize, true);
  view.setUint32(offset + 16, centralDirOffset, true);
  view.setUint16(offset + 20, 0, true); // Comment length

  return out;
}
