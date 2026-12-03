import { createCalendar } from '../components/calendar.js';
import { getEvents } from '../utils/event-store.js';

export function renderCalendarPage() {
    return `
        <section class="page-section calendar-page">
            <div class="page-section-header">
                <div>
                    <h1>Calendario</h1>
                    <p>
                        Organizza le tue giornate e tieni traccia
                        dei tuoi impegni.
                    </p>
                </div>
            </div>

            <div class="calendar-content">
                ${createCalendar({
                    events: getEvents()
                })}
            </div>
        </section>
    `;
}