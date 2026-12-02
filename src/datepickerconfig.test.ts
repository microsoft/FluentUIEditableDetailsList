import { dateTimeToISOLikeButLocal, formatLocalDateTime, toValidDate, withDatePart, withTimePart } from './libs/editablegrid/datepickerconfig';

describe('DateTime edit control date helpers', () => {
    it('changes the date without rolling into the next month', () => {
        const current = new Date(2010, 0, 31, 14, 57, 11);

        const result = withDatePart(current, new Date(2010, 1, 15));

        expect(result).toEqual(new Date(2010, 1, 15, 14, 57, 11));
        expect(current).toEqual(new Date(2010, 0, 31, 14, 57, 11));
    });

    it('takes only the time of day from the picked time', () => {
        const result = withTimePart('2010-10-10T14:57:11', new Date(2026, 11, 3, 9, 30, 15));

        expect(result).toEqual(new Date(2010, 9, 10, 9, 30, 15));
    });

    it('treats empty and unparseable values as no date', () => {
        expect(toValidDate('')).toBeUndefined();
        expect(toValidDate(null)).toBeUndefined();
        expect(toValidDate('not a date')).toBeUndefined();
        expect(formatLocalDateTime('')).toBeNull();
    });

    it('stores and displays the same local time', () => {
        const stored = dateTimeToISOLikeButLocal(new Date(2026, 11, 25, 23, 45, 1));

        expect(stored).toBe('2026-12-25T23:45:01');
        expect(formatLocalDateTime(stored)).toBe('Fri Dec 25 2026 23:45:01');
    });
});
