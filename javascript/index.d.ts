// MAP_READINGS_START
export type Reading =
  | 'albazzi'
  | 'aldoori'
  | 'alsosi'
  | 'dourikisai'
  | 'hafs'
  | 'harith'
  | 'hisham'
  | 'ibndhakwan'
  | 'ibnjammaz'
  | 'idris'
  | 'ishaq'
  | 'khalafhamzah'
  | 'khallad'
  | 'qaloon'
  | 'qumbul'
  | 'rawh'
  | 'ruways'
  | 'shouba'
  | 'wardan'
  | 'warsh'
;// MAP_READINGS_END

export type Direction = `${Reading}-${Reading}`;
export type AyahMap = Record<string, Record<string, number[]>>;
export interface AyahMapping {
  surah: number;
  ayah: number;
  from: Reading;
  to: Reading;
  relatedAyat: number[];
}

export function getAvailableReadings(): Reading[];
export function getAvailableDirections(): Direction[];
export function getAyahMap(from: Reading, to: Reading): Promise<AyahMap>;
export function getRelatedAyat(ayahMap: AyahMap, surah: number, ayah: number): number[];
export function getSurahMap(ayahMap: AyahMap, surah: number): Record<string, number[]>;
export function mapAyah(from: Reading, to: Reading, surah: number, ayah: number): Promise<AyahMapping>;
export function mapAyat(from: Reading, to: Reading, surah: number, ayat: number[]): Promise<Array<{ ayah: number; relatedAyat: number[] }>>;
export function fetchAyahMap(url: string | URL, options?: RequestInit): Promise<AyahMap>;
export function createMapper(from: Reading, to: Reading): Promise<{
  mapAyah: (surah: number, ayah: number) => number[];
  getSurahMap: (surah: number) => Record<string, number[]>;
}>;
export function createAyahMapper(ayahMap: AyahMap): {
  mapAyah: (surah: number, ayah: number) => number[];
  getSurahMap: (surah: number) => Record<string, number[]>;
};
