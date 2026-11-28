import './styles/variables.css';
import './styles/globals.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/header.css';
import './styles/navigation.css';
import { initializeTheme } from './js/theme.js';
import { initializeApp } from './js/app.js';
initializeTheme();
initializeApp();

async function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) {
        return;
    }

    if (!import.meta.env.PROD) {
        return;
    }
    try {
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log(
            'DeepDesk: Service Worker registrato.',
            registration
        );
    } catch (error) {
        console.error(
            'DeepDesk: errore durante la registrazione del Service Worker.',
            error
        );
    }
}

window.addEventListener('load', registerServiceWorker);
