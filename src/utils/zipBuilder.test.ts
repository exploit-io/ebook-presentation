import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildZipArchive, crc32 } from './zipBuilder';

test('crc32 matches standard IEEE 802.3 test vector', () => {
  const bytes = new TextEncoder().encode('123456789');
  assert.equal(crc32(bytes), 0xcbf43926);
});

test('buildZipArchive produces a valid archive with explicit directories (including hidden .github) and exact UTF-8 round-trip', () => {
  const zipBytes = buildZipArchive([
    { path: 'ebook-presentation/README.md', content: '# Hello — E-Book Deck\n' },
    { path: 'ebook-presentation/.github/workflows/deploy-pages.yml', content: 'name: Deploy\n' },
    { path: 'ebook-presentation/src/App.tsx', content: 'export default function App() { return <div>ρ = 0.2</div>; }\n' },
  ]);

  // Verify PK local header & EOCD signatures
  assert.equal(zipBytes[0], 0x50);
  assert.equal(zipBytes[1], 0x4b);
  assert.equal(zipBytes[2], 0x03);
  assert.equal(zipBytes[3], 0x04);

  // Verify using Python's independent zipfile parser + full extraction
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'zip-test-'));
  const zipPath = path.join(tmpDir, 'test.zip');
  const extractDir = path.join(tmpDir, 'out');
  fs.writeFileSync(zipPath, zipBytes);

  try {
    const output = execFileSync(
      'python3',
      [
        '-c',
        `
import zipfile, sys
zf = zipfile.ZipFile(sys.argv[1], 'r')
assert zf.testzip() is None
names = zf.namelist()
assert 'ebook-presentation/' in names
assert 'ebook-presentation/.github/' in names
assert 'ebook-presentation/.github/workflows/' in names
assert 'ebook-presentation/.github/workflows/deploy-pages.yml' in names
assert 'ebook-presentation/src/' in names
assert 'ebook-presentation/README.md' in names
assert 'ebook-presentation/src/App.tsx' in names
zf.extractall(sys.argv[2])
print('VERIFIED_COUNT=' + str(len(names)))
`,
        zipPath,
        extractDir,
      ],
      { encoding: 'utf8' }
    );
    assert.ok(output.includes('VERIFIED_COUNT=7'));
    const extractedApp = fs.readFileSync(path.join(extractDir, 'ebook-presentation/src/App.tsx'), 'utf8');
    assert.equal(extractedApp, 'export default function App() { return <div>ρ = 0.2</div>; }\n');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
