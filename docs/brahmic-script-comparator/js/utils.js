BrahmicComparator.scripts = Object.keys(BrahmicComparator.characterData.consonants.ka).toSorted();

BrahmicComparator.injectCharacters = (target, script, iso) => {
    let formatted = {
        ...BrahmicComparator.characterData.consonants,
        ...BrahmicComparator.characterData.vowels,
        ...BrahmicComparator.characterData.numerals,
    }[iso][script].join(' / ');

    if (!formatted) {
        target.dataset.script = null;
        target.innerHTML = '<span class="empty-char">—</span>';
        return;
    }

    if (/Firefox\/[^ ]+$/.test(navigator.userAgent)) {
        // Firefox fails to apply Indic diacritics to characters of a different script
        // and displays its own dotted circle instead.
        // Chrome has the same issue in specific cases that we avoid in other ways,
        // but also fails to display a dotted circle outside of these cases
        // so we can’t unify the fix across browsers.
        formatted = /(\p{General_Category=Spacing_Mark}|\p{General_Category=Nonspacing_Mark})/u.test(formatted)
            && !/(\p{Script=Thai}|\p{Script=Lao})/u.test(formatted) ? formatted.replace('◌', '') : formatted;
    }

    target.dataset.script = script;
    target.innerText = formatted;
};

BrahmicComparator.parseHtml = (html) => {
    const container = document.createElement('div');
    container.innerHTML = html;
    return container.firstElementChild;
};
