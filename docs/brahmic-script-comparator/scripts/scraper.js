// Scraper for https://en.wikipedia.org/w/index.php?title=Brahmic_scripts&oldid=1346238697
var langs = [
    'Gurmukhi',
    'Devanagari',
    'Gujarati',
    'Bengali-Assamese',
    'Odia',
    'Tibetan',
    'Tamil',
    'Malayalam',
    'Sinhala',
    'Khmer',
    'Thai',
    'Lao',
    'Telugu',
    'Kannada',
];
var findTable = (sectionId) => {
    let currentElement = document.getElementById(sectionId).parentElement.nextElementSibling;
    let table;
    while (!currentElement.classList.contains('mw-heading')) {
        if (currentElement.tagName.toLowerCase() === 'table') return currentElement;
        table = currentElement.querySelector('table');
        if (table) return table;
        currentElement = currentElement.nextElementSibling;
    }
};
var getLangIndex = (table, lang) =>
    [...table.querySelectorAll('tbody th:nth-of-type(1)')].findIndex(
        (el) =>
            el.innerText
                .replace(/\s/g, '')
                .replace(/\[.\]$/, '')
                .replace('–', '-') === lang,
    );
var extractData = (sectionId, headerSelector, offset) => {
    const table = findTable(sectionId);
    const langIndices = langs.reduce(
        (acc, lang) => ({ ...acc, [lang]: getLangIndex(table, lang) }),
        {},
    );
    return [...table.querySelector(headerSelector).querySelectorAll('th')].slice(offset).reduce(
        (acc, e, index) => ({
            ...acc,
            [e.innerText]: Object.entries(langIndices).reduce(
                (acc, [key, value]) => ({
                    ...acc,
                    [key]: (() => {
                        if (value === -1) return [];
                        const charEl = table.querySelectorAll(`tr:nth-of-type(${value + 1}) td`)[index];
                        const txt = charEl.innerText.trim();
                        if (!txt || !!charEl.getAttribute('style')) return [];
                        return txt
                            .replace(/\(|\)|\[.\]/g, '')
                            .split(/\s+|,|\//)
                            .map((char) => char.trim())
                            .toSorted();
                    })(),
                }),
                {},
            ),
        }),
        {},
    );
};
var replaceKeys = (o, regexp, replacement) => {
    Object.keys(o).forEach((key) => {
        const before = o[key];
        delete o[key];
        o[key.replace(regexp, replacement)] = before;
    });
};
var cleanupVowelData = (data) => {
    const dependentKeys = Object.keys(data).filter((key) => key.startsWith('-'));
    const baseLetters = { ...data['-a'] };
    for (const key of dependentKeys) {
        data[key] = Object.entries(data[key]).reduce(
            (acc, [key, value]) => ({
                ...acc,
                [key]: value.map((cluster) => cluster.replace(baseLetters[key][0].charAt(0), '◌')),
            }),
            {},
        );
    }
};
var result = {
    consonants: extractData('Consonants', 'thead tr', 1),
    vowels: extractData('Vowels', 'tbody tr:nth-of-type(2)', 0),
    numerals: extractData('Numerals', 'tbody tr:nth-of-type(1)', 1),
};
replaceKeys(result.consonants, 'pha/fa', 'pha');
replaceKeys(result.vowels, /^k(.*)$/, (_, captured) => `-${captured || '∅'}`);
replaceKeys(result.vowels, /(aḥ|aṁ)/, (_, captured) => captured.replace('a', ''));
cleanupVowelData(result.vowels);
// Manual fixes
result.consonants['ẏa'].Telugu = [];
result.consonants['ṉa'].Telugu = [];
result.vowels['-∅'].Gujarati = [result.vowels['-∅'].Gujarati[0]];
for (const numeral of Object.keys(result.numerals)) {
    result.numerals[numeral].Sinhala.push(...[
        '෦', '෧/𑇡', '෨/𑇢', '෩/𑇣', '෪/𑇤', '෫/𑇥', '෬/𑇦', '෭/𑇧', '෮/𑇨', '෯/𑇩'
    ][numeral].split('/'));
}
return result;
