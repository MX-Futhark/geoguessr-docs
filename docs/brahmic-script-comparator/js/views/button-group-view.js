BrahmicComparator.ButtonGroupView = class ButtonGroupView {
    constructor (container, stateKey, stateToLabel) {
        this._container = container;
        this._stateKey = stateKey;
        this._stateToLabel = stateToLabel;
    }

    render () {
        const ACTIVE_CLASS = 'button-group-active';
        const htmlElement = document.body.parentElement;

        this._container.innerHTML = '';
        for (const [stateValue, label] of Object.entries(this._stateToLabel)) {
            const button = document.createElement('button');
            button.innerText = label;
            button.dataset.view = stateValue;
            button.addEventListener('click', () => {
                [...this._container.querySelectorAll('button')].forEach((sibling, index) => {
                    const active = sibling === button;
                    sibling.classList.toggle(ACTIVE_CLASS, active);

                    BrahmicComparator.state.setProperty(this._stateKey, stateValue);
                    for (const otherStateValue of Object.keys(this._stateToLabel))
                        htmlElement.classList.remove(otherStateValue);
                    htmlElement.classList.add(stateValue);
                });
            });
            this._container.appendChild(button);
        }

        this._container.querySelector(`button[data-view="${
            BrahmicComparator.state.getProperty(this._stateKey)
        }"]`).click();
    }
};
