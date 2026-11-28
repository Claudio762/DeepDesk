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

export function createButton({
    label = 'Button',
    variant = 'primary',
    type = 'button',
    disabled = false,
    className = ''
} = {}) {
    const classes = ['button', className]
        .filter(Boolean)
        .join(' ');
    return `
        <button
            class="${escapeHTML(classes)}"
            type="${escapeHTML(type)}"
            data-variant="${escapeHTML(variant)}"
            ${disabled ? 'disabled' : ''}
        >
            ${escapeHTML(label)}
        </button>
    `;
}