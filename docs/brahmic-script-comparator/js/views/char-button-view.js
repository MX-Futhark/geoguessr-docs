BrahmicComparator.CharButtonView = class CharButtonView {
    constructor (container, character) {
        this._container = container;
        this._character = character;

        BrahmicComparator.state.onChange('treeScript', ({ value }) => {
            this._setScript(value);
        });
        BrahmicComparator.state.onChange('treeCharacter', ({ value }) => {
            this._setButtonActive(this._character === value);
        });
    }

    render () {
        this._container.innerHTML = `<button title="${this._character}">
            <span class="cell-latin">${this._character}</span>
            <span class="cell-brahmic"></span>
        </button>`;

        const button = this._container.querySelector('button');
        this._setScript(BrahmicComparator.state.getProperty('treeScript'));

        button.addEventListener('click', () => {
            BrahmicComparator.state.setProperty('treeCharacter', this._character);
            this._setButtonActive(true);
        });
        this._setButtonActive(this._character === BrahmicComparator.state.getProperty('treeCharacter'));
    }

    _setScript (script) {
        const target = this._container.querySelector('.cell-brahmic');
        BrahmicComparator.injectCharacters(target, script, this._character);
    }

    _setButtonActive (active) {
        this._container.querySelector('button').classList.toggle('button-active', active);
    }
}
