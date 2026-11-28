import unittest

from quran_ayah_map import (
    create_ayah_mapper,
    create_mapper,
    get_ayah_map,
    get_available_directions,
    get_available_readings,
    get_related_ayat,
    get_surah_map,
    map_ayah,
    map_ayat,
)


class AyahMapTests(unittest.TestCase):
    def test_available_readings_and_directions(self):
        readings = get_available_readings()
        directions = get_available_directions()
        self.assertGreaterEqual(len(readings), 2)
        self.assertEqual(len(directions), len(readings) * (len(readings) - 1))
        self.assertIn("warsh-hafs", directions)
        self.assertIn("dourikisai", readings)
        self.assertIn("ibndhakwan", readings)
        self.assertIn("hafs-dourikisai", directions)

    def test_single_ayah_bidirectional(self):
        self.assertEqual(map_ayah("warsh", "qaloon", 30, 1)["relatedAyat"], [1])
        self.assertEqual(map_ayah("qaloon", "warsh", 30, 1)["relatedAyat"], [1])
        self.assertEqual(map_ayah("hafs", "dourikisai", 30, 1)["relatedAyat"], [1])

    def test_fatiha_verse_numbering(self):
        self.assertEqual(map_ayah("hafs", "qaloon", 1, 1)["relatedAyat"], [1])
        self.assertEqual(map_ayah("qaloon", "hafs", 1, 1)["relatedAyat"], [1, 2])

    def test_batch_and_surah_helpers(self):
        self.assertEqual(
            map_ayat("warsh", "hafs", 30, [1, 2, 3]),
            [
                {"ayah": 1, "relatedAyat": [1, 2, 3]},
                {"ayah": 2, "relatedAyat": [4]},
                {"ayah": 3, "relatedAyat": [4]},
            ],
        )
        ayah_map = get_ayah_map("warsh", "hafs")
        self.assertEqual(get_related_ayat(ayah_map, 30, 2), [4])
        self.assertEqual(get_surah_map(ayah_map, 30)["1"], [1, 2, 3])

    def test_bound_mapper(self):
        mapper = create_ayah_mapper(get_ayah_map("hafs", "qaloon"))
        self.assertEqual(mapper["map_ayah"](30, 4), [2, 3])
        self.assertEqual(mapper["get_surah_map"](30)["1"], [1])
        self.assertEqual(create_mapper("hafs", "qaloon")["map_ayah"](30, 4), [2, 3])

    def test_invalid_references(self):
        with self.assertRaises(ValueError):
            map_ayah("hafs", "warsh", 115, 1)
        with self.assertRaises(ValueError):
            map_ayah("hafs", "not-a-reading", 1, 1)
        with self.assertRaises(ValueError):
            get_related_ayat(get_ayah_map("hafs", "warsh"), 1, 99)


if __name__ == "__main__":
    unittest.main()
