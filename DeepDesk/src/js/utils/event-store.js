const STORAGE_KEY = 'deepdesk-calendar-events';

function readEvents() {
    try {
        const storedEvents = localStorage.getItem(STORAGE_KEY);

        if (!storedEvents) return [];

        const events = JSON.parse(storedEvents);

        return Array.isArray(events) ? events : [];
    } catch (error) {
        console.error('Errore nel recupero degli eventi:', error);
        return [];
    }
}

function saveEvents(events) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
        return true;
    } catch (error) {
        console.error('Errore nel salvataggio degli eventi:', error);
        return false;
    }
}

export function getEvents() {
    return readEvents();
}

export function getEventsByDate(date) {
    return readEvents().filter(
        (event) => event.date === date
    );
}

export function addEvent(event) {
    const events = readEvents();

    const newEvent = {
        id: crypto.randomUUID(),
        title: event.title.trim(),
        description: event.description?.trim() || '',
        date: event.date,
        createdAt: new Date().toISOString()
    };

    if (!newEvent.title || !newEvent.date) {
        return false;
    }

    events.push(newEvent);

    return saveEvents(events);
}

export function deleteEvent(eventId) {
    const events = readEvents();

    const updatedEvents = events.filter(
        (event) => event.id !== eventId
    );

    if (updatedEvents.length === events.length) {
        return false;
    }

    return saveEvents(updatedEvents);
}

export function updateEvent(eventId, updates) {
    const events = readEvents();
    const eventIndex = events.findIndex(
        (event) => event.id === eventId
    );

    if (eventIndex === -1) return false;

    const currentEvent = events[eventIndex];

    const updatedEvent = {
        ...currentEvent,
        title: updates.title?.trim() ?? currentEvent.title,
        description: updates.description?.trim() ?? currentEvent.description,
        date: updates.date ?? currentEvent.date
    };

    if (!updatedEvent.title || !updatedEvent.date) {
        return false;
    }

    events[eventIndex] = updatedEvent;

    return saveEvents(events);
}