BrahmicComparator.TableView = class TableView {
    static TEMPLATE = document.querySelector('#table-template');

    constructor (container, renderCell) {
        this._container = container;
        this._renderCell = renderCell;
    }

    render () {
        this._container.innerHTML = '';
        this._container.appendChild(document.importNode(TableView.TEMPLATE.content, true));

        for (const table of this._container.querySelectorAll('table')) {
            for (const cell of table.querySelectorAll('[data-value]')) {
                this._renderCell({ cell, char: cell.dataset.value });
            }
        }
    }
};
