BrahmicComparator.state.restore();

new BrahmicComparator.ButtonGroupView(document.querySelector('#view-switcher'), 'view', { 'side-by-side': 'Side-by-side', 'tree': 'Tree' }).render();
new BrahmicComparator.ButtonGroupView(document.querySelector('#theme-switcher'), 'theme', { 'light': '☀︎', 'dark': '☾' }).render();

new BrahmicComparator.TreeView(document.querySelector('#tree-view .tree-container')).render();
new BrahmicComparator.SelectView(document.querySelector('#tree-view #selector-tree'), 'treeScript').render();
new BrahmicComparator.TableView(document.querySelector('#tree-view .table-container'), ({ cell, char }) => {
    new BrahmicComparator.CharButtonView(cell, char).render();
}).render();

new BrahmicComparator.SelectView(document.querySelector('#side-by-side-view #selector-top'), 'sideBySideScriptA').render();
new BrahmicComparator.SelectView(document.querySelector('#side-by-side-view #selector-bottom'), 'sideBySideScriptB').render();
new BrahmicComparator.TableView(document.querySelector('#side-by-side-view .table-container'), ({ cell, char }) => {
    new BrahmicComparator.CharComparisonView(cell, char).render();
}).render();
