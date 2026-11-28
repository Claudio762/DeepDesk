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

export function createCard({
    title = '',
    description = '',
    content = '',
    className = ''
} = {}) {
    const classes = ['card', className]
        .filter(Boolean)
        .join(' ');
    const header = title || description
        ? `
            <div class="card-header">
                ${title
                    ? `<h3>${escapeHTML(title)}</h3>`
                    : ''
                }
                ${description
                    ? `<p>${escapeHTML(description)}</p>`
                    : ''
                }
            </div>
        `
        : '';
    return `
        <article class="${escapeHTML(classes)}">

            ${header}

            ${content}

        </article>
    `;

}