import { createServer } from 'node:http';
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mapDir = path.join(projectDir, 'data', 'maps');
const port = Number(process.env.PORT ?? 3001);
const mapFiles = new Map();
const mapCache = new Map();
const availableFiles = new Set(await readdir(mapDir));
const fileToReading = {
  douri_kisai: 'dourikisai',
  ibn_dhakwan: 'ibndhakwan',
  ibn_jammaz: 'ibnjammaz',
  khalaf_hamzah: 'khalafhamzah',
};
const readingFiles = [
  'albazzi', 'aldoori', 'alsosi', 'douri_kisai', 'hafs', 'harith', 'hisham',
  'ibn_dhakwan', 'ibn_jammaz', 'idris', 'ishaq', 'khalaf_hamzah', 'khallad',
  'qaloon', 'qumbul', 'rawh', 'ruways', 'shouba', 'wardan', 'warsh',
];

for (const sourceFile of readingFiles) {
  for (const targetFile of readingFiles) {
    if (sourceFile === targetFile) continue;
    const filename = `${sourceFile}_${targetFile}_map.json`;
    if (!availableFiles.has(filename)) continue;
    const source = fileToReading[sourceFile] ?? sourceFile;
    const target = fileToReading[targetFile] ?? targetFile;
    mapFiles.set(`${source}-${target}`, filename);
  }
}

function loadMap(direction) {
  if (!mapCache.has(direction)) {
    const filename = mapFiles.get(direction);
    mapCache.set(direction, readFile(path.join(mapDir, filename), 'utf8').then((text) => JSON.parse(text)));
  }
  return mapCache.get(direction);
}

function sendJson(response, status, body) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'public, max-age=3600',
  });
  response.end(JSON.stringify(body));
}

const server = createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    response.end();
    return;
  }
  if (request.method !== 'GET') {
    sendJson(response, 405, { error: 'Method not allowed. Use GET.' });
    return;
  }

  const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
  const parts = url.pathname.split('/').filter(Boolean);
  if (url.pathname === '/' || url.pathname === '/api') {
    sendJson(response, 200, {
      name: 'Quran Ayah Map API',
      description: 'Resolve ayah numbers between riwayat for tafsir and other Quran apps.',
      directions: [...mapFiles.keys()].sort(),
      endpoints: [
        'GET /api/{direction}',
        'GET /api/{direction}/{surah}',
        'GET /api/{direction}/{surah}/{ayah}',
      ],
      example: '/api/warsh-hafs/30/1',
    });
    return;
  }

  const [, direction, surahParam, ayahParam, extra] = parts;
  if (parts[0] !== 'api' || !mapFiles.has(direction) || extra !== undefined) {
    sendJson(response, 404, { error: 'Route not found. See /api for available routes.' });
    return;
  }

  if (surahParam !== undefined && (!/^\d+$/.test(surahParam) || Number(surahParam) < 1 || Number(surahParam) > 114)) {
    sendJson(response, 400, { error: 'Surah must be an integer from 1 to 114.' });
    return;
  }
  if (ayahParam !== undefined && (!/^\d+$/.test(ayahParam) || Number(ayahParam) < 1)) {
    sendJson(response, 400, { error: 'Ayah must be a positive integer.' });
    return;
  }

  try {
    const map = await loadMap(direction);
    if (surahParam === undefined) {
      sendJson(response, 200, map);
      return;
    }

    const surah = map[surahParam];
    if (surah === undefined) {
      sendJson(response, 404, { error: 'Surah not found.' });
      return;
    }
    if (ayahParam === undefined) {
      sendJson(response, 200, { surah: Number(surahParam), direction, ayat: surah });
      return;
    }

    const relatedAyat = surah[ayahParam];
    if (relatedAyat === undefined) {
      sendJson(response, 404, { error: 'Ayah not found in this surah.' });
      return;
    }
    sendJson(response, 200, {
      surah: Number(surahParam),
      ayah: Number(ayahParam),
      direction,
      relatedAyat,
    });
  } catch (error) {
    console.error('Unable to read ayah map:', error);
    sendJson(response, 500, { error: 'Could not load the ayah mapping data.' });
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Quran ayah map API listening on port ${port}; directions: ${[...mapFiles.keys()].sort().join(', ')}`);
});
