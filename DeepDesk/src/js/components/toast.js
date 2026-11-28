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

export function createToast({
    message = '',
    type = 'info',
    duration = 3000,
    classname= ''
} = {}){
    const classes = ['toast', classname].filter(Boolean).join(' ');
    
    return `
        <div
            class="${escapeHTML(classes)}"
            data-type="${escapeHTML(type)}"
            data-duration="${Number(duration)}"
            role="status"
            aria-live="polite"
        >
            <span class="toast-message">
                ${escapeHTML(message)}
            </span>
        </div>
    `;
    
}

