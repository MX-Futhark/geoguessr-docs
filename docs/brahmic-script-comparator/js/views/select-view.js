BrahmicComparator.SelectView = class SelectView {
    constructor (select, stateKey) {
        this._select = select;
        this._stateKey = stateKey;

        BrahmicComparator.state.onChange(this._stateKey, ({ value }) => {
            this._select.value = value;
        });
        this._select.addEventListener('change', () => {
            BrahmicComparator.state.setProperty(this._stateKey, this._select.value);
        });
    }

    render () {
        this._select.innerHTML = BrahmicComparator.scripts
            .map((script) => `<option value="${script}">
                ${BrahmicComparator.characterData.consonants.ka[script][0]} ${script}
            </option>`)
            .join('\n');
        this._select.value = BrahmicComparator.state.getProperty(this._stateKey);
    }
};
