/* Soft Bow Planner: simple password screen.
   A front door only: it stops casual forwarding of the link. It is not strong security. */
(function () {
  var C = window.BLOOM_GATE;
  if (!C || !C.hash) return;                       // no password set: app opens normally
  var KEY = 'bloom.gate.' + C.hash.slice(0, 16);   // changing the password changes the key, so everyone is asked again
  try { if (localStorage.getItem(KEY) === '1') return; } catch (e) { }

  var st = document.createElement('style');
  st.id = 'gatecss';
  st.textContent = 'body>*:not(#gate){visibility:hidden!important}';
  document.head.appendChild(st);

  function hex(b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function derive(pw) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(pw.normalize('NFKC')), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(C.salt), iterations: C.iter, hash: 'SHA-256' }, k, 256); })
      .then(hex);
  }
  window.__bloomDerive = derive;

  function open() {
    var g = document.createElement('div');
    g.id = 'gate';
    g.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#F6F5EF;display:flex;align-items:center;justify-content:center;padding:20px;font-family:"DM Sans",system-ui,sans-serif;color:#452829';
    g.innerHTML =
      '<form id="gf" style="background:#FBFAF6;border:2px solid #452829;border-radius:16px;padding:22px;width:100%;max-width:380px;text-align:center">' +
      '<img alt="" width="72" height="72" style="border-radius:16px;display:block;margin:0 auto" src="data:image/png;base64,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">' +
      '<h1 style="font:900 26px \'League Spartan\',sans-serif;text-transform:uppercase;color:#452829;margin:10px 0 4px">Soft Bow Planner</h1>' +
      '<p style="margin:0 0 16px;color:#7A6866">Enter your password to open the planner.</p>' +
      '<input id="gp" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Password" style="width:100%;font:inherit;font-size:16px;border:1.5px solid #D6CAB6;border-radius:10px;padding:12px;background:#fff;color:#452829;margin-bottom:8px">' +
      '<p id="gm" style="min-height:20px;margin:0 0 8px;font-size:13px;color:#452829"></p>' +
      '<button id="gb" style="width:100%;min-height:46px;border:0;border-radius:999px;background:#452829;color:#fff;font:700 16px inherit;font-family:inherit;cursor:pointer">Open</button>' +
      '<p style="margin:14px 0 0;font-size:12px;color:#7A6866">Your planner is saved only on this device.</p></form>';
    document.body.appendChild(g);
    var f = g.querySelector('#gf'), inp = g.querySelector('#gp'), msg = g.querySelector('#gm'), btn = g.querySelector('#gb'), fails = 0;
    if (!window.crypto || !crypto.subtle) { msg.textContent = 'This page needs a secure (https) connection to check the password.'; btn.disabled = true; return; }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btn.disabled || !inp.value) return;
      btn.disabled = true; msg.textContent = 'Checking…';
      derive(inp.value).then(function (h) {
        if (h === C.hash) {
          try { localStorage.setItem(KEY, '1'); } catch (e) { }
          var s = document.getElementById('gatecss'); if (s) s.remove();
          g.remove();
          window.dispatchEvent(new Event('resize'));
          return;
        }
        fails++;
        var wait = fails < 3 ? 0 : Math.min(30, 3 * (fails - 2));
        msg.textContent = 'That password is not right.' + (wait ? ' Try again in ' + wait + 's.' : '');
        inp.select();
        setTimeout(function () { btn.disabled = false; }, wait * 1000);
      }).catch(function () { msg.textContent = 'Could not check the password. Please try again.'; btn.disabled = false; });
    });
    inp.focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open); else open();
})();
