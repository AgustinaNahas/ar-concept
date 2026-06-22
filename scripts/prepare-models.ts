import { mkdir, access, copyFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { products } from '../src/data/products.ts';
import { scaleGlbFile } from './scale-glb.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const modelsDir = path.resolve(__dirname, '../public/models');
const sourceDir = path.join(modelsDir, 'source');

function parseScale(scale: string): [number, number, number] {
  const parts = scale.split(/\s+/).map(Number);
  if (parts.length === 1) {
    return [parts[0], parts[0], parts[0]];
  }
  return [parts[0], parts[1], parts[2]];
}

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureSource(fileName: string): Promise<string> {
  const sourcePath = path.join(sourceDir, fileName);
  const modelPath = path.join(modelsDir, fileName);

  await mkdir(sourceDir, { recursive: true });

  if (!(await fileExists(sourcePath))) {
    if (await fileExists(modelPath)) {
      await copyFile(modelPath, sourcePath);
      console.log(`Respaldo: ${fileName} → source/`);
    } else {
      throw new Error(`No se encontró ${fileName} en public/models/`);
    }
  }

  return sourcePath;
}

function generateUsdz(glbName: string, usdzName: string): void {
  execSync(
    `docker run --rm -v "${modelsDir}:/usr/app" marlon360/usd-from-gltf:latest ${glbName} ${usdzName}`,
    { stdio: 'inherit' },
  );
}

async function main() {
  console.log('Preparando USDZ escalados para AR (Chrome iOS)…\n');

  for (const product of products) {
    const glbName = path.basename(product.modelSrc);
    const usdzName = path.basename(product.iosSrc);
    const scale = parseScale(product.scale);
    const isIdentity = scale[0] === 1 && scale[1] === 1 && scale[2] === 1;

    const sourcePath = await ensureSource(glbName);
    const tempGlbName = `_ar_${glbName}`;
    const tempGlbPath = path.join(modelsDir, tempGlbName);

    console.log(`${product.name}: scale ${product.scale}`);

    if (isIdentity) {
      generateUsdz(path.basename(sourcePath), usdzName);
    } else {
      scaleGlbFile(sourcePath, tempGlbPath, scale);
      generateUsdz(tempGlbName, usdzName);
      await unlink(tempGlbPath);
    }

    console.log(`  ✓ ${usdzName}\n`);
  }

  console.log('Listo. Recarga la página en el iPhone (forzar recarga si hace falta).');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
