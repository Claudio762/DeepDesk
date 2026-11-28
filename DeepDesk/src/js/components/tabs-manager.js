function getTabs(dropdown) {
    return Array.from(dropdown.querySelectorAll('[data-tab]'));
}

function getTabPanels(container) {
    return Array.from(container.querySelectorAll('[data-tab-panel]'));
}

function activateTab(container, selectedTab) {
    const tabs = getTabs(container);
    const panels = getTabPanels(container);
    const selectedValue = selectedTab.dataset.tab;

    tabs.forEach((tab) => {
        const isActive = tab === selectedTab;

        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    panels.forEach((panel) => {
        const isActive = panel.dataset.tabPanel === selectedValue;

        panel.hidden = !isActive;
        panel.classList.toggle('is-active', isActive);
    });

    container.dispatchEvent(
        new CustomEvent('tabs:change', {
            bubbles: true,
            detail: {
                value: selectedValue
            }
        })
    );
}

function handleTabsClick(event) {
    const selectedTab = event.target.closest('[data-tab]');

    if (!selectedTab) return;

    const container = selectedTab.closest('.tabs');

    if (!container) return;

    activateTab(container, selectedTab);
}

function handleTabsKeyboard(event) {
    const currentTab = event.target.closest('[data-tab]');

    if (!currentTab) return;

    const container = currentTab.closest('.tabs');

    if (!container) return;

    const tabs = getTabs(container);
    const currentIndex = tabs.indexOf(currentTab);

    if (currentIndex === -1) return;

    let nextIndex = currentIndex;

    switch (event.key) {
        case 'ArrowRight':
            nextIndex = (currentIndex + 1) % tabs.length;
            break;

        case 'ArrowLeft':
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
            break;

        case 'Home':
            nextIndex = 0;
            break;

        case 'End':
            nextIndex = tabs.length - 1;
            break;

        default:
            return;
    }

    event.preventDefault();

    const nextTab = tabs[nextIndex];

    activateTab(container, nextTab);
    nextTab.focus();
}

export function initializeTabsManager() {
    document.addEventListener('click', handleTabsClick);
    document.addEventListener('keydown', handleTabsKeyboard);

    return {
        activateTab
    };
}
export { activateTab };