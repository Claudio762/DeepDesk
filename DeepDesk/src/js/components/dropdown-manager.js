function closeDropdown(dropdown) {

    if (!dropdown) {
        return;
    }

    const trigger = dropdown.querySelector('.dropdown-trigger');
    const menu = dropdown.querySelector('.dropdown-menu');

    if (!trigger || !menu) {
        return;
    }

    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');

    dropdown.classList.remove('is-open');

}

function openDropdown(dropdown) {

    const trigger = dropdown.querySelector('.dropdown-trigger');
    const menu = dropdown.querySelector('.dropdown-menu');

    if (!trigger || !menu) {
        return;
    }

    document.querySelectorAll('.dropdown.is-open').forEach((item) => {

        if (item !== dropdown) {
            closeDropdown(item);
        }

    });

    menu.hidden = false;

    trigger.setAttribute('aria-expanded', 'true');

    dropdown.classList.add('is-open');

}

function toggleDropdown(dropdown) {

    const menu = dropdown.querySelector('.dropdown-menu');

    if (!menu) {
        return;
    }

    if (menu.hidden) {
        openDropdown(dropdown);
    } else {
        closeDropdown(dropdown);
    }

}

function handleDropdownClick(event) {

    const trigger = event.target.closest('.dropdown-trigger');

    if (trigger) {

        const dropdown = trigger.closest('.dropdown');

        if (dropdown) {
            toggleDropdown(dropdown);
        }

        return;

    }

    const item = event.target.closest('.dropdown-item');

    if (item) {

        const dropdown = item.closest('.dropdown');

        if (!dropdown) {
            return;
        }

        const value = item.dataset.dropdownValue;
        dropdown.dispatchEvent(
            new CustomEvent('dropdown:select', {
                bubbles: true,
                detail: {
                    value
                }
            })
        );

        closeDropdown(dropdown);

        return;

    }

    document.querySelectorAll('.dropdown.is-open').forEach((dropdown) => {

        if (!dropdown.contains(event.target)) {
            closeDropdown(dropdown);
        }

    });

}

function handleDropdownKeyboard(event) {

    if (event.key !== 'Escape') {
        return;
    }

    const dropdown = event.target.closest('.dropdown');

    if (!dropdown || !dropdown.classList.contains('is-open')) {
        return;
    }

    const trigger = dropdown.querySelector('.dropdown-trigger');

    closeDropdown(dropdown);

    trigger?.focus();

}

function initializeDropdownManager() {

    document.addEventListener('click', handleDropdownClick);
    document.addEventListener('keydown', handleDropdownKeyboard);

    return {
        openDropdown,
        closeDropdown,
        toggleDropdown
    };

}

export {
    initializeDropdownManager,
    openDropdown,
    closeDropdown,
    toggleDropdown
};
