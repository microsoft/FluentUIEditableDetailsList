import { EscapeCsvCell, ExportToCSVUtil } from './libs/editablegrid/gridexportutil';

const readBlob = (blob : Blob) : Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsText(blob);
});

describe('CSV export', () => {
    it.each([
        ['=1+1', "'=1+1"],
        ['+1+1', "'+1+1"],
        ['-1+1', "'-1+1"],
        ['@SUM(A1:A2)', "'@SUM(A1:A2)"],
        ['  =1+1', "'  =1+1"],
        ['\t=1+1', "'\t=1+1"],
        ['=HYPERLINK("http://evil.example","Click")', '"\'=HYPERLINK(""http://evil.example"",""Click"")"'],
    ])('neutralizes the formula %j', (input, expected) => {
        expect(EscapeCsvCell(input)).toBe(expected);
    });

    it.each([
        [-5, '-5'],
        ['-12.5', '-12.5'],
        ['+3', '+3'],
        ['-1,234.50', '"-1,234.50"'],
        ['-5%', '-5%'],
        ['a=b', 'a=b'],
        ['user@example.com', 'user@example.com'],
        ['say "hi", ok', '"say ""hi"", ok"'],
        [null, ''],
    ])('leaves the ordinary value %j as data', (input, expected) => {
        expect(EscapeCsvCell(input)).toBe(expected);
    });

    it('escapes headers and cells in the downloaded file', async () => {
        const msSaveBlob = jest.fn();
        Object.defineProperty(window.navigator, 'msSaveBlob', { value: msSaveBlob, configurable: true });

        try {
            ExportToCSVUtil([{ Name: 'Ann', '=Total': '=cmd|calc!A1', Balance: -20 }], 'export.csv');

            expect(msSaveBlob).toHaveBeenCalledWith(expect.any(Blob), 'export.csv');
            expect(await readBlob(msSaveBlob.mock.calls[0][0])).toBe("Name,'=Total,Balance\nAnn,'=cmd|calc!A1,-20");
        } finally {
            delete (window.navigator as any).msSaveBlob;
        }
    });
});
