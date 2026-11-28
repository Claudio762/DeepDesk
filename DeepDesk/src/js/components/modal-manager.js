let activeModal = null;
let previousFocus = null;
function openModal(id) {

    const modal = document.getElementById(id);

    if (!modal) {
        console.warn(`DeepDesk: modal "${id}" non trovato.`);
        return;
    }

    if (activeModal && activeModal !== modal) {
        closeModal();
    }

    if (modal === activeModal) {
        return;
    }

    previousFocus = document.activeElement;
    activeModal = modal;

    modal.hidden = false;

    const focusable = modal.querySelector(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );

    if (focusable) {
        focusable.focus();
    } else {
        modal.setAttribute('tabindex', '-1');
        modal.focus();
    }

}

function closeModal() {

    if (!activeModal) {
        return;
    }

    const modal = activeModal;

    activeModal = null;
    modal.hidden = true;

    if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
    }

    previousFocus = null;

}

function handleModalKeyboard(event) {

    if (!activeModal) {
        return;
    }
    if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
    }

    if (event.key !== 'Tab') {
        return;
    }

    const focusableElements = activeModal.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );

    const elements = Array.from(focusableElements)
        .filter((element) => element.offsetWidth > 0 || element.offsetHeight > 0);

    if (elements.length === 0) {
        event.preventDefault();
        activeModal.focus();
        return;
    }

    const firstElement = elements[0];
    const lastElement = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
    } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
    ) {
        event.preventDefault();
        firstElement.focus();
    }

}

function handleModalClick(event) {

    const closeButton = event.target.closest('[data-modal-close]');
    if (closeButton && activeModal?.contains(closeButton)) {
        closeModal();
    }

}

function initializeModalManager() {

    document.addEventListener('click', handleModalClick);
    document.addEventListener('keydown', handleModalKeyboard);

    return {
        openModal,
        closeModal
    };

}

export {
    initializeModalManager,
    openModal,
    closeModal
};
