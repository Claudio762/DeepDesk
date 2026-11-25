import { renderStudyRoomPage } from './views/study-room.js';
import { renderPomodoroPage } from './views/pomodoro.js';
import { renderNotesPage } from './views/notes.js';
import { renderCalendarPage } from './views/calendar.js';



const PAGES = [

    {
        id: 'study-room',
        title: 'DeepDesk',
        description: 'Organizza la tua scrivania.',
        path: '/study-room',
        render: renderStudyRoomPage
    },

    {
        id: 'pomodoro',
        title: 'Pomodoro',
        description: 'Organizza il tuo tempo di studio.',
        path: '/pomodoro',
        render: renderPomodoroPage
    },

    {
        id: 'notes',
        title: 'Note',
        description: 'Appunta cose piccole e grandi velocemente.',
        path: '/notes',
        render: renderNotesPage
    },

    {
        id: 'calendar',
        title: 'Calendario',
        description: 'Tieni sotto controllo i tuoi impegni.',
        path: '/calendar',
        render: renderCalendarPage
    }

];

function getPages() {

    return PAGES;

}

function getPageById(id) {

    return PAGES.find((page) => page.id === id) || null;

}

function getPageByPath(path) {

    return PAGES.find((page) => page.path === path) || null;

}

function getDefaultPage() {

    return PAGES[0];

}

export {
    getPages,
    getPageById,
    getPageByPath,
    getDefaultPage
};
