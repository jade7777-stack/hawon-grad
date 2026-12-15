/**
 * 하원초 졸업 메시지 라이브 · 구글 Apps Script
 * 구글 시트 > 확장 프로그램 > Apps Script 에 이 내용을 통째로 붙여 넣고
 * 배포 > 새 배포 > 웹 앱 (실행: 나, 액세스: 모든 사용자) 로 배포하세요.
 *
 * '메시지' 시트에 한 줄씩 쌓입니다.
 * 부적절한 메시지는 D열 '숨김' 체크박스를 체크하면 몇 초 안에 화면에서 사라집니다.
 */
const SHEET_NAME = '메시지';
const MAX_LEN = 60;
const ICON_COUNT = 5;

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(SHEET_NAME);
    s.appendRow(['보낸 시각', '메시지', '아이콘', '숨김', 'id']);
    s.setFrozenRows(1);
    s.setColumnWidth(2, 420);
  }
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const s = sheet_();
  const last = s.getLastRow();
  if (last < 2) return json_({ messages: [] });
  const rows = s.getRange(2, 1, last - 1, 5).getValues();
  const messages = [];
  rows.forEach(function (r, i) {
    if (!r[1] || r[3] === true) return;
    messages.push({ id: String(r[4] || 'row' + (i + 2)), body: String(r[1]).replace(/^'/, ''), icon: Number(r[2]) || 0 });
  });
  return json_({ messages: messages });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad json' }); }
  let body = String(d.body || '').replace(/\s+/g, ' ').trim().slice(0, MAX_LEN);
  if (!body) return json_({ ok: false, error: 'empty' });
  if (/^[=+\-@]/.test(body)) body = "'" + body;          // 수식으로 해석되지 않게
  const icon = Math.max(0, Math.min(ICON_COUNT - 1, Math.floor(Number(d.icon) || 0)));
  const nonce = String(d.nonce || '').slice(0, 64) || Utilities.getUuid();

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = sheet_();
    const last = s.getLastRow();
    if (last >= 2) {                                      // 같은 메시지가 두 번 들어오지 않게
      const from = Math.max(2, last - 100);
      const ids = s.getRange(from, 5, last - from + 1, 1).getValues().map(function (r) { return r[0]; });
      if (ids.indexOf(nonce) !== -1) return json_({ ok: true, duplicate: true });
    }
    s.appendRow([new Date(), body, icon, false, nonce]);
    s.getRange(s.getLastRow(), 4).insertCheckboxes();
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}
