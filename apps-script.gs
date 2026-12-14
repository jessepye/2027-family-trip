/**
 * 2027 family trip survey: saves each submission as a row in this Google Sheet,
 * and serves everyone's picks for the results page people see after they send.
 * Setup steps are in SETUP.md. Paste this whole file into Extensions > Apps Script.
 */
const SHEET_NAME = 'Responses';
// Columns kept off the results page (private notes stay in the Sheet only).
const PRIVATE_COLUMNS = ['Anything else'];

function norm_(s) {
  return String(s || '').toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const answers = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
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

    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  const action = p.action || '';

  if (action === 'results') {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet || sheet.getLastRow() < 2) return json_({ ok: true, people: [] });
    const values = sheet.getDataRange().getValues();
    const headers = values.shift();
    // Keep each person's latest answers (people can go through again).
    const latest = {};
    values.forEach(function (r) {
      const o = {};
      headers.forEach(function (h, i) {
        if (h === 'Submitted at' || PRIVATE_COLUMNS.indexOf(h) !== -1) return;
        o[h] = r[i] instanceof Date ? r[i].toISOString() : r[i];
      });
      const key = norm_(o.name);
      if (key) latest[key] = o;
    });
    return json_({ ok: true, people: Object.keys(latest).map(function (k) { return latest[k]; }) });
  }
  return ContentService.createTextOutput('2027 family trip survey is connected. 👍');
}
