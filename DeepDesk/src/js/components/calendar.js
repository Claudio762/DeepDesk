import {
    getCalendarDays,
    getMonthKey,
    formatMonth
} from '../utils/date.js';

function createDayCell(day, events) {
    const dayEvents = events.filter(
        (event) => event.date === day.key
    );

    const classes = [
        'calendar-day',
        day.isCurrentMonth ? '' : 'is-outside-month',
        day.isToday ? 'is-today' : '',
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

export function createCalendarContent(
    date = new Date(),
    events = []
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
        .map((day) => createDayCell(day, events))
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
        >
            ${createCalendarContent(date, events)}
        </div>
    `;
}