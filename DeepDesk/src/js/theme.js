const DEFAULT_THEME = 'system';
const STORAGE_KEY = 'deepdesk-theme';

function getSystemTheme() {

    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';

}

function getSavedTheme() {

    try {
        const savedTheme = localStorage.getItem(STORAGE_KEY);

        return savedTheme === 'light' || savedTheme === 'dark'
            ? savedTheme
            : DEFAULT_THEME;
    } catch {
        return DEFAULT_THEME;
    }

}

function saveTheme(theme) {

    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Senza localStorage la scelta vale solo per questa sessione
    }

}

function applyTheme(theme) {
    const root = document.documentElement;

    const activeTheme = theme === 'system'
        ? getSystemTheme()
        : theme;

    root.setAttribute('data-theme', activeTheme);

    root.style.colorScheme = activeTheme;

}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');

    const nextTheme = currentTheme === 'dark'
        ? 'light'
        : 'dark';

    saveTheme(nextTheme);
    applyTheme(nextTheme);

}

function handleThemeToggleClick(event) {
    if (!event.target.closest('[data-theme-toggle]')) return;

    toggleTheme();

}

function initializeTheme() {

    applyTheme(getSavedTheme());

    const systemTheme = window.matchMedia(
        '(prefers-color-scheme: dark)'
    );

    systemTheme.addEventListener('change', () => {

        // Segue il sistema solo finché l'utente non ha scelto una modalità
        if (getSavedTheme() === DEFAULT_THEME) {
            applyTheme(DEFAULT_THEME);
        }

    });

    document.addEventListener('click', handleThemeToggleClick);

}

export {
    applyTheme,
    initializeTheme
};