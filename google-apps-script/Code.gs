/**
 * CODENAME MONOPOLY: Website leads → Google Sheets
 * ------------------------------------------------------------------
 * SETUP (one time, about 5 minutes):
 *  1. Open the leads spreadsheet (SPREADSHEET_ID below). Leads are written to the
 *     tab named in SHEET_NAME; it is created automatically, with headers, if missing.
 *  2. In that spreadsheet: Extensions → Apps Script. Delete any code, paste this file, Save.
 *  3. NOTIFY_EMAIL below gets an email for every new lead. After changing it,
 *     run testEmail once (to allow sending) and deploy a New version.
 *  4. Click Deploy → New deployment → gear icon → "Web app".
 *       Description: Website leads
 *       Execute as:  Me
 *       Who has access: Anyone
 *     Click Deploy, authorise with your Google account, and copy the "Web app URL"
 *     (it ends with /exec).
 *  5. Paste that URL into src/data/content.ts → leads.endpoint
 *     (or Cloudflare Pages env var PUBLIC_LEADS_ENDPOINT) and redeploy the site.
 *
 * IMPORTANT: after editing this script later, use Deploy → Manage deployments →
 * Edit (pencil) → Version: "New version" → Deploy, so the SAME /exec URL keeps working.
 */

// Leads spreadsheet: https://docs.google.com/spreadsheets/d/1cTAhz0BdjqiWvhWjBf6WPYX04TFIwFVBNWPE5-BYZsM/edit
var SPREADSHEET_ID = '1cTAhz0BdjqiWvhWjBf6WPYX04TFIwFVBNWPE5-BYZsM';
var SHEET_NAME = 'Codename Monopoly';
var NOTIFY_EMAIL = 'brillsworth@gmail.com'; // every new lead is emailed here ('' = no emails; separate several with commas)

var COLUMNS = [
  'Timestamp', 'Name', 'Phone', 'Email', 'Interest', 'Budget', 'Message',
  'Source', 'Page', 'Referrer',
  'UTM Source', 'UTM Medium', 'UTM Campaign', 'UTM Term', 'UTM Content',
  'GCLID', 'FBCLID', 'Consent', 'Client Time'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    var p = (e && e.parameter) || {};

    // Basic spam guard: honeypot field + required phone
    if (p.website) return json_({ ok: true });
    var phone = clean_(p.phone).replace(/[^\d+]/g, '');
    if (!phone || phone.replace(/\D/g, '').length < 10) return json_({ ok: false, error: 'invalid phone' });

    var sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      clean_(p.name),
      "'" + phone, // leading ' keeps the number as text in Sheets
      clean_(p.email),
      clean_(p.interest),
      clean_(p.budget),
      clean_(p.message),
      clean_(p.source),
      clean_(p.page),
      clean_(p.referrer),
      clean_(p.utm_source),
      clean_(p.utm_medium),
      clean_(p.utm_campaign),
      clean_(p.utm_term),
      clean_(p.utm_content),
      clean_(p.gclid),
      clean_(p.fbclid),
      clean_(p.consent),
      clean_(p.submitted_at)
    ]);

    if (NOTIFY_EMAIL) {
      try { sendLeadEmail_(p, phone); } catch (mailErr) { console.error('Lead email failed: ' + mailErr); }
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Emails one lead to NOTIFY_EMAIL. The lead is already saved in the sheet, so a mail
// problem never loses it.
function sendLeadEmail_(p, phone) {
  var mail = {
    to: NOTIFY_EMAIL,
    subject: 'New Monopoly lead: ' + clean_(p.name) + ' (' + phone + ')',
    body:
      'Name: ' + clean_(p.name) + '\n' +
      'Phone: ' + phone + '\n' +
      'Email: ' + clean_(p.email) + '\n' +
      'Interest: ' + clean_(p.interest) + '\n' +
      'Budget: ' + clean_(p.budget) + '\n' +
      'Message: ' + clean_(p.message) + '\n' +
      'Source: ' + clean_(p.source) + '\n' +
      'Campaign: ' + clean_(p.utm_source) + ' / ' + clean_(p.utm_medium) + ' / ' + clean_(p.utm_campaign) + '\n' +
      'Page: ' + clean_(p.page) + '\n\n' +
      'All leads: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID + '/edit'
  };
  if (clean_(p.email)) mail.replyTo = clean_(p.email); // "Reply" goes straight to the visitor
  MailApp.sendEmail(mail);
}

// Run this once from the Apps Script editor (select testEmail ▸ Run) to allow the
// script to send email and to check that the alert arrives. It does not add a sheet row.
function testEmail() {
  sendLeadEmail_({ name: 'Test lead', email: '', interest: 'Office Space', source: 'Test from Apps Script editor' }, '+910000000000');
}

// Visiting the /exec URL in a browser shows this (handy to test the deployment).
function doGet() {
  return json_({ ok: true, message: 'Monopoly leads endpoint is live.' });
}

function getSheet_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#f3e9d7');
  }
  return sheet;
}

// Trim, cap length, and neutralise spreadsheet formula injection (=, +, -, @).
function clean_(v) {
  var s = String(v == null ? '' : v).trim().slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
