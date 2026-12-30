import {
    getCalendarDays,
    getMonthKey,
    getDateKey,
    formatMonth
} from '../utils/date.js';

import { createModal } from './modal.js';

function createDayCell(day, events, selectedDate) {
    const dayEvents = events.filter(
        (event) => event.date === day.key
    );

    const classes = [
        'calendar-day',
        day.isCurrentMonth ? '' : 'is-outside-month',
        day.isToday ? 'is-today' : '',
        day.key === selectedDate ? 'is-selected' : '',
        dayEvents.length > 0 ? 'has-events' : ''
    ].filter(Boolean).join(' ');

    const eventIndicators = dayEvents
        .slice(0, 3)
        .map(() => '<span class="calendar-event-dot"></span>')
        .join('');

    return `
        <button
            class="${classes}"
            type="button"
            data-calendar-day="${day.key}"
            aria-label="${day.key}${dayEvents.length > 0
                ? `, ${dayEvents.length} eventi`
                : ''}"
        >
            <span class="calendar-day-number">${day.day}</span>

            <span class="calendar-day-events">
                ${eventIndicators}
            </span>
        </button>
    `;
}

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[character]);
}

export function createCalendarEvents(date, events = []) {
    const dateKey = typeof date === 'string'
        ? date
        : getDateKey(date);

    const dayEvents = events.filter(
        (event) => event.date === dateKey
    );

    const formattedDate = new Intl.DateTimeFormat('it-IT', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    }).format(new Date(`${dateKey}T12:00:00`));

    const eventContent = dayEvents.length
        ? dayEvents.map((event) => `
        <article class="calendar-event" data-event-id="${escapeHTML(event.id)}">
            <div class="calendar-event-indicator"></div>

            <div class="calendar-event-info">
                <h4>${escapeHTML(event.title)}</h4>

                ${event.description
                    ? `<p>${escapeHTML(event.description)}</p>`
                : ''}
            </div>
        <div class="calendar-event-actions">
            <button
                class="button button-ghost"
                type="button"
                data-event-edit="${escapeHTML(event.id)}"
            >
                Modifica
            </button>

            <button
                class="button button-ghost"
                    type="button"
                    data-event-delete="${escapeHTML(event.id)}"
                >
                    Elimina
                </button>
            </div>
            </article>
        `).join('')
        : `
            <div class="calendar-events-empty">
                <p>Nessun impegno programmato per questa giornata.</p>
            </div>
        `;

    return `
        <section class="calendar-events">
            <div class="calendar-events-header">
                <div>
                    <h3>Impegni</h3>
                    <p>${escapeHTML(formattedDate)}</p>
                </div>
                                <div class="calendar-events-tools">
                    <span class="calendar-events-count">
                        ${dayEvents.length}
                    </span>

                    <button
                        class="button button-primary"
                        type="button"
                        data-event-new="${escapeHTML(dateKey)}"
                    >
                        + Nuovo
                    </button>
                </div>
            </div>

            <div class="calendar-events-list">
                ${eventContent}
            </div>
        </section>
    `;
}

export function createCalendarContent(
    date = new Date(),
    events = [],
    selectedDate = ''
) {
    const days = getCalendarDays(date);

    const weekdays = [
        'Lun',
        'Mar',
        'Mer',
        'Gio',
        'Ven',
        'Sab',
        'Dom'
    ];

    const weekdayMarkup = weekdays
        .map((day) => `
            <span class="calendar-weekday">${day}</span>
        `)
        .join('');

    const daysMarkup = days
        .map((day) => createDayCell(day, events, selectedDate))
        .join('');

    return `
        <div class="calendar-header">
            <div class="calendar-heading">
                <h2 class="calendar-month">
                    ${formatMonth(date)}
                </h2>
            </div>

            <div class="calendar-controls">
                <button
                    class="button button-ghost"
                    type="button"
                    data-calendar-today
                >
                    Oggi
                </button>

                <button
                    class="button button-ghost"
                    type="button"
                    data-calendar-prev
                    aria-label="Mese precedente"
                >
                    &#8592;
                </button>

                <button
                    class="button button-ghost"
                    type="button"
                    data-calendar-next
                    aria-label="Mese successivo"
                >
                    &#8594;
                </button>
            </div>
        </div>

        <div class="calendar-grid" role="grid">
            <div class="calendar-weekdays" role="row">
                ${weekdayMarkup}
            </div>

            <div class="calendar-days">
                ${daysMarkup}
            </div>
        </div>
    `;
}

export function createCalendar({
    date = new Date(),
    events = [],
    className = ''
} = {}) {
    return `
    <div
        class="calendar ${className}"
        data-calendar
        data-current-month="${getMonthKey(date)}"
        data-selected-date="${getDateKey(date)}"
    >
                ${createCalendarContent(date, events, getDateKey(date))}

        ${createCalendarEvents(date, events)}
    </div>

    ${createModal({
        id: 'calendar-event-modal',
        title: 'Nuovo impegno',
        description: 'Aggiungi un evento al tuo calendario.',
        content: `
            <form class="calendar-event-form" data-calendar-event-form>
                <input type="hidden" name="eventId" value="">
                <div class="input-group">
                    <label for="calendar-event-title">Titolo</label>
                    <input
                        class="input"
                        id="calendar-event-title"
                        name="title"
                        type="text"
                        placeholder="Es. Sessione di studio"
                        maxlength="80"
                        required
                    >
                </div>

                <div class="input-group">
                    <label for="calendar-event-description">Descrizione</label>
                    <textarea
                        class="input"
                        id="calendar-event-description"
                        name="description"
                        placeholder="Aggiungi qualche dettaglio..."
                        rows="3"
                        maxlength="300"
                    ></textarea>
                </div>

                <div class="input-group">
                    <label for="calendar-event-date">Data</label>
                    <input
                        class="input"
                        id="calendar-event-date"
                        name="date"
                        type="date"
                        required
                    >
                </div>

                <button class="button button-primary" type="submit">
                    Salva evento
                </button>
            </form>
        `
    })}
    `;
}