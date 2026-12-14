/**
 * 2027 family trip survey: saves each submission as a row in this Google Sheet.
 * Setup steps are in SETUP.md. Paste this whole file into Extensions > Apps Script.
 */
const SHEET_NAME = 'Responses';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const answers = JSON.parse(e.postData.contents);
    const row = Object.assign({ 'Submitted at': new Date() }, answers);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    // Add any new question as a new column, keeping existing columns in place.
    const lastCol = sheet.getLastColumn();
    const headers = lastCol ? sheet.getRange(1, 1, 1, lastCol).getValues()[0] : [];
    Object.keys(row).forEach(function (k) { if (headers.indexOf(k) === -1) headers.push(k); });
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);

    sheet.appendRow(headers.map(function (h) {
      const v = row[h];
      if (v === undefined || v === null) return '';
      if (v instanceof Date) return v;
      return typeof v === 'object' ? JSON.stringify(v) : String(v).slice(0, 5000);
    }));

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('2027 family trip survey is connected. 👍');
}
