import { createCalendar } from '../components/calendar.js';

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
                ${createCalendar()}
            </div>
        </section>
    `;
}