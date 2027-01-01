/**
 * Receives feedback and exercise reports from the app and appends them to the
 * `reports` tab of the content Google Sheet.
 *
 * Setup (once):
 * 1. Open the Google Sheet > Extensions > Apps Script, paste this file, save.
 * 2. Deploy > New deployment > type "Web app":
 *    Execute as: Me. Who has access: Anyone.
 * 3. Copy the web app URL (https://script.google.com/macros/s/.../exec) and set it in Vercel as
 *    EXPO_PUBLIC_FEEDBACK_URL, then redeploy.
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('reports');
  var d = JSON.parse(e.postData.contents);
  var c = d.context || {};
  sheet.appendRow([
    d.created_at || new Date().toISOString(),
    d.kind || 'feedback',
    d.screen || '',
    d.rating || '',
    String(d.text || '').slice(0, 2000),
    c.lesson || '',
    c.kind || '',
    c.ref || c.prompt || c.audio || c.sentence || '',
    c.answer || '',
    c.answered || '',
    d.lang || '',
    d.user_id || '',
    'new',
  ]);
  return ContentService.createTextOutput('ok');
}
