import { readFileSync, writeFileSync } from 'node:fs';

/**
 * Escala un GLB multiplicando el atributo `scale` de cada nodo.
 * Suficiente para generar USDZ con tamaño correcto en AR.
 */
export function scaleGlbFile(
  inputPath: string,
  outputPath: string,
  [sx, sy, sz]: [number, number, number],
): void {
  const buffer = readFileSync(inputPath);
  const jsonChunkLength = buffer.readUInt32LE(12);
  const jsonStart = 20;
  const jsonText = buffer
    .slice(jsonStart, jsonStart + jsonChunkLength)
    .toString('utf8');
  const gltf = JSON.parse(jsonText) as {
    nodes?: Array<{ scale?: [number, number, number] }>;
  };

  for (const node of gltf.nodes ?? []) {
    const current = node.scale ?? [1, 1, 1];
    node.scale = [
      current[0] * sx,
      current[1] * sy,
      current[2] * sz,
    ];
  }

  const newJson = Buffer.from(JSON.stringify(gltf));
  const jsonPadding = (4 - (newJson.length % 4)) % 4;
  const paddedJson = Buffer.concat([
    newJson,
    Buffer.alloc(jsonPadding, 0x20),
  ]);

  const binChunkStart = jsonStart + jsonChunkLength;
  const binChunkLength = buffer.readUInt32LE(binChunkStart);
  const binData = buffer.slice(binChunkStart + 8, binChunkStart + 8 + binChunkLength);

  const totalLength = 12 + 8 + paddedJson.length + 8 + binData.length;
  const out = Buffer.alloc(totalLength);
  let offset = 0;

  out.writeUInt32LE(0x46546c67, offset);
  offset += 4;
  out.writeUInt32LE(2, offset);
  offset += 4;
  out.writeUInt32LE(totalLength, offset);
  offset += 4;

  out.writeUInt32LE(paddedJson.length, offset);
  offset += 4;
  out.write('JSON', offset);
  offset += 4;
  paddedJson.copy(out, offset);
  offset += paddedJson.length;

  out.writeUInt32LE(binData.length, offset);
  offset += 4;
  out.write('BIN\0', offset);
  offset += 4;
  binData.copy(out, offset);

  writeFileSync(outputPath, out);
}
