import { buildZipArchive, type ZipInputFile } from './zipBuilder';

import envExampleRaw from '../../.env.example?raw';
import gitignoreRaw from '../../.gitignore?raw';
import workflowRaw from '../../.github/workflows/deploy-pages.yml?raw';
import indexHtmlRaw from '../../index.html?raw';
import metadataRaw from '../../metadata.json?raw';
import pkgRaw from '../../package.json?raw';
import readmeRaw from '../../README.md?raw';
import tsconfigRaw from '../../tsconfig.json?raw';
import viteConfigRaw from '../../vite.config.ts?raw';

const ROOT = 'ebook-presentation';

const ROOT_FILES: Record<string, string> = {
  '.env.example': envExampleRaw,
  '.gitignore': gitignoreRaw,
  '.github/workflows/deploy-pages.yml': workflowRaw,
  'README.md': readmeRaw,
  'index.html': indexHtmlRaw,
  'metadata.json': metadataRaw,
  'package.json': pkgRaw,
  'tsconfig.json': tsconfigRaw,
  'vite.config.ts': viteConfigRaw,
};

const SRC_MODULES = import.meta.glob('/src/**/*.{ts,tsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export function collectProjectFiles(): ZipInputFile[] {
  const files: ZipInputFile[] = [];

  for (const [path, content] of Object.entries(ROOT_FILES)) {
    files.push({ path: `${ROOT}/${path}`, content });
  }

  for (const [modulePath, content] of Object.entries(SRC_MODULES)) {
    files.push({ path: `${ROOT}/${modulePath.replace(/^\/+/, '')}`, content });
  }

  return files;
}

export function downloadProjectZip(): void {
  const zipBytes = buildZipArchive(collectProjectFiles());
  const blob = new Blob([new Uint8Array(zipBytes)], { type: 'application/zip' });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${ROOT}-code.zip`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}
