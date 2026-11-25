import {
    getPageByPath,
    getDefaultPage
} from './pages.js';

function getCurrentPage() {
    const path = window.location.hash.replace('#', '');
    const page = getPageByPath(path);
    return page || getDefaultPage();

}

function navigateTo(pageId) {

    const page = getDefaultPage().id === pageId
        ? getDefaultPage()
        : getPageByPath(`/${pageId}`);

    if (!page) {
        console.warn(`DeepDesk: pagina "${pageId}" non trovata.`);
        return;
    }

    window.location.hash = page.path;

}
function initializeRouter(onRouteChange) {
    if (typeof onRouteChange !== 'function') {
        throw new Error(
            'DeepDesk: initializeRouter richiede una funzione di callback.'
        );
    }
    function handleRouteChange() {

        const page = getCurrentPage();

        onRouteChange(page);

    }
    if (!window.location.hash) {
        window.location.hash = getDefaultPage().path;
    } else {
        handleRouteChange();
    }
    window.addEventListener('hashchange', handleRouteChange);

    return {
        navigateTo,
        getCurrentPage
    };

}

export {
    initializeRouter,
    navigateTo,
    getCurrentPage
};
