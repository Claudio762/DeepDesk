import { getPomodoroViewModel } from '../components/pomodoro-manager.js';

function createDurationControl({ title, prefix, key, control }) {
    return `
        <div class="pomodoro-duration">
            <p class="pomodoro-duration-title">${title}</p>

            <div class="pomodoro-stepper">
                <button
                    class="pomodoro-step-button"
                    type="button"
                    data-pomodoro-action="${prefix}-down"
                    aria-label="Diminuisci ${title.toLowerCase()}"
                    ${control.canDecrease ? '' : 'disabled'}
                >
                    −
                </button>

                <p class="pomodoro-duration-value">
                    <span data-pomodoro-value="${key}">${control.value}</span>
                    <span class="pomodoro-duration-unit">min</span>
                </p>

                <button
                    class="pomodoro-step-button"
                    type="button"
                    data-pomodoro-action="${prefix}-up"
                    aria-label="Aumenta ${title.toLowerCase()}"
                    ${control.canIncrease ? '' : 'disabled'}
                >
                    +
                </button>
            </div>
        </div>
    `;
}

export function renderPomodoroPage() {

    const model = getPomodoroViewModel();
    const { ring } = model;

    return `
        <section class="page-section pomodoro-page">

            <header class="page-header">
                <h1>Pomodoro</h1>
                <p>
                    Concentrati, poi fai una pausa.
                </p>
            </header>

            <div
                class="pomodoro-content"
                data-pomodoro
                data-phase="${model.phase}"
                data-running="${model.isRunning}"
            >

                <div class="pomodoro-timer">
                    <svg
                        class="pomodoro-ring"
                        viewBox="0 0 120 120"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <circle
                            class="pomodoro-ring-track"
                            cx="60"
                            cy="60"
                            r="${ring.radius}"
                        ></circle>
                        <circle
                            class="pomodoro-ring-progress"
                            data-pomodoro-ring
                            cx="60"
                            cy="60"
                            r="${ring.radius}"
                            stroke-dasharray="${ring.circumference}"
                            style="stroke-dashoffset: ${ring.offset};"
                        ></circle>
                    </svg>

                    <div class="pomodoro-display">
                        <p class="pomodoro-phase" data-pomodoro-phase>
                            ${model.phaseLabel}
                        </p>
                        <p class="pomodoro-time" data-pomodoro-time>
                            ${model.time}
                        </p>
                    </div>
                </div>

                <div class="pomodoro-controls">
                    <button
                        class="button button-primary"
                        type="button"
                        data-pomodoro-action="toggle"
                    >
                        ${model.toggleLabel}
                    </button>

                    <button
                        class="button button-ghost"
                        type="button"
                        data-pomodoro-action="reset"
                    >
                        Reimposta
                    </button>
                </div>

                <div class="pomodoro-settings">
                    ${createDurationControl({
                        title: 'Concentrazione',
                        prefix: 'focus',
                        key: 'focusMinutes',
                        control: model.durations.focusMinutes
                    })}

                    ${createDurationControl({
                        title: 'Pausa',
                        prefix: 'break',
                        key: 'breakMinutes',
                        control: model.durations.breakMinutes
                    })}
                </div>

                <p
                    class="pomodoro-hint"
                    data-pomodoro-hint
                    ${model.isRunning ? '' : 'hidden'}
                >
                    Sospendi il timer per cambiare i tempi.
                </p>

                <p class="pomodoro-completed">
                    Sessioni completate:
                    <span data-pomodoro-completed>${model.completedSessions}</span>
                </p>

            </div>

        </section>
    `;
}