// MAP_LOADERS_START
const mapLoaders = {
  'albazzi-aldoori': () => import('./albazzi_aldoori_map.json', { with: { type: 'json' } }),
  'albazzi-alsosi': () => import('./albazzi_alsosi_map.json', { with: { type: 'json' } }),
  'albazzi-hafs': () => import('./albazzi_hafs_map.json', { with: { type: 'json' } }),
  'albazzi-qaloon': () => import('./albazzi_qaloon_map.json', { with: { type: 'json' } }),
  'albazzi-qumbul': () => import('./albazzi_qumbul_map.json', { with: { type: 'json' } }),
  'albazzi-shouba': () => import('./albazzi_shouba_map.json', { with: { type: 'json' } }),
  'albazzi-warsh': () => import('./albazzi_warsh_map.json', { with: { type: 'json' } }),
  'aldoori-albazzi': () => import('./aldoori_albazzi_map.json', { with: { type: 'json' } }),
  'aldoori-alsosi': () => import('./aldoori_alsosi_map.json', { with: { type: 'json' } }),
  'aldoori-hafs': () => import('./aldoori_hafs_map.json', { with: { type: 'json' } }),
  'aldoori-qaloon': () => import('./aldoori_qaloon_map.json', { with: { type: 'json' } }),
  'aldoori-qumbul': () => import('./aldoori_qumbul_map.json', { with: { type: 'json' } }),
  'aldoori-shouba': () => import('./aldoori_shouba_map.json', { with: { type: 'json' } }),
  'aldoori-warsh': () => import('./aldoori_warsh_map.json', { with: { type: 'json' } }),
  'alsosi-albazzi': () => import('./alsosi_albazzi_map.json', { with: { type: 'json' } }),
  'alsosi-aldoori': () => import('./alsosi_aldoori_map.json', { with: { type: 'json' } }),
  'alsosi-hafs': () => import('./alsosi_hafs_map.json', { with: { type: 'json' } }),
  'alsosi-qaloon': () => import('./alsosi_qaloon_map.json', { with: { type: 'json' } }),
  'alsosi-qumbul': () => import('./alsosi_qumbul_map.json', { with: { type: 'json' } }),
  'alsosi-shouba': () => import('./alsosi_shouba_map.json', { with: { type: 'json' } }),
  'alsosi-warsh': () => import('./alsosi_warsh_map.json', { with: { type: 'json' } }),
  'hafs-albazzi': () => import('./hafs_albazzi_map.json', { with: { type: 'json' } }),
  'hafs-aldoori': () => import('./hafs_aldoori_map.json', { with: { type: 'json' } }),
  'hafs-alsosi': () => import('./hafs_alsosi_map.json', { with: { type: 'json' } }),
  'hafs-qaloon': () => import('./hafs_qaloon_map.json', { with: { type: 'json' } }),
  'hafs-qumbul': () => import('./hafs_qumbul_map.json', { with: { type: 'json' } }),
  'hafs-shouba': () => import('./hafs_shouba_map.json', { with: { type: 'json' } }),
  'hafs-warsh': () => import('./hafs_warsh_map.json', { with: { type: 'json' } }),
  'qaloon-albazzi': () => import('./qaloon_albazzi_map.json', { with: { type: 'json' } }),
  'qaloon-aldoori': () => import('./qaloon_aldoori_map.json', { with: { type: 'json' } }),
  'qaloon-alsosi': () => import('./qaloon_alsosi_map.json', { with: { type: 'json' } }),
  'qaloon-hafs': () => import('./qaloon_hafs_map.json', { with: { type: 'json' } }),
  'qaloon-qumbul': () => import('./qaloon_qumbul_map.json', { with: { type: 'json' } }),
  'qaloon-shouba': () => import('./qaloon_shouba_map.json', { with: { type: 'json' } }),
  'qaloon-warsh': () => import('./qaloon_warsh_map.json', { with: { type: 'json' } }),
  'qumbul-albazzi': () => import('./qumbul_albazzi_map.json', { with: { type: 'json' } }),
  'qumbul-aldoori': () => import('./qumbul_aldoori_map.json', { with: { type: 'json' } }),
  'qumbul-alsosi': () => import('./qumbul_alsosi_map.json', { with: { type: 'json' } }),
  'qumbul-hafs': () => import('./qumbul_hafs_map.json', { with: { type: 'json' } }),
  'qumbul-qaloon': () => import('./qumbul_qaloon_map.json', { with: { type: 'json' } }),
  'qumbul-shouba': () => import('./qumbul_shouba_map.json', { with: { type: 'json' } }),
  'qumbul-warsh': () => import('./qumbul_warsh_map.json', { with: { type: 'json' } }),
  'shouba-albazzi': () => import('./shouba_albazzi_map.json', { with: { type: 'json' } }),
  'shouba-aldoori': () => import('./shouba_aldoori_map.json', { with: { type: 'json' } }),
  'shouba-alsosi': () => import('./shouba_alsosi_map.json', { with: { type: 'json' } }),
  'shouba-hafs': () => import('./shouba_hafs_map.json', { with: { type: 'json' } }),
  'shouba-qaloon': () => import('./shouba_qaloon_map.json', { with: { type: 'json' } }),
  'shouba-qumbul': () => import('./shouba_qumbul_map.json', { with: { type: 'json' } }),
  'shouba-warsh': () => import('./shouba_warsh_map.json', { with: { type: 'json' } }),
  'warsh-albazzi': () => import('./warsh_albazzi_map.json', { with: { type: 'json' } }),
  'warsh-aldoori': () => import('./warsh_aldoori_map.json', { with: { type: 'json' } }),
  'warsh-alsosi': () => import('./warsh_alsosi_map.json', { with: { type: 'json' } }),
  'warsh-hafs': () => import('./warsh_hafs_map.json', { with: { type: 'json' } }),
  'warsh-qaloon': () => import('./warsh_qaloon_map.json', { with: { type: 'json' } }),
  'warsh-qumbul': () => import('./warsh_qumbul_map.json', { with: { type: 'json' } }),
  'warsh-shouba': () => import('./warsh_shouba_map.json', { with: { type: 'json' } }),
};// MAP_LOADERS_END

const mapCache = new Map();
const readings = Object.freeze([...new Set(Object.keys(mapLoaders).flatMap((key) => key.split('-')))].sort());
const directions = Object.freeze(Object.keys(mapLoaders).sort());

function readingName(value) {
  if (typeof value !== 'string' || !readings.includes(value.toLowerCase())) {
    throw new RangeError(`Unknown reading: ${String(value)}. Available readings: ${readings.join(', ')}`);
  }
  return value.toLowerCase();
}

function positiveInteger(value, label) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1) {
    throw new TypeError(`${label} must be a positive integer.`);
  }
  return number;
}

function directionName(from, to) {
  const source = readingName(from);
  const target = readingName(to);
  if (source === target) throw new RangeError('Source and target readings must be different.');
  const direction = `${source}-${target}`;
  if (!mapLoaders[direction]) throw new RangeError(`No map is available for ${direction}.`);
  return direction;
}

/** Return all readings included in this package. */
export function getAvailableReadings() {
  return [...readings];
}

/** Return every available conversion direction, such as "warsh-hafs". */
export function getAvailableDirections() {
  return [...directions];
}

/** Load one packaged map. JSON is lazy-loaded so unused maps are not bundled upfront. */
export async function getAyahMap(from, to) {
  const direction = directionName(from, to);
  if (!mapCache.has(direction)) {
    mapCache.set(direction, mapLoaders[direction]().then((module) => module.default));
  }
  return mapCache.get(direction);
}

/** Get the ayat in the target reading corresponding to an ayah map entry. */
export function getRelatedAyat(ayahMap, surah, ayah) {
  if (!ayahMap || typeof ayahMap !== 'object') throw new TypeError('ayahMap must be a loaded ayah map object.');
  const surahNumber = positiveInteger(surah, 'surah');
  const ayahNumber = positiveInteger(ayah, 'ayah');
  if (surahNumber > 114) throw new RangeError('surah must be between 1 and 114.');
  const related = ayahMap[String(surahNumber)]?.[String(ayahNumber)];
  if (related === undefined) throw new RangeError(`Ayah ${surahNumber}:${ayahNumber} is not present in this map.`);
  return [...related];
}

/** Get all ayah correspondences for one surah. */
export function getSurahMap(ayahMap, surah) {
  if (!ayahMap || typeof ayahMap !== 'object') throw new TypeError('ayahMap must be a loaded ayah map object.');
  const surahNumber = positiveInteger(surah, 'surah');
  if (surahNumber > 114) throw new RangeError('surah must be between 1 and 114.');
  const result = ayahMap[String(surahNumber)];
  if (result === undefined) throw new RangeError(`Surah ${surahNumber} is not present in this map.`);
  return Object.fromEntries(Object.entries(result).map(([ayah, related]) => [ayah, [...related]]));
}

/** Convert one ayah using the map data bundled with this package. */
export async function mapAyah(from, to, surah, ayah) {
  const map = await getAyahMap(from, to);
  const relatedAyat = getRelatedAyat(map, surah, ayah);
  return {
    surah: positiveInteger(surah, 'surah'),
    ayah: positiveInteger(ayah, 'ayah'),
    from: readingName(from),
    to: readingName(to),
    relatedAyat,
  };
}

/** Convert multiple ayat in one surah using the bundled map data. */
export async function mapAyat(from, to, surah, ayatNumbers) {
  if (!Array.isArray(ayatNumbers)) throw new TypeError('ayatNumbers must be an array of positive integers.');
  const map = await getAyahMap(from, to);
  const surahNumber = positiveInteger(surah, 'surah');
  return ayatNumbers.map((ayah) => ({
    ayah: positiveInteger(ayah, 'ayah'),
    relatedAyat: getRelatedAyat(map, surahNumber, ayah),
  }));
}

/** Load a map from a hosted API or static JSON URL, without bundling the maps. */
export async function fetchAyahMap(url, options = {}) {
  if (typeof fetch !== 'function') throw new Error('fetch is not available in this runtime.');
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`Unable to fetch ayah map (${response.status} ${response.statusText}).`);
  const data = await response.json();
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new TypeError('The URL did not return an ayah map object.');
  return data;
}

/** Create simple mapping functions around a map already loaded by the app. */
export function createAyahMapper(ayahMap) {
  if (!ayahMap || typeof ayahMap !== 'object') throw new TypeError('ayahMap must be a loaded ayah map object.');
  return Object.freeze({
    mapAyah: (surah, ayah) => getRelatedAyat(ayahMap, surah, ayah),
    getSurahMap: (surah) => getSurahMap(ayahMap, surah),
  });
}

/** Load a bundled map once and return ready-to-use synchronous functions. */
export async function createMapper(from, to) {
  const ayahMap = await getAyahMap(from, to);
  return createAyahMapper(ayahMap);
}
