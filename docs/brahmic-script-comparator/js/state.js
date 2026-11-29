BrahmicComparator.State = class State {
    static LOCAL_STORAGE_KEY = 'brahmic-script-comparator';
    static VERSION = '1.0';
    static DEFAULT = {
        theme: 'light',
        view: 'side-by-side',
        treeScript: 'Devanagari',
        treeCharacter: 'ka',
        sideBySideScriptA: 'Devanagari',
        sideBySideScriptB: 'Bengali-Assamese'
    };

    constructor () {
        this._content = { ...State.DEFAULT };
        this._listeners = new Map();
    }

    getProperty (name, value) {
        return this._content[name];
    }

    setProperty (name, value) {
        const previousValue = this._content[name];
        if (value === previousValue) return;

        this._content[name] = value;
        this._save();
        this._triggerChange({ name, value, previousValue });
    }

    onChange (name, listener) {
        if (!this._listeners.has(name)) this._listeners.set(name, []);
        this._listeners.get(name).push(listener);
    }

    restore () {
        let storage;
        try {
            storage = JSON.parse(window.localStorage.getItem(State.LOCAL_STORAGE_KEY));
        } catch {}

        if (storage?.version === State.VERSION) {
            this._content = storage.state;
        } else {
            this._save();
        }
    }

    _save () {
        window.localStorage.setItem(State.LOCAL_STORAGE_KEY, JSON.stringify({
            version: State.VERSION,
            state: this._content
        }));
    }

    _triggerChange ({ name, value, previousValue }) {
        const listeners = this._listeners.get(name) ?? [];
        for (const listener of listeners) listener({ value, previousValue });
    }
};
BrahmicComparator.state = new BrahmicComparator.State();
