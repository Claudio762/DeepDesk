import {
    addEvent,
    getEvents,
    getEventsByDate
} from '../utils/event-store.js';

import {
    changeMonth,
    getMonthKey,
    getDateKey
} from '../utils/date.js';

import { addEvent, getEvents } from '../utils/event-store.js';
import { openModal, closeModal } from './modal-manager.js';
import { showToast } from './toast-manager.js';
import {
    changeMonth,
    getMonthKey
} from '../utils/date.js';

import {
    createCalendarContent,
    createCalendarEvents
} from './calendar.js';

function getCalendarDate(calendar) {
    const [year, month] = calendar.dataset.currentMonth
        .split('-')
        .map(Number);

    return new Date(year, month - 1, 1);
}

function updateCalendar(calendar, date) {
    const events = getEvents();

    calendar.dataset.currentMonth = getMonthKey(date);

    calendar.innerHTML = `
        ${createCalendarContent(date, events)}
        ${createCalendarEvents(
            calendar.dataset.selectedDate || getDateKey(date),
            events
        )}
    `;

    calendar.dispatchEvent(
        new CustomEvent('calendar:month-change', {
            bubbles: true,
            detail: {
                month: getMonthKey(date)
            }
        })
    );
}

function handleDaySelection(event) {
    const dayButton = event.target.closest('[data-calendar-day]');
    if (!dayButton) return;
    const calendar = dayButton.closest('[data-calendar]');
    if (!calendar) return;
    const selectedDate = dayButton.dataset.calendarDay;
    calendar.dataset.selectedDate = selectedDate;

    const [year, month] = selectedDate.split('-').map(Number);
    updateCalendar(
        calendar,
        new Date(year, month - 1, 1)
    );

    const dateInput = document.querySelector(
        '#calendar-event-date'
    );
    if (dateInput) {
        dateInput.value = selectedDate;
    }

    openModal('calendar-event-modal');
}

function handleEventFormSubmit(event) {
    const form = event.target.closest(
        '[data-calendar-event-form]'
    );

    if (!form) return;

    event.preventDefault();

    const formData = new FormData(form);

    const success = addEvent({
        title: formData.get('title'),
        description: formData.get('description'),
        date: formData.get('date')
    });

    if (!success) {
        showToast({
            message: 'Impossibile salvare l’evento.',
            type: 'error'
        });

        return;
    }

    const calendar = document.querySelector('[data-calendar]');

    if (calendar) {
        const selectedDate = formData.get('date');

        calendar.dataset.selectedDate = selectedDate;

        const [year, month] = selectedDate.split('-').map(Number);

        updateCalendar(
            calendar,
            new Date(year, month - 1, 1)
        );
    }

    form.reset();
    closeModal();

    showToast({
        message: 'Evento aggiunto al calendario!',
        type: 'success'
    });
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
    document.addEventListener('click', handleDaySelection);
    document.addEventListener('submit', handleEventFormSubmit);

    return {
        updateCalendar
    };
}