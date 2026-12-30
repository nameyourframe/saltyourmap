/* Gestaltung lesen: Vorlage oder eigene Farben, dazu die Schrift der Überschriften. Text bleibt auf jeder Farbe lesbar. */
(function (W) {
  'use strict';
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, hex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''), mix = (a, b, q) => { a = rgb(a); b = rgb(b); return hex(a.map((v, i) => v + (b[i] - v) * q)); };
  const hell = h => { const c = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }, kontrast = (a, b) => { a = hell(a); b = hell(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
  // d dunkler Grund, a Akzent, t Nebenton, f Schrift, ad Text auf Akzent, da Akzent auf dunklem Grund, dw Text auf dunklem Grund
  const baue = (d, a, t, f) => { let x = 0; while (kontrast(d, '#ffffff') < 7 && x++ < 30) d = mix(d, '#000000', .08); x = 0; while (kontrast(a, d) < 4.6 && x++ < 40) a = mix(a, '#ffffff', .07); t = t || ''; if (t) { x = 0; while (kontrast(t, '#ffffff') < 4.6 && x++ < 30) t = mix(t, '#000000', .07); } return { d, a, t, f, ad: kontrast(d, a) >= 4.5 ? d : '#1b1a1f', hell: mix(a, '#ffffff', .78) }; };
  W.STIL = { mix, kontrast, baue, lies: (stile, wert) => { const id = wert('look'), f = wert('kopfschrift'); if (id === 'eigen') { const d = wert('farbe1') || '#1f3b57', a = wert('farbe2') || '#ffb35c'; return baue(d, a, mix(d, a, .25), f || 'Dela'); } const s = stile[id] || stile.klassik; return baue(s[0], s[1], s[2], f || s[3]); } };
})(typeof window !== 'undefined' ? window : globalThis);
