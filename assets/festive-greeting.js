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

  // Two swags of string lights meeting at the centre, where the crest ornament hangs.
  function lights() {
    var svg = '<svg class="festive-lights" viewBox="0 0 520 70" aria-hidden="true" focusable="false">';
    var swags = [[-10, 262], [258, 530]];
    var colours = ['c1', 'c2', 'c3'];
    var n = 0;
    swags.forEach(function (s) {
      var x0 = s[0], x1 = s[1], y = 4, sag = 46;
      svg += '<path class="wire" d="M' + x0 + ' ' + y + ' Q' + ((x0 + x1) / 2) + ' ' + (y + sag * 2) + ' ' + x1 + ' ' + y + '"/>';
      for (var i = 1; i <= 6; i++) {
        var t = i / 7;
        var bx = x0 + (x1 - x0) * t;
        var by = y + 4 * sag * t * (1 - t);
        var delay = ((n * 0.37) % 2.6).toFixed(2);
        svg += '<rect class="cap" x="' + (bx - 2.5).toFixed(1) + '" y="' + by.toFixed(1) + '" width="5" height="4" rx="1"/>' +
          '<ellipse class="bulb ' + colours[n % 3] + '" style="animation-delay:-' + delay + 's" cx="' + bx.toFixed(1) +
          '" cy="' + (by + 9).toFixed(1) + '" rx="4" ry="6"/>';
        n++;
      }
    });
    return svg + '</svg>';
  }

  function snow() {
    var html = '<div class="festive-snow" aria-hidden="true">';
    for (var i = 0; i < 26; i++) {
      var size = (2 + Math.random() * 3).toFixed(1);
      html += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + size + 'px;height:' + size + 'px;' +
        'opacity:' + (0.25 + Math.random() * 0.5).toFixed(2) + ';--drift:' + Math.round(Math.random() * 60 - 30) + 'px;' +
        'animation-duration:' + (8 + Math.random() * 8).toFixed(1) + 's;animation-delay:-' + (Math.random() * 16).toFixed(1) + 's"></i>';
    }
    return html + '</div>';
  }

  var dialog = document.createElement('dialog');
  dialog.className = 'festive-dialog';
  dialog.setAttribute('aria-labelledby', 'festive-title');
  dialog.setAttribute('aria-describedby', 'festive-thai festive-english');
  dialog.innerHTML =
    '<div class="festive-card">' +
      snow() +
      lights() +
      '<button class="festive-close" type="button" aria-label="ปิดคำอวยพร / Close greeting">&times;</button>' +
      '<div class="festive-ornament" aria-hidden="true">' +
        '<span class="festive-ornament-cap"></span>' +
        '<span class="festive-ornament-ball"><img src="assets/brand/rb-emblem-white.svg" alt="" width="112" height="112"></span>' +
      '</div>' +
      '<p class="festive-eyebrow">Merry Christmas &middot; Happy 2027</p>' +
      '<h2 class="festive-title" id="festive-title">Season’s Greetings<span>&amp; Happy New Year</span></h2>' +
      '<div class="festive-rule" aria-hidden="true">&#9670;</div>' +
      '<p class="festive-thai" id="festive-thai" lang="th">' +
        '<span class="nw">สุขสันต์เทศกาลแห่งความสุข</span> <span class="nw">และสวัสดีปีใหม่ 2570</span><br>' +
        '<span class="nw">ขอให้ปีใหม่นี้เต็มไปด้วยโอกาสดี ๆ</span> <span class="nw">ความสำเร็จ</span> ' +
        '<span class="nw">และช่วงเวลาที่น่าจดจำ</span></p>' +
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
