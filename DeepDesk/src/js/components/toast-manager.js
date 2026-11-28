import { createToast } from './toast.js';
function getToastContainer() {

    let container = document.querySelector('#toast-container');

    if (!container) {

        container = document.createElement('div');

        container.id = 'toast-container';
        container.className = 'toast-container';

        container.setAttribute('aria-label', 'Notifiche');

        document.body.appendChild(container);

    }

    return container;

}

function showToast({
    message = '',
    type = 'info',
    duration = 3000
} = {}) {

    if (!String(message).trim()) {
        return null;
    }

    const container = getToastContainer();

    const toastElement = document.createElement('div');

    toastElement.innerHTML = createToast({
        message,
        type,
        duration
    });

    const toast = toastElement.firstElementChild;

    container.appendChild(toast);

    const timeout = Number.isFinite(Number(duration))
        ? Math.max(0, Number(duration))
        : 3000;

    window.setTimeout(() => {

        toast.classList.add('is-leaving');

        window.setTimeout(() => {
            toast.remove();
        }, 200);

    }, timeout);

    return toast;

}

function initializeToastManager() {

    getToastContainer();

    return {
        showToast
    };

}

export {
    initializeToastManager,
    showToast
};
