import { getPages } from './pages.js';
import { initializeRouter } from './router.js';
import { initializeModalManager } from './components/modal-manager.js';
import { initializeToastManager } from './components/toast-manager.js';
import { initializeTabsManager } from './components/tabs-manager.js';
import { initializeDropdownManager } from './components/dropdown-manager.js';
import { initializeCalendarManager } from './components/calendar-manager.js';
import { initializePomodoroManager } from './components/pomodoro-manager.js';

function getAppRoot() {

    const app = document.querySelector('#app');

    if (!app) {
        throw new Error('DeepDesk: elemento #app non trovato.');
    }

    return app;

}

function createAppLayout(app) {

    app.innerHTML = `
        <div class="app-shell">

                        <header class="app-header">
                <a class="app-logo" href="#/study-room">
                    DeepDesk
                </a>

                <button
                    class="icon-button theme-toggle"
                    type="button"
                    data-theme-toggle
                    aria-label="Cambia tema chiaro e scuro"
                    title="Cambia tema"
                >
                    <svg
                        class="theme-icon theme-icon-moon"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path
                            d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linejoin="round"
                        />
                    </svg>

                    <svg
                        class="theme-icon theme-icon-sun"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <circle
                            cx="12"
                            cy="12"
                            r="4"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                        />
                        <path
                            d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />
                    </svg>
                </button>
            </header>

            <main class="app-main" id="page-content">
                <!-- Il contenuto delle pagine verrà inserito qui -->
            </main>

            <nav class="bottom-nav" aria-label="Navigazione principale">
                <div class="bottom-nav-list" id="bottom-nav-list">
                    <!-- Le voci di navigazione verranno generate qui -->
                </div>
            </nav>

        </div>
    `;
}

function createNavigation() {
    const navigation = document.querySelector('#bottom-nav-list');
    if (!navigation) {
        throw new Error('DeepDesk: barra di navigazione non trovata.');
    }
    const pages = getPages();

    navigation.innerHTML = pages.map((page) => {
        return `
            <button
                class="bottom-nav-item"
                type="button"
                data-page="${page.id}"
                aria-label="${page.title}"
            >
                <span class="bottom-nav-label">
                    ${page.title}
                </span>
            </button>
        `;
    }).join('');
}

function renderPage(page) {
    const content = document.querySelector('#page-content');
    if (!content) {
        throw new Error('DeepDesk: contenitore della pagina non trovato.');
    }

    content.innerHTML = `
        <div class="page-container" data-current-page="${page.id}">
            ${page.render()}
        </div>
    `;

    updateNavigation(page.id);
}

function updateNavigation(activePageId) {
    const navigationItems = document.querySelectorAll(
        '.bottom-nav-item'
    );

    navigationItems.forEach((item) => {
        const isActive = item.dataset.page === activePageId;
        item.classList.toggle('is-active', isActive);

        if (isActive) {
            item.setAttribute('aria-current', 'page');
        } else {
            item.removeAttribute('aria-current');
        }
    });

}

function handleNavigationClicks(router) {
    const navigation = document.querySelector('#bottom-nav-list');
    navigation.addEventListener('click', (event) => {
        const button = event.target.closest('[data-page]');
        if (!button) {
            return;
        }
        const pageId = button.dataset.page;
        router.navigateTo(pageId);
    });
}

function initializeApp() {
    const app = getAppRoot();
    createAppLayout(app);
    createNavigation();
    const router = initializeRouter((page) => {
        renderPage(page);
    });
    handleNavigationClicks(router);
    initializeModalManager();
    initializeToastManager();
    initializeDropdownManager();
    initializeTabsManager();
    initializeCalendarManager();
    initializePomodoroManager();

    return app;

}

export {
    initializeApp
};
