const READING_NAMES = {
  albazzi: 'Al-Bazzi',
  aldoori: 'Al-Doori',
  alsosi: 'Al-Sosi',
  dourikisai: 'Al-Douri (Al-Kisai)',
  hafs: 'Hafs',
  harith: 'Al-Harith',
  hisham: 'Hisham',
  ibndhakwan: 'Ibn Dhakwan',
  ibnjammaz: 'Ibn Jammaz',
  idris: 'Idris',
  ishaq: 'Ishaq',
  khalafhamzah: 'Khalaf (Hamzah)',
  khallad: 'Khallad',
  qaloon: 'Qaloon',
  qumbul: 'Qumbul',
  shouba: 'Shouba',
  rawh: 'Rawh',
  ruways: 'Ruways',
  wardan: 'Wardan',
  warsh: 'Warsh',
};
const PROVISIONAL_SOURCE_KEYS = {
  hisham: 'hisham',
  ibndhakwan: 'ibn_dhakwan',
  khalafhamzah: 'khalaf_hamzah',
  khallad: 'khallad',
  harith: 'harith',
  dourikisai: 'douri_kisai',
  wardan: 'wardan',
  ibnjammaz: 'ibn_jammaz',
  ruways: 'ruways',
  rawh: 'rawh',
  ishaq: 'ishaq',
  idris: 'idris',
};
const PROVISIONAL_READINGS = new Set(Object.keys(PROVISIONAL_SOURCE_KEYS));
const READING_ARABIC = {
  albazzi: 'البزّي',
  aldoori: 'الدوري',
  alsosi: 'السوسي',
  dourikisai: 'الدوري عن الكسائي',
  hafs: 'حفص',
  harith: 'الحارث',
  hisham: 'هشام',
  ibndhakwan: 'ابن ذكوان',
  ibnjammaz: 'ابن جماز',
  idris: 'إدريس',
  ishaq: 'إسحاق',
  khalafhamzah: 'خلف عن حمزة',
  khallad: 'خلاد',
  qaloon: 'قالون',
  qumbul: 'قنبل',
  shouba: 'شعبة',
  rawh: 'روح',
  ruways: 'رويس',
  wardan: 'ورْدان',
  warsh: 'ورش',
};
const VERSE_ROOT = new URL('./verses/', import.meta.url);
const verseCache = new Map();
const SURAH_NAMES = [
  'Al-Fatihah','Al-Baqarah','Ali Imran','An-Nisa','Al-Maidah','Al-Anam','Al-Araf','Al-Anfal','At-Tawbah','Yunus',
  'Hud','Yusuf','Ar-Rad','Ibrahim','Al-Hijr','An-Nahl','Al-Isra','Al-Kahf','Maryam','Ta-Ha',
  'Al-Anbiya','Al-Hajj','Al-Muminun','An-Nur','Al-Furqan','Ash-Shuara','An-Naml','Al-Qasas','Al-Ankabut','Ar-Rum',
  'Luqman','As-Sajdah','Al-Ahzab','Saba','Fatir','Ya-Sin','As-Saffat','Sad','Az-Zumar','Ghafir',
  'Fussilat','Ash-Shura','Az-Zukhruf','Ad-Dukhan','Al-Jathiyah','Al-Ahqaf','Muhammad','Al-Fath','Al-Hujurat','Qaf',
  'Adh-Dhariyat','At-Tur','An-Najm','Al-Qamar','Ar-Rahman','Al-Waqiah','Al-Hadid','Al-Mujadilah','Al-Hashr','Al-Mumtahanah',
  'As-Saff','Al-Jumuah','Al-Munafiqun','At-Taghabun','At-Talaq','At-Tahrim','Al-Mulk','Al-Qalam','Al-Haqqah','Al-Maarij',
  'Nuh','Al-Jinn','Al-Muzzammil','Al-Muddaththir','Al-Qiyamah','Al-Insan','Al-Mursalat','An-Naba','An-Naziat','Abasa',
  'At-Takwir','Al-Infitar','Al-Mutaffifin','Al-Inshiqaq','Al-Buruj','At-Tariq','Al-Ala','Al-Ghashiyah','Al-Fajr','Al-Balad',
  'Ash-Shams','Al-Layl','Ad-Duha','Ash-Sharh','At-Tin','Al-Alaq','Al-Qadr','Al-Bayyinah','Az-Zalzalah','Al-Adiyat',
  'Al-Qariah','At-Takathur','Al-Asr','Al-Humazah','Al-Fil','Quraysh','Al-Maun','Al-Kawthar','Al-Kafirun','An-Nasr',
  'Al-Masad','Al-Ikhlas','Al-Falaq','An-Nas',
];
const SURAH_ARABIC = [
  'الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس',
  'هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه',
  'الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم',
  'لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر',
  'فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق',
  'الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة',
  'الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج',
  'نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس',
  'التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد',
  'الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات',
  'القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر',
  'المسد','الإخلاص','الفلق','الناس',
];
let ayahCounts = {};

const fromSelect = document.querySelector('#from-reading');
const toSelect = document.querySelector('#to-reading');
const surahSelect = document.querySelector('#surah');
const ayahInput = document.querySelector('#ayah');
const form = document.querySelector('#lookup-form');
const result = document.querySelector('#result');
const resultContent = document.querySelector('#result-content');
const swapButton = document.querySelector('#swap-readings');
const readingCount = document.querySelector('#reading-count');
const directionCount = document.querySelector('#direction-count');
const API_ROOT = new URL('../data/maps/', import.meta.url);
const mapCache = new Map();
let manifest;

function htmlEscape(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function showLoading() {
  result.setAttribute('aria-busy', 'true');
  resultContent.innerHTML = '<div class="loading-state"><span class="loader"></span><span>Finding the corresponding ayat…</span></div>';
}

function showError(message, retry = false) {
  result.setAttribute('aria-busy', 'false');
  resultContent.innerHTML = `<div class="error-result">${htmlEscape(message)}${retry ? ' <button type="button" id="retry-map">Try again</button>' : ''}</div>`;
  document.querySelector('#retry-map')?.addEventListener('click', () => form.requestSubmit());
}

function setReadingOptions(readings) {
  for (const select of [fromSelect, toSelect]) {
    select.replaceChildren(...readings.map((reading) => {
      const option = document.createElement('option');
      option.value = reading;
      option.textContent = `${READING_NAMES[reading] || reading}${PROVISIONAL_READINGS.has(reading) ? ' · provisional' : ''}`;
      return option;
    }));
  }
  fromSelect.value = readings.includes('warsh') ? 'warsh' : readings[0];
  toSelect.value = readings.includes('hafs') && fromSelect.value !== 'hafs'
    ? 'hafs'
    : readings.find((reading) => reading !== fromSelect.value);
  updateReadingScripts();
}

function updateReadingScripts() {
  document.querySelector('#from-script').textContent = READING_ARABIC[fromSelect.value] || fromSelect.value;
  document.querySelector('#to-script').textContent = READING_ARABIC[toSelect.value] || toSelect.value;
  const notice = document.querySelector('#provisional-warning');
  const selected = [fromSelect.value, toSelect.value].filter((reading) => PROVISIONAL_READINGS.has(reading));
  notice.hidden = selected.length === 0;
  notice.textContent = selected.length
    ? `Provisional lookup: ${selected.map((reading) => READING_NAMES[reading] || reading).join(' and ')} uses Hafs-based composite input, not a verified full text or its own confirmed ayah numbering. Treat this map as exploratory, not authoritative.`
    : '';
}

function updateAyahLimit() {
  const maxAyah = ayahCounts[fromSelect.value][Number(surahSelect.value) - 1];
  ayahInput.max = String(maxAyah);
  if (Number(ayahInput.value) > maxAyah) ayahInput.value = String(maxAyah);
  ayahInput.setCustomValidity('');
}

function setSurahs() {
  surahSelect.replaceChildren(...SURAH_NAMES.map((name, index) => {
    const option = document.createElement('option');
    option.value = String(index + 1);
    option.textContent = `${String(index + 1).padStart(3, '0')} · ${name} — ${SURAH_ARABIC[index]}`;
    option.lang = 'ar';
    return option;
  }));
  surahSelect.value = '30';
  updateAyahLimit();
}

async function loadMap(from, to) {
  const direction = `${from}-${to}`;
  if (!manifest?.directions.includes(direction)) {
    throw new Error(`A map from ${READING_NAMES[from] || from} to ${READING_NAMES[to] || to} is not available yet.`);
  }
  if (!mapCache.has(direction)) {
    const filename = (reading) => ({
      dourikisai: 'douri_kisai',
      ibndhakwan: 'ibn_dhakwan',
      ibnjammaz: 'ibn_jammaz',
      khalafhamzah: 'khalaf_hamzah',
    })[reading] || reading;
    const url = new URL(`${filename(from)}_${filename(to)}_map.json`, API_ROOT);
    const promise = fetch(url, { cache: 'force-cache' }).then((response) => {
      if (!response.ok) throw new Error(`Could not load the ${direction} map (${response.status}).`);
      return response.json();
    }).catch((error) => {
      mapCache.delete(direction);
      throw error;
    });
    mapCache.set(direction, promise);
  }
  return mapCache.get(direction);
}

async function loadVerses(reading) {
  if (!verseCache.has(reading)) {
    const promise = fetch(new URL(`${reading}.json`, VERSE_ROOT), { cache: 'force-cache' }).then((response) => {
      if (!response.ok) throw new Error(`Could not load the ${READING_NAMES[reading] || reading} ayah text (${response.status}).`);
      return response.json();
    }).catch((error) => {
      verseCache.delete(reading);
      throw error;
    });
    verseCache.set(reading, promise);
  }
  return verseCache.get(reading);
}

function renderPreviewText({ reading, surah, ayah, verses, label }) {
  const text = verses?.surahs[String(surah)]?.[ayah - 1];
  const unavailableEdition = !verses;
  const sourceKey = PROVISIONAL_SOURCE_KEYS[reading];
  const sourceUrl = sourceKey
    ? `https://igpgf4dis1nb.share.zrok.io/readings?${new URLSearchParams({
      surah: String(surah), tab: 'mushaf', q: sourceKey,
    })}`
    : null;
  return `<article class="reading-preview ${text ? '' : 'preview-unavailable'}">
    <div class="preview-meta"><span>${htmlEscape(label)}</span><span>${surah}:${ayah}</span></div>
    ${text
      ? `<p class="preview-arabic font-${htmlEscape(reading)}" lang="ar" dir="rtl">${htmlEscape(text)}</p>`
      : `<p class="preview-missing">${unavailableEdition
        ? `No separate full text is bundled for ${htmlEscape(READING_NAMES[reading] || reading)}. QIRAAT-OS displays this reading with its available variants and ayah-count notes.`
        : 'Text for this numbered ayah is not available in the selected edition.'}</p>`}
    ${sourceUrl ? `<a class="source-reading-link" href="${htmlEscape(sourceUrl)}" target="_blank" rel="noreferrer noopener">Open the ${htmlEscape(READING_NAMES[reading] || reading)} surah in QIRAAT-OS to inspect its annotated text and count notes <span aria-hidden="true">↗</span></a>` : ''}
  </article>`;
}

function renderResults({ from, to, surah, ayah, related, verseTexts }) {
  const name = SURAH_NAMES[surah - 1];
  const arabicName = SURAH_ARABIC[surah - 1];
  const directionText = `${READING_NAMES[from] || from} to ${READING_NAMES[to] || to}`;
  const previews = [
    renderPreviewText({ reading: from, surah, ayah, verses: verseTexts[from], label: `${READING_NAMES[from] || from} · Source` }),
    ...related.map((number) => renderPreviewText({
      reading: to,
      surah,
      ayah: number,
      verses: verseTexts[to],
      label: `${READING_NAMES[to] || to} · Mapped ayah`,
    })),
  ].join('');
  result.setAttribute('aria-busy', 'false');
  resultContent.innerHTML = `<div class="result-summary">
    <span class="source-ref">${htmlEscape(READING_NAMES[from] || from)} ${surah}:${ayah}</span>
    <span class="arrow-word">corresponds to</span>
    <span class="target-ref">${htmlEscape(related.length)} ${related.length === 1 ? 'ayah' : 'ayat'}</span>
    <span class="surah-name" lang="ar">${htmlEscape(arabicName)}</span>
  </div>${related.length ? `<div class="preview-list" aria-label="Ayah text in ${htmlEscape(directionText)}">${previews}</div>` : '<div class="empty-result">No mapped ayat were found for this reference.</div>'}
  <p class="preview-attribution">Where available, published Arabic editions and matching fonts are from the <a href="https://github.com/thetruetruth/quran-data-kfgqpc/tree/281dbbe8eed1370daa5a023b6cd81655cbfd6473" target="_blank" rel="noreferrer">King Fahd Quran developers edition</a>. No provisional composite texts are distributed here.</p>`;
}

async function lookup({ updateUrl = true } = {}) {
  if (!manifest) return;
  const from = fromSelect.value;
  const to = toSelect.value;
  const surah = Number(surahSelect.value);
  const ayah = Number(ayahInput.value);
  const maxAyah = ayahCounts[from][surah - 1];
  ayahInput.max = String(maxAyah);
  ayahInput.setCustomValidity(ayah > maxAyah ? `This reading has ${maxAyah} ayat in this surah.` : '');
  if (!form.reportValidity()) return;
  if (from === to) {
    showError('Choose two different readings to compare.');
    return;
  }
  showLoading();
  try {
    const [map, ...verseResults] = await Promise.all([
      loadMap(from, to),
      ...[from, to].map((reading) => manifest.verseReadings.includes(reading) ? loadVerses(reading) : Promise.resolve(null)),
    ]);
    const [fromVerses, toVerses] = verseResults;
    const related = map[String(surah)]?.[String(ayah)];
    if (!related) {
      showError(`Reference ${surah}:${ayah} is not available in this map.`);
      return;
    }
    renderResults({ from, to, surah, ayah, related, verseTexts: { [from]: fromVerses, [to]: toVerses } });
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set('from', from);
      url.searchParams.set('to', to);
      url.searchParams.set('surah', String(surah));
      url.searchParams.set('ayah', String(ayah));
      window.history.replaceState(null, '', url);
    }
  } catch (error) {
    showError(error instanceof Error ? error.message : 'The map could not be loaded. Check your connection and try again.', true);
  }
}

function applyUrlState() {
  const params = new URLSearchParams(window.location.search);
  const from = params.get('from');
  const to = params.get('to');
  const surah = Number(params.get('surah'));
  const ayah = Number(params.get('ayah'));
  if (manifest.readings.includes(from) && manifest.readings.includes(to) && from !== to) {
    fromSelect.value = from;
    toSelect.value = to;
    updateReadingScripts();
  }
  if (Number.isInteger(surah) && surah >= 1 && surah <= 114) surahSelect.value = String(surah);
  const currentSurah = Number(surahSelect.value);
  ayahInput.max = String(ayahCounts[fromSelect.value][currentSurah - 1]);
  if (Number.isInteger(ayah) && ayah >= 1 && ayah <= ayahCounts[fromSelect.value][currentSurah - 1]) ayahInput.value = String(ayah);
}

async function init() {
  try {
    const response = await fetch('./assets/maps.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Could not load demo index (${response.status}).`);
    manifest = await response.json();
    ayahCounts = manifest.ayahCounts;
    readingCount.textContent = String(manifest.readings.length);
    directionCount.textContent = String(manifest.directions.length);
    setReadingOptions(manifest.readings);
    setSurahs();
    applyUrlState();
    await lookup({ updateUrl: false });
  } catch (error) {
    readingCount.textContent = '—';
    directionCount.textContent = '—';
    showError(error instanceof Error ? error.message : 'The demo could not start. Refresh the page to try again.', true);
  }
}

fromSelect.addEventListener('change', () => {
  if (fromSelect.value === toSelect.value) {
    const alternative = manifest?.readings.find((reading) => reading !== fromSelect.value);
    if (alternative) toSelect.value = alternative;
  }
  updateReadingScripts();
  updateAyahLimit();
});
toSelect.addEventListener('change', () => {
  if (toSelect.value === fromSelect.value) {
    const alternative = manifest?.readings.find((reading) => reading !== toSelect.value);
    if (alternative) fromSelect.value = alternative;
  }
  updateReadingScripts();
  updateAyahLimit();
});
surahSelect.addEventListener('change', updateAyahLimit);
swapButton.addEventListener('click', () => {
  const oldFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = oldFrom;
  updateReadingScripts();
  updateAyahLimit();
  lookup();
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  lookup();
});
document.querySelectorAll('.example-chip').forEach((button) => {
  button.addEventListener('click', () => {
    fromSelect.value = button.dataset.from;
    toSelect.value = button.dataset.to;
    surahSelect.value = button.dataset.surah;
    ayahInput.value = button.dataset.ayah;
    updateReadingScripts();
    updateAyahLimit();
    lookup();
    document.querySelector('#workspace-title').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

init();
