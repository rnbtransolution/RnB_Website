(function () {
  'use strict';

  // Bangkok dates: 20 December 2026 through the end of 1 January 2027.
  var startsAt = Date.parse('2026-12-20T00:00:00+07:00');
  var endsAt = Date.parse('2027-01-02T00:00:00+07:00');
  var now = Date.now();
  if (now < startsAt || now >= endsAt) return;

  var storageKey = 'rnb-festive-greeting-2026';
  try {
    if (sessionStorage.getItem(storageKey)) return;
  } catch (error) {
    // Private browsing may prevent session storage; the greeting can still open.
  }

  var dialog = document.createElement('dialog');
  dialog.className = 'festive-dialog';
  dialog.setAttribute('aria-labelledby', 'festive-title');
  dialog.setAttribute('aria-describedby', 'festive-thai festive-english');
  dialog.innerHTML =
    '<div class="festive-card">' +
      '<button class="festive-close" type="button" aria-label="ปิดคำอวยพร / Close greeting">&times;</button>' +
      '<img class="festive-mark" src="assets/brand/rb-mark-white.svg" alt="" width="64" height="64">' +
      '<p class="festive-eyebrow">A season to celebrate</p>' +
      '<h2 class="festive-title" id="festive-title">Season’s Greetings<span>&amp; Happy New Year</span></h2>' +
      '<div class="festive-rule" aria-hidden="true"></div>' +
      '<p class="festive-thai" id="festive-thai" lang="th">สุขสันต์เทศกาลแห่งความสุขและสวัสดีปีใหม่<br>ขอให้ปีใหม่นี้เต็มไปด้วยโอกาสดี ๆ ความสำเร็จ และช่วงเวลาที่น่าจดจำ</p>' +
      '<p class="festive-english" id="festive-english" lang="en">Wishing you a joyful festive season and a New Year filled with new opportunities, success, and memorable moments.</p>' +
      '<p class="festive-signature">With warm wishes from R&amp;B Transolution</p>' +
      '<button class="festive-action" type="button">ขอบคุณ / Thank you</button>' +
    '</div>';

  function dismiss() {
    dialog.close();
  }

  dialog.querySelector('.festive-close').addEventListener('click', dismiss);
  dialog.querySelector('.festive-action').addEventListener('click', dismiss);
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dismiss();
  });
  dialog.addEventListener('close', function () {
    try { sessionStorage.setItem(storageKey, 'dismissed'); } catch (error) {}
    dialog.remove();
  });

  document.body.appendChild(dialog);
  dialog.showModal();
  dialog.querySelector('.festive-close').focus();
})();
