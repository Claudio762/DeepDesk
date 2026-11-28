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

export function createEmptyState({
    title = 'Nessun contenuto',
    description = '',
    actionLabel = '',
    className = ''
} = {}) {

    const classes = ['empty-state', className]
        .filter(Boolean)
        .join(' ');

    const action = actionLabel
        ? `
            <button
                type="button"
                class="button button-secondary"
                data-empty-action
            >
                ${escapeHTML(actionLabel)}
            </button>
        `
        : '';
    return `
        <div class="${escapeHTML(classes)}">

            <div class="empty-state-content">

                <h3>${escapeHTML(title)}</h3>

                ${description
                    ? `<p>${escapeHTML(description)}</p>`
                    : ''
                }
                ${action}
            </div>
        </div>
    `;
}