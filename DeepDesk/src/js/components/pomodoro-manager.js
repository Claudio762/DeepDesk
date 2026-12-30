import { showToast } from './toast-manager.js';

const SETTINGS_KEY = 'deepdesk-pomodoro-settings';
const TICK_INTERVAL = 500;
const RING_RADIUS = 52;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const DEFAULT_SETTINGS = {
    focusMinutes: 25,
    breakMinutes: 5
};

const LIMITS = {
    focusMinutes: { min: 5, max: 90, step: 5 },
    breakMinutes: { min: 1, max: 30, step: 1 }
};

const PHASE_LABELS = {
    focus: 'Concentrazione',
    break: 'Pausa'
};

const STEPPER_PREFIX = {
    focusMinutes: 'focus',
    breakMinutes: 'break'
};

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? 'null');

        return Object.fromEntries(
            Object.entries(LIMITS).map(([key, limit]) => {
                const value = Number(saved?.[key]);

                const safeValue = Number.isFinite(value) && value > 0
                    ? value
                    : DEFAULT_SETTINGS[key];

                return [key, clamp(safeValue, limit.min, limit.max)];
            })
        );
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

function saveSettings() {
    try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch {
        // Senza localStorage le impostazioni valgono solo per questa sessione
    }
}

const state = {
    settings: loadSettings(),
    phase: 'focus',
    isRunning: false,
    endsAt: null,
    remainingSeconds: 0,
    completedSessions: 0,
    intervalId: null
};

state.remainingSeconds = getPhaseSeconds('focus');

function getPhaseSeconds(phase) {
    const minutes = phase === 'focus'
        ? state.settings.focusMinutes
        : state.settings.breakMinutes;

    return minutes * 60;
}

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function getRemainingSeconds() {
    return Math.max(0, Math.ceil((state.endsAt - Date.now()) / 1000));
}

function getToggleLabel() {
    if (state.isRunning) return 'Sospendi';

    return state.phase === 'break' ? 'Inizia riposo' : 'Avvia';
}

function getPomodoroViewModel() {
    const total = getPhaseSeconds(state.phase);
    const remaining = state.remainingSeconds;
    const fraction = total > 0 ? remaining / total : 0;
    const { isRunning } = state;

    const durationControl = (key) => {
        const { min, max } = LIMITS[key];
        const value = state.settings[key];

        return {
            value,
            canDecrease: !isRunning && value > min,
            canIncrease: !isRunning && value < max
        };
    };

    return {
        phase: state.phase,
        phaseLabel: PHASE_LABELS[state.phase],
        isRunning,
        time: formatTime(remaining),
        ring: {
            radius: RING_RADIUS,
            circumference: RING_CIRCUMFERENCE,
            offset: RING_CIRCUMFERENCE * (1 - fraction)
        },
        toggleLabel: getToggleLabel(),
        completedSessions: state.completedSessions,
        durations: {
            focusMinutes: durationControl('focusMinutes'),
            breakMinutes: durationControl('breakMinutes')
        }
    };
}

function setText(root, selector, text) {
    const element = root.querySelector(selector);

    if (element) element.textContent = text;
}

function setDisabled(root, selector, disabled) {
    const element = root.querySelector(selector);

    if (element) element.disabled = disabled;
}

function updatePomodoroView() {
    const root = document.querySelector('[data-pomodoro]');

    if (!root) return;

    const model = getPomodoroViewModel();

    root.dataset.phase = model.phase;
    root.dataset.running = String(model.isRunning);

    setText(root, '[data-pomodoro-phase]', model.phaseLabel);
    setText(root, '[data-pomodoro-time]', model.time);
    setText(root, '[data-pomodoro-completed]', String(model.completedSessions));
    setText(root, '[data-pomodoro-action="toggle"]', model.toggleLabel);

    const ring = root.querySelector('[data-pomodoro-ring]');

    if (ring) {
        ring.style.strokeDashoffset = String(model.ring.offset);
    }

    Object.entries(model.durations).forEach(([key, control]) => {
        const prefix = STEPPER_PREFIX[key];

        setText(root, `[data-pomodoro-value="${key}"]`, String(control.value));
        setDisabled(root, `[data-pomodoro-action="${prefix}-down"]`, !control.canDecrease);
        setDisabled(root, `[data-pomodoro-action="${prefix}-up"]`, !control.canIncrease);
    });

    const hint = root.querySelector('[data-pomodoro-hint]');

    if (hint) hint.hidden = !model.isRunning;
}

function tick() {
    if (!state.isRunning) return;

    state.remainingSeconds = getRemainingSeconds();

    if (state.remainingSeconds === 0) {
        completePhase();
        return;
    }

    updatePomodoroView();
}

function startTimer() {
    if (state.isRunning) return;

    state.isRunning = true;
    state.endsAt = Date.now() + state.remainingSeconds * 1000;
    state.intervalId = window.setInterval(tick, TICK_INTERVAL);

    updatePomodoroView();
}

function stopTimer() {
    window.clearInterval(state.intervalId);

    state.intervalId = null;
    state.isRunning = false;
    state.endsAt = null;
}

function pauseTimer() {
    if (!state.isRunning) return;

    state.remainingSeconds = getRemainingSeconds();
    stopTimer();

    updatePomodoroView();
}

function toggleTimer() {
    if (state.isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
}

function resetTimer() {
    stopTimer();

    state.remainingSeconds = getPhaseSeconds(state.phase);

    updatePomodoroView();
}

function completePhase() {
    const finishedPhase = state.phase;

    stopTimer();

    if (finishedPhase === 'focus') {
        state.completedSessions += 1;
        state.phase = 'break';
    } else {
        state.phase = 'focus';
    }

    // Passa alla fase successiva ma non parte da sola: decidi tu quando
    state.remainingSeconds = getPhaseSeconds(state.phase);

    showToast({
        message: finishedPhase === 'focus'
            ? 'Sessione completata! Ora una pausa.'
            : 'Pausa finita. Pronto a concentrarti?',
        type: 'success',
        duration: 4000
    });

    updatePomodoroView();
}

function adjustDuration(key, direction) {
    if (state.isRunning) return;

    const { min, max, step } = LIMITS[key];

    state.settings[key] = clamp(
        state.settings[key] + direction * step,
        min,
        max
    );

    saveSettings();

    // Cambia subito il tempo solo se è la fase in corso
    if (STEPPER_PREFIX[key] === state.phase) {
        state.remainingSeconds = getPhaseSeconds(state.phase);
    }

    updatePomodoroView();
}

const ACTIONS = {
    'toggle': toggleTimer,
    'reset': resetTimer,
    'focus-up': () => adjustDuration('focusMinutes', 1),
    'focus-down': () => adjustDuration('focusMinutes', -1),
    'break-up': () => adjustDuration('breakMinutes', 1),
    'break-down': () => adjustDuration('breakMinutes', -1)
};

function handlePomodoroClick(event) {
    const button = event.target.closest('[data-pomodoro-action]');

    if (!button) return;

    const action = ACTIONS[button.dataset.pomodoroAction];

    if (action) action();
}

function initializePomodoroManager() {
    document.addEventListener('click', handlePomodoroClick);
}

export {
    getPomodoroViewModel,
    initializePomodoroManager
};