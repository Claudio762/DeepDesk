const DEFAULT_THEME = 'system';

function getSystemTheme() {

    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';

}

function applyTheme(theme) {
    const root = document.documentElement;

    const activeTheme = theme === 'system'
        ? getSystemTheme()
        : theme;

    root.setAttribute('data-theme', activeTheme);

    root.style.colorScheme = activeTheme;

}

function initializeTheme() {

    applyTheme(DEFAULT_THEME);

    const systemTheme = window.matchMedia(
        '(prefers-color-scheme: dark)'
    );

    systemTheme.addEventListener('change', () => {
        applyTheme(DEFAULT_THEME);
    });
}

export {
    applyTheme,
    initializeTheme
};