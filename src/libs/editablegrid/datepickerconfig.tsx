// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { IDatePickerStrings } from "office-ui-fabric-react";

export const DayPickerStrings: IDatePickerStrings = {
    months: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
    ],
    shortMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],

    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],

    shortDays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],

    goToToday: 'Go to today',
    prevMonthAriaLabel: 'Go to previous month',
    nextMonthAriaLabel: 'Go to next month',
    prevYearAriaLabel: 'Go to previous year',
    nextYearAriaLabel: 'Go to next year',
    closeButtonAriaLabel: 'Close date picker',

    isRequiredErrorMessage: 'Field is required.',

    invalidInputErrorMessage: 'Invalid date format.',
};

export function dateToISOLikeButLocal(date: any) {
    const offsetMs = date.getTimezoneOffset() * 60 * 1000;
    const msLocal = date.getTime() - offsetMs;
    const dateLocal = new Date(msLocal);
    const iso = dateLocal.toISOString();
    const isoLocal = iso.slice(0, 10);
    return isoLocal;
}

// Same local, zone-less convention as dateToISOLikeButLocal, with the time: YYYY-MM-DDTHH:mm:ss
export function dateTimeToISOLikeButLocal(date: Date): string {
    const offsetMs = date.getTimezoneOffset() * 60 * 1000;
    return new Date(date.getTime() - offsetMs).toISOString().slice(0, 19);
}

export function formatLocalDateTime(value: any): string | null {
    const date = toValidDate(value);
    return date ? `${date.toDateString()} ${date.toTimeString().slice(0, 8)}` : null;
}

// Returns undefined for empty or unparseable values so pickers show their placeholder instead of 1970 / "Invalid Date".
export function toValidDate(value: any): Date | undefined {
    if (value === null || value === undefined || value === '') {
        return undefined;
    }

    const date = new Date(value);
    return isNaN(date.getTime()) ? undefined : date;
}

// Both helpers return a new Date. Year, month and day are set in one call because setting
// them one at a time overflows into the next month (Jan 31 -> "Feb 31" -> Mar 3).
export function withDatePart(current: any, date: Date): Date {
    const result = toValidDate(current) ?? new Date(date.getTime());
    result.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
    return result;
}

// Only the time of day is taken from `time`: TimePicker may return a Date on the following day.
export function withTimePart(current: any, time: Date): Date {
    const result = toValidDate(current) ?? new Date();
    result.setHours(time.getHours(), time.getMinutes(), time.getSeconds(), time.getMilliseconds());
    return result;
}