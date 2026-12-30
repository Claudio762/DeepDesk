import {
    addEvent,
    getEvents,
    updateEvent,
    deleteEvent
} from '../utils/event-store.js';

import {
    changeMonth,
    getMonthKey,
    getDateKey
} from '../utils/date.js';

import {
    openModal,
    closeModal
} from './modal-manager.js';

import { showToast } from './toast-manager.js';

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
                ${createCalendarContent(date, events, calendar.dataset.selectedDate)}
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
}

function openNewEventForm(dateKey) {
    const form = document.querySelector(
        '[data-calendar-event-form]'
    );

    if (!form) return;

    form.reset();
    form.elements.eventId.value = '';
    form.elements.date.value = dateKey;

    form.querySelector('[type="submit"]').textContent =
        'Salva evento';

    openModal('calendar-event-modal');
}

function handleNewEventClick(event) {
    const newButton = event.target.closest('[data-event-new]');

    if (!newButton) return;

    openNewEventForm(newButton.dataset.eventNew);
}

function handleEventEdit(event) {
    const editButton = event.target.closest('[data-event-edit]');

    if (!editButton) return;

    const eventId = editButton.dataset.eventEdit;
    const selectedEvent = getEvents().find(
        (item) => item.id === eventId
    );

    if (!selectedEvent) return;

    const form = document.querySelector(
        '[data-calendar-event-form]'
    );

    if (!form) return;

    form.elements.eventId.value = selectedEvent.id;
    form.elements.title.value = selectedEvent.title;
    form.elements.description.value = selectedEvent.description;
    form.elements.date.value = selectedEvent.date;

    form.querySelector('[type="submit"]').textContent =
        'Salva modifiche';

    openModal('calendar-event-modal');
}

function handleEventDelete(event) {
    const deleteButton = event.target.closest('[data-event-delete]');

    if (!deleteButton) return;

    const eventId = deleteButton.dataset.eventDelete;

    const confirmed = window.confirm(
        'Vuoi davvero eliminare questo evento?'
    );

    if (!confirmed) return;

    const success = deleteEvent(eventId);

    if (!success) {
        showToast({
            message: 'Impossibile eliminare l’evento.',
            type: 'error'
        });

        return;
    }

    const calendar = document.querySelector('[data-calendar]');

    if (calendar) {
        updateCalendar(calendar, getCalendarDate(calendar));
    }

    showToast({
        message: 'Evento eliminato.',
        type: 'success'
    });
}

function handleEventFormSubmit(event) {
    const form = event.target.closest(
        '[data-calendar-event-form]'
    );

    if (!form) return;

    event.preventDefault();

    const formData = new FormData(form);

    const eventData = {
    title: formData.get('title'),
    description: formData.get('description'),
    date: formData.get('date')
    };

    const eventId = formData.get('eventId');

    const success = eventId
    ? updateEvent(eventId, eventData)
    : addEvent(eventData);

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
    form.querySelector('[type="submit"]').textContent =
    'Salva evento';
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
                calendar.dataset.selectedDate = getDateKey(new Date());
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
    document.addEventListener('click', handleEventEdit);
    document.addEventListener('click', handleEventDelete);
    document.addEventListener('submit', handleEventFormSubmit);
    document.addEventListener('click', handleNewEventClick);
    return {
        updateCalendar
    };
}