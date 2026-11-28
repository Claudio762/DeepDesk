import { getPages } from './pages.js';
import { initializeRouter } from './router.js';
import { initializeModalManager } from './components/modal-manager.js';
import { initializeToastManager } from './components/toast-manager.js';
import { initializeTabsManager } from './components/tabs-manager.js';
import { initializeDropdownManager } from './components/dropdown-manager.js';
import { initializeCalendarManager } from './components/calendar-manager.js';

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

    return app;

}

export {
    initializeApp
};
