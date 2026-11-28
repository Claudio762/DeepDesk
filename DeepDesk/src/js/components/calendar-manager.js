import {
    changeMonth,
    getMonthKey
} from '../utils/date.js';

import {
    createCalendarContent
} from './calendar.js';

function getCalendarDate(calendar) {
    const [year, month] = calendar.dataset.currentMonth
        .split('-')
        .map(Number);

    return new Date(year, month - 1, 1);
}

function updateCalendar(calendar, date) {
    const events = calendar._calendarEvents || [];

    calendar.dataset.currentMonth = getMonthKey(date);
    calendar.innerHTML = createCalendarContent(date, events);

    calendar.dispatchEvent(
        new CustomEvent('calendar:month-change', {
            bubbles: true,
            detail: {
                month: getMonthKey(date)
            }
        })
    );
}

function handleCalendarClick(event) {
    const calendar = event.target.closest('[data-calendar]');

    if (!calendar) return;

    const previousButton = event.target.closest(
        '[data-calendar-prev]'
    );

    const nextButton = event.target.closest(
        '[data-calendar-next]'
    );

    const todayButton = event.target.closest(
        '[data-calendar-today]'
    );

    const dayButton = event.target.closest(
        '[data-calendar-day]'
    );

    const currentDate = getCalendarDate(calendar);

    if (previousButton) {
        updateCalendar(
            calendar,
            changeMonth(currentDate, -1)
        );

        return;
    }

    if (nextButton) {
        updateCalendar(
            calendar,
            changeMonth(currentDate, 1)
        );

        return;
    }

    if (todayButton) {
        updateCalendar(calendar, new Date());

        return;
    }

    if (dayButton) {
        calendar.dispatchEvent(
            new CustomEvent('calendar:day-select', {
                bubbles: true,
                detail: {
                    date: dayButton.dataset.calendarDay
                }
            })
        );
    }
}
export function initializeCalendarManager() {
    document.addEventListener('click', handleCalendarClick);

    return {
        updateCalendar
    };
}
export { updateCalendar };