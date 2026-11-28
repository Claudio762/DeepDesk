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

export function createDropdown({
    id = 'dropdown',
    label = 'Opzioni',
    items = [],
    className = ''
} = {}) {

    const classes = ['dropdown', className]
        .filter(Boolean)
        .join(' ');

    const options = items.map((item) => {

        return `
            <button
                type="button"
                class="dropdown-item"
                data-dropdown-value="${escapeHTML(item.value)}"
            >
                ${escapeHTML(item.label)}
            </button>
        `;

    }).join('');

    return `
        <div class="${escapeHTML(classes)}" id="${escapeHTML(id)}">

            <button
                type="button"
                class="dropdown-trigger"
                aria-expanded="false"
                aria-controls="${escapeHTML(id)}-menu"
            >
                ${escapeHTML(label)}
            </button>

            <div
                class="dropdown-menu"
                id="${escapeHTML(id)}-menu"
                hidden
            >
                ${options}
            </div>

        </div>
    `;

}