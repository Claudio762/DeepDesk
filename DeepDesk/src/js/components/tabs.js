function escapeHTML(value) {

    return String(value ?? '').replace(/[&<>"']/g, (char) => {

        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };

        return entities[char];

    });

}

export function createTabs({
    id = 'tabs',
    items = [],
    activeTab = '',
    className = ''
} = {}) {
    const classes = ['tabs', className]
        .filter(Boolean)
        .join(' ');

    const tabs = items.map((item) => {

        const isActive = item.id === activeTab;
        return `
            <button
                type="button"
                class="tab-item${isActive ? ' is-active' : ''}"
                data-tab="${escapeHTML(item.id)}"
                role="tab"
                aria-selected="${isActive}"
                aria-controls="${escapeHTML(id)}-panel-${escapeHTML(item.id)}"
                id="${escapeHTML(id)}-tab-${escapeHTML(item.id)}"
            >
                ${escapeHTML(item.label)}
            </button>
        `;
    }).join('');
    return `
        <div class="${escapeHTML(classes)}" id="${escapeHTML(id)}">

            <div class="tabs-list" role="tablist">
                ${tabs}
            </div>

        </div>
    `;
}