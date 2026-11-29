BrahmicComparator.TreeView = class TreeView {
    constructor (container) {
        this._container = container;
        this._character = BrahmicComparator.state.getProperty('treeCharacter');

        BrahmicComparator.state.onChange('treeCharacter', ({ value }) => {
            this._character = value;
            this.render();
        });
        BrahmicComparator.state.onChange('treeScript', ({ value }) => {
            this._updateNodeLabelClass(this._container.querySelector(`[data-script-label="${value}"]`));
        });
    }

    render () {
        const root = BrahmicComparator.parseHtml('<ul class="tree-node"></ul>');
        root.appendChild(this._makeNode(BrahmicComparator.scriptTree));

        this._container.innerHTML = '';
        this._container.appendChild(root);
    }

    _makeNode (node) {
        const item = BrahmicComparator.parseHtml(`<li>
            <div class="container">
                <span class="node-label"></span>
            </div>
        </li>`);
        const container = item.querySelector('.container');
        const nodeLabel = item.querySelector('.node-label');
        nodeLabel.innerText = nodeLabel.dataset.scriptLabel = node.script;

        const updateNodeLabelClass = () => {
            const ACTIVE_CLASS = 'active-node-label';
            this._container.querySelector(`.${ACTIVE_CLASS}`)?.classList.remove(ACTIVE_CLASS);
            nodeLabel.classList.add(ACTIVE_CLASS);
        }

        if (BrahmicComparator.scripts.includes(node.script)) {
            container.appendChild(BrahmicComparator.parseHtml('<span class="node-sep"></span>'))
            const nodeValue = BrahmicComparator.parseHtml('<span class="node-value"></span>');
            BrahmicComparator.injectCharacters(nodeValue, node.script, this._character);
            container.appendChild(nodeValue);

            nodeLabel.classList.add('clickable-node-label');
            nodeLabel.addEventListener('click', () => {
                BrahmicComparator.state.setProperty('treeScript', node.script);
                this._updateNodeLabelClass(nodeLabel);
            });
            if (node.script === BrahmicComparator.state.getProperty('treeScript')) {
                this._updateNodeLabelClass(nodeLabel);
            }
        }

        if ((node.children ?? []).length === 0) return item;

        const list = document.createElement('ul');
        container.appendChild(list);
        for (const child of node.children) {
            list.appendChild(this._makeNode(child));
        }
        return item;
    }

    _updateNodeLabelClass (nodeLabel) {
        const ACTIVE_CLASS = 'active-node-label';
        this._container.querySelector(`.${ACTIVE_CLASS}`)?.classList.remove(ACTIVE_CLASS);
        nodeLabel.classList.add(ACTIVE_CLASS);
    }
};
