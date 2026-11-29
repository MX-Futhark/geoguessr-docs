BrahmicComparator.CharComparisonView = class CharComparisonView {
    constructor (container, character) {
        this._container = container;
        this._character = character;

        BrahmicComparator.state.onChange('sideBySideScriptA', ({ value }) => {
            this._setChar(value, 0);
        });
        BrahmicComparator.state.onChange('sideBySideScriptB', ({ value }) => {
            this._setChar(value, 1);
        });
    }

    render () {
        this._container.innerHTML = `<div class="char-comparison" title="${this._character}">
            <span class="cell-brahmic"></span>
            <div class="char-comparison-sep"><span class="cell-latin">${this._character}</span></div>
            <span class="cell-brahmic"></span>
        </div>`;
        this._setChar(BrahmicComparator.state.getProperty('sideBySideScriptA'), 0);
        this._setChar(BrahmicComparator.state.getProperty('sideBySideScriptB'), 1);
    }

    _setChar (script, index) {
        const target = this._container.querySelectorAll('.cell-brahmic')[index];
        BrahmicComparator.injectCharacters(target, script, this._character);
    }
};
