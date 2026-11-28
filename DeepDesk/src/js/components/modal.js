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

export function createModal({
    id = 'modal',
    title = '',
    description = '',
    content = '',
    closeButton = true,
    className = ''
} = {}) {
    const classes = ['modal', className]
        .filter(Boolean)
        .join(' ');
    return `
        <div
            class="${escapeHTML(classes)}"
            id="${escapeHTML(id)}"
            role="dialog"
            aria-modal="true"
            aria-labelledby="${escapeHTML(id)}-title"
            hidden
        >
            <div class="modal-backdrop" data-modal-close></div>
            <div class="modal-container">
                <header class="modal-header">
                    <div class="modal-heading">
                        <h2 id="${escapeHTML(id)}-title">
                            ${escapeHTML(title)}
                        </h2>
                        ${description
                            ? `<p>${escapeHTML(description)}</p>`
                            : ''
                        }
                    </div>
                    ${closeButton
                        ? `
                            <button
                                type="button"
                                class="modal-close"
                                data-modal-close
                                aria-label="Chiudi finestra"
                            >
                                &times;
                            </button>
                        `
                        : ''
                    }
                </header>
                <div class="modal-content">
                    ${content}
                </div>
            </div>
        </div>
    `;
}