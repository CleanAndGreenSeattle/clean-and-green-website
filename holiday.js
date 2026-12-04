/* Holiday decor (Christmas 2026). Runs Nov 25 – Jan 6 each year, then switches itself off. */
(function () {
  'use strict';
  var now = new Date();
  var m = now.getMonth(), d = now.getDate(); // 0 = Jan
  var inSeason = (m === 10 && d >= 25) || m === 11 || (m === 0 && d <= 6);
  if (!inSeason && !/[?&]holiday=1/.test(location.search)) return;

  var root = document.documentElement;
  root.classList.add('holiday');

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    // String of lights under the header
    var bar = document.querySelector('.header-bar');
    if (bar && !bar.querySelector('.xmas-lights')) {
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
      g.innerHTML = 'Merry Christmas from the Clean &amp; Green family <span>★</span>';
      foot.parentNode.insertBefore(g, foot);
    }
  });
})();
