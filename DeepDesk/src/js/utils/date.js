export function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

export function getMonthKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');

    return `${year}-${month}`;
}

export function formatMonth(date) {
    return new Intl.DateTimeFormat('it-IT', {
        month: 'long',
        year: 'numeric'
    }).format(date);
}

export function getCalendarDays(date) {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;

    const startDate = new Date(year, month, 1 - startOffset);

    return Array.from({ length: 42 }, (_, index) => {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + index);

        return {
            date: currentDate,
            day: currentDate.getDate(),
            isCurrentMonth: currentDate.getMonth() === month,
            isToday: getDateKey(currentDate) === getDateKey(new Date()),
            key: getDateKey(currentDate)
        };
    });
}

export function changeMonth(date, amount) {
    return new Date(
        date.getFullYear(),
        date.getMonth() + amount,
        1
    );
}