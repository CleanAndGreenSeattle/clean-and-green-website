/* Seasonal decor. Switches itself by date, every year:
     Christmas  Nov 25 - Dec 25
     Winter     Dec 26 - Mar 19
     otherwise  nothing, the site looks exactly as normal
   Preview any time by adding ?theme=christmas, ?theme=winter or ?theme=off to a page address. */
(function () {
  'use strict';
  var now = new Date();
  var m = now.getMonth(), d = now.getDate(); // 0 = Jan
  var theme = '';
  if ((m === 10 && d >= 25) || (m === 11 && d <= 25)) theme = 'christmas';
  else if (m === 11 || m <= 1 || (m === 2 && d <= 19)) theme = 'winter';
  var preview = /[?&]theme=(christmas|winter|off)\b/.exec(location.search);
  if (preview) theme = preview[1] === 'off' ? '' : preview[1];
  if (!theme) return;

  var winter = theme === 'winter';
  var root = document.documentElement;
  root.classList.add(winter ? 'winter' : 'holiday');

  var FLAKE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 3.5l3 3 3-3M9 20.5l3-3 3 3M3 11l4-1-1-4M21 13l-4 1 1 4M6 18l1-4-4-1M18 6l-1 4 4 1"/></svg>';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    // String of lights under the header
    var bar = document.querySelector('.header-bar');
    if (!winter && bar && !bar.querySelector('.xmas-lights')) {
      var lights = document.createElement('div');
      lights.className = 'xmas-lights';
      lights.setAttribute('aria-hidden', 'true');
      var build = function () {
        lights.innerHTML = '';
        var w = bar.clientWidth || window.innerWidth;
        var gap = w < 640 ? 34 : 44;
        var n = Math.max(6, Math.floor(w / gap));
        // Drooping wire
        var path = 'M0 2';
        for (var i = 0; i < n; i++) {
          var x0 = (i / n) * w, x1 = ((i + 1) / n) * w;
          path += ' Q' + ((x0 + x1) / 2).toFixed(1) + ' 12 ' + x1.toFixed(1) + ' 2';
        }
        lights.innerHTML = '<svg class="wire" viewBox="0 0 ' + w + ' 14" preserveAspectRatio="none"><path d="' + path +
          '" fill="none" stroke="#3d4d41" stroke-width="1.5"/></svg>';
        for (var j = 0; j < n; j++) {
          var b = document.createElement('span');
          b.className = 'bulb c' + ((j % 4) + 1);
          b.style.left = (((j + 0.5) / n) * w - 5).toFixed(1) + 'px';
          b.style.animationDelay = ((j * 0.37) % 2.6).toFixed(2) + 's';
          b.style.transform = 'rotate(' + (j % 2 ? 8 : -8) + 'deg)';
          lights.appendChild(b);
        }
      };
      build();
      bar.appendChild(lights);
      var t;
      window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 150); });
    }

    if (winter && bar) snowLedge(bar);
    if (winter) roadScene();

    // Snow in the hero sections
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      document.querySelectorAll('.hero, .hero-dark').forEach(function (hero) {
        if (hero.querySelector('.xmas-snow')) return;
        var snow = document.createElement('div');
        snow.className = 'xmas-snow';
        snow.setAttribute('aria-hidden', 'true');
        var count = window.innerWidth < 640 ? 14 : 26;
        for (var k = 0; k < count; k++) {
          var f = document.createElement('i');
          var size = 3 + Math.random() * 5;
          f.style.width = f.style.height = size.toFixed(1) + 'px';
          f.style.left = (Math.random() * 100).toFixed(1) + '%';
          f.style.animationDuration = (9 + Math.random() * 10).toFixed(1) + 's';
          f.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
          f.style.opacity = (0.45 + Math.random() * 0.45).toFixed(2);
          if (winter && k % 4 === 0) { // every fourth one is a real snowflake
            f.className = 'flake';
            f.style.width = f.style.height = (13 + Math.random() * 9).toFixed(1) + 'px';
            f.innerHTML = FLAKE;
          }
          snow.appendChild(f);
        }
        hero.insertBefore(snow, hero.firstChild);
      });
    }

    // Footer greeting
    var foot = document.querySelector('.footer-bottom');
    if (foot && !document.querySelector('.xmas-greeting')) {
      var g = document.createElement('p');
      g.className = 'xmas-greeting';
      g.innerHTML = winter
        ? 'Stay warm and cozy, from the Clean &amp; Green family <span>' + FLAKE + '</span>'
        : 'Merry Christmas from the Clean &amp; Green family <span>★</span>';
      foot.parentNode.insertBefore(g, foot);
    }
  });

  // Winter: snow resting along the bottom of the header
  function snowLedge(bar) {
    var ledge = document.createElement('div');
    ledge.className = 'winter-ledge';
    ledge.setAttribute('aria-hidden', 'true');
    var drops = [13, 19, 11, 16, 22, 12, 17];
    function build() {
      var w = bar.clientWidth || window.innerWidth;
      var n = Math.max(6, Math.round(w / 58)), step = w / n;
      var snow = 'M-4 -4V8';
      for (var i = 0; i < n; i++) {
        var x = i * step, y = drops[i % drops.length];
        snow += ' C' + (x + step * 0.12).toFixed(1) + ' ' + y + ' ' + (x + step * 0.88).toFixed(1) + ' ' + y + ' ' + (x + step).toFixed(1) + ' 8';
      }
      snow += 'H' + (w + 4) + 'V-4Z';
      ledge.innerHTML = '<svg width="' + w + '" height="26" viewBox="0 0 ' + w + ' 26">' +
        '<path class="snow" d="' + snow + '"/></svg>';
    }
    build();
    bar.appendChild(ledge);
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 150); });
  }

  // Winter: snowy trees, snowbank, snowman and a dusting on the truck (home page road)
  function roadScene() {
    var scene = document.querySelector('.road-scene');
    if (!scene) return;
    scene.querySelectorAll('.trees svg').forEach(function (t) {
      t.insertAdjacentHTML('beforeend', '<path d="M17 2 23.5 15 20 13 17 17 13.5 13 10.5 15zM12 26H22L26.5 35 21 32 17 36 12 32 7.5 35zM11 44H23L28.5 55 22 51 17 56 11 51 5.5 55z" fill="#fff"/>');
    });
    var bank = document.createElement('div');
    bank.className = 'winter-bank';
    scene.insertBefore(bank, scene.querySelector('.drive'));
    bank.insertAdjacentHTML('afterend',
      '<svg class="winter-snowman" width="66" height="88" viewBox="0 0 66 88">' +
      '<g stroke="#14271B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M16 50 3 40M50 50l13-11" fill="none"/>' +
      '<circle cx="33" cy="66" r="20" fill="#fff"/><circle cx="33" cy="33" r="14" fill="#fff"/>' +
      '<path d="M21 43q12 7 24 0l1 6q-13 7-26 0zM39 48l8 14-7 2-5-14z" fill="#F4BDAB"/>' +
      '<path d="M18 21h30M23 21V6h20v15z" fill="#1F4636"/><path d="M33 34l13 3-13 2z" fill="#A04D3A" stroke-width="2"/></g>' +
      '<g fill="#14271B"><circle cx="28" cy="30" r="2"/><circle cx="38" cy="30" r="2"/><circle cx="33" cy="62" r="2.2"/><circle cx="33" cy="72" r="2.2"/></g></svg>');
    var truck = scene.querySelector('.drive svg');
    if (truck) truck.insertAdjacentHTML('beforeend',
      '<path d="M20 76Q18 64 34 65 48 57 66 63 86 55 104 62 124 56 140 63 160 58 168 74 158 81 146 77 130 83 112 77 94 84 74 78 52 84 40 78 28 82 20 76z' +
      'M182 41Q184 30 200 32 218 25 234 31 252 29 256 41 244 47 230 43 214 48 200 43 190 47 182 41z" fill="#fff" stroke="#14271B" stroke-width="3" stroke-linejoin="round"/>');
  }
})();
