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

export function createBadge({
    label = '',
    variant = 'default',
    className = ''
} = {}) {

    const classes = ['badge', className]
        .filter(Boolean)
        .join(' ');

    return `
        <span
            class="${escapeHTML(classes)}"
            data-variant="${escapeHTML(variant)}"
        >
            ${escapeHTML(label)}
        </span>
    `;

}