import assert from 'node:assert/strict';
import test from 'node:test';

import {
  createAyahMapper,
  createMapper,
  getAvailableDirections,
  getAvailableReadings,
  getAyahMap,
  getRelatedAyat,
  getSurahMap,
  mapAyah,
  mapAyat,
} from '../../javascript/index.js';

test('lists all packaged readings and directions', () => {
  const readings = getAvailableReadings();
  const directions = getAvailableDirections();
  assert.ok(readings.length >= 2);
  assert.equal(directions.length, readings.length * (readings.length - 1));
  assert.ok(readings.includes('dourikisai'));
  assert.ok(readings.includes('ibndhakwan'));
  assert.ok(directions.includes('hafs-dourikisai'));
});

test('maps one ayah in each direction, including combined verses', async () => {
  assert.deepEqual((await mapAyah('warsh', 'hafs', 30, 1)).relatedAyat, [1, 2, 3]);
  assert.deepEqual((await mapAyah('hafs', 'warsh', 30, 1)).relatedAyat, [1]);
  assert.deepEqual((await mapAyah('qaloon', 'hafs', 1, 1)).relatedAyat, [1, 2]);
  assert.deepEqual((await mapAyah('hafs', 'dourikisai', 30, 1)).relatedAyat, [1]);
});

test('loads complete maps for every direction', async () => {
  for (const direction of getAvailableDirections()) {
    const map = await getAyahMap(...direction.split('-'));
    assert.equal(Object.keys(map).length, 114, direction);
  }
});

test('maps batches, surahs, and bound functions', async () => {
  assert.deepEqual(
    (await mapAyat('warsh', 'hafs', 30, [1, 2])).map(({ relatedAyat }) => relatedAyat),
    [[1, 2, 3], [4]],
  );
  const map = await getAyahMap('hafs', 'qaloon');
  assert.deepEqual(getRelatedAyat(map, 30, 4), [2, 3]);
  assert.deepEqual(getSurahMap(map, 30)['1'], [1]);
  assert.deepEqual(createAyahMapper(map).mapAyah(30, 4), [2, 3]);
  assert.deepEqual((await createMapper('hafs', 'qaloon')).mapAyah(30, 4), [2, 3]);
});

test('rejects invalid directions and ayah references', async () => {
  await assert.rejects(mapAyah('hafs', 'unknown', 1, 1), RangeError);
  await assert.rejects(mapAyah('hafs', 'hafs', 1, 1), RangeError);
  await assert.rejects(mapAyah('hafs', 'warsh', 115, 1), RangeError);
  const map = await getAyahMap('hafs', 'warsh');
  assert.throws(() => getRelatedAyat(map, 1, 99), RangeError);
});
