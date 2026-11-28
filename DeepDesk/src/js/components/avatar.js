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

function getInitials(name) {
    const words = String(name ?? '')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    return words
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join('');
}

export function createAvatar({
    name = 'User',
    image = '',
    size = 'md',
    className = ''
} = {}) {
    const classes = ['avatar', className]
        .filter(Boolean)
        .join(' ');
    const initials = getInitials(name);
    const imageContent = image
        ? `
            <img
                src="${escapeHTML(image)}"
                alt="${escapeHTML(name)}"
                loading="lazy"
            >
        `
        : escapeHTML(initials);
    return `
        <div
            class="${escapeHTML(classes)}"
            data-size="${escapeHTML(size)}"
            role="img"
            aria-label="${escapeHTML(name)}"
        >
            ${imageContent}
        </div>
    `;
}