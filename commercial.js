/* Commercial page estimate only. Kept separate from pricing.js (residential). */
(function () {
  'use strict';
  var TIERS = [[2500, 0.33], [2500, 0.31], [2500, 0.29], [Infinity, 0.26]]; // [sq ft in tier, $ per sq ft]
  var FLIGHT = 110;        // first FULL_FLIGHTS flights
  var FLIGHT_EXTRA = 90;   // each flight after that
  var FULL_FLIGHTS = 2;
  var MINIMUM = 350;
  var sqft = document.getElementById('com-sqft');
  var stairs = document.getElementById('com-stairs');
  var out = document.getElementById('com-total');
  function num(el) { return Math.max(0, Math.floor(Number(el.value) || 0)); }
  function update() {
    var left = num(sqft), flights = num(stairs);
    var total = Math.min(flights, FULL_FLIGHTS) * FLIGHT + Math.max(0, flights - FULL_FLIGHTS) * FLIGHT_EXTRA;
    TIERS.forEach(function (t) {
      var n = Math.min(left, t[0]);
      total += n * t[1];
      left -= n;
    });
    if (total > 0) total = Math.max(total, MINIMUM);
    out.textContent = '$' + total.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }
  sqft.addEventListener('input', update);
  stairs.addEventListener('input', update);
})();
