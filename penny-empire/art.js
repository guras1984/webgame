/** Original comic inventory artwork. Every illustration is code-native SVG. */
const C = { ink: '#30332d', gold: '#f3bd45', goldLight: '#ffe08b', teal: '#75b8a0', tealDark: '#388b7d', mint: '#d6e8c7', coral: '#e99c7f', coralDark: '#c97763', cream: '#fff2cf', cardboard: '#c69960', cardboardLight: '#e4bc80', blue: '#9dc6cc', purple: '#aaa2c5', gray: '#bbc3b3', white: '#fffaf0' };
const path = (d, fill = 'none', stroke = C.ink, width = 3, extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const rect = (x, y, w, h, fill, r = 3, stroke = C.ink, width = 3, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const ellipse = (x, y, rx, ry, fill, stroke = C.ink, width = 3, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const circle = (x, y, r, fill, stroke = C.ink, width = 3, extra = '') => ellipse(x, y, r, r, fill, stroke, width, extra);
const poly = (points, fill, stroke = C.ink, width = 3) => `<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const line = (d, color = C.ink, width = 3) => path(d, 'none', color, width);
const shadow = (x = 80, y = 100, rx = 62) => ellipse(x, y, rx, 7, C.ink, 'none', 0, 'opacity=".12"');
const spark = (x, y, r = 7, fill = C.gold) => path(`M${x} ${y-r}q${r*.15} ${r*.85} ${r} ${r}q${-r*.85} ${r*.15} ${-r} ${r}q${-r*.15} ${-r*.85} ${-r} ${-r}q${r*.85} ${-r*.15} ${r} ${-r}Z`, fill, C.ink, 1.7);
const coin = (x, y, r = 10) => `<g transform="translate(${x} ${y}) scale(${r/10})">${circle(0, 0, 10, C.gold)}${circle(0, 0, 6.8, 'none', '#c38b30', 1.5)}${line('M-4-4-2 4 0-2 2 4 4-4M-5-1H5M-5 2H5', C.ink, 1.4)}</g>`;
const pane = (x, y, w = 13, h = 15, fill = C.cream) => rect(x, y, w, h, fill, 1, C.ink, 2) + line(`M${x+w/2} ${y}v${h}`, C.ink, 1.5);
const panes = (x, y, cols, rows, spacingX = 21, spacingY = 22, fill = C.cream) => Array.from({ length: rows }, (_, row) => Array.from({ length: cols }, (_, col) => pane(x+col*spacingX, y+row*spacingY, 12, 14, fill)).join('')).join('');
const crown = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${poly('-15,7 -19,-12 -7,-4 0,-16 8,-4 20,-12 16,7', C.gold)}${rect(-15, 5, 31, 7, C.goldLight, 1, C.ink, 2)}</g>`;
const box = (x, y, w = 24, h = 22) => rect(x, y, w, h, C.cardboard, 1, C.ink, 2.4) + poly(`${x},${y} ${x+7},${y-5} ${x+w+7},${y-5} ${x+w},${y}`, C.cardboardLight, C.ink, 2.2) + poly(`${x+w},${y} ${x+w+7},${y-5} ${x+w+7},${y+h-5} ${x+w},${y+h}`, '#ad7d51', C.ink, 2.2) + rect(x+w*.42, y, w*.18, h, '#ebcc9c', 0, 'none');
const plant = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${line('M0 0V-20', '#6a8160', 3)}${ellipse(-7, -18, 8, 5, C.teal, C.ink, 2)}${ellipse(7, -25, 8, 5, C.teal, C.ink, 2)}${poly('-11,-3 11,-3 8,10 -8,10', C.coral, C.ink, 2)}</g>`;
const awning = (x, y, w = 84, fill = C.coral) => poly(`${x+7},${y} ${x+w-7},${y} ${x+w},${y+17} ${x},${y+17}`, fill) + path(`M${x} ${y+17}v6q7 7 14 0q7 7 14 0q7 7 14 0q7 7 14 0q7 7 14 0q7 7 ${w-70} 0v-6`, C.cream, C.ink, 2.4);

function cart() {
  return shadow()+line('M12 89h126l6-37h10', C.ink, 4)+circle(37, 96, 8, C.gray)+circle(119, 96, 8, C.gray)
    +poly('36,34 69,14 105,34', C.cardboardLight)+rect(36, 33, 69, 50, C.cardboard, 2)+rect(62, 55, 21, 28, '#886c4d', 1)
    +pane(42, 43, 14, 17, C.cream)+pane(86, 43, 13, 17, C.cream)+rect(67, 20, 6, 19, '#eed2a5', 0, 'none')
    +line('M36 43l14-9m55 9L92 34', '#956d44', 2)+box(111, 65, 22, 19)+plant(21, 71, .65)+spark(119, 24, 7);
}
function container() {
  return shadow()+rect(18, 45, 122, 48, C.teal, 4)+poly('18,45 29,36 145,36 140,45', '#a7cfab')
    +poly('140,45 145,36 145,84 140,93', C.tealDark)+line('M29 51v33m10-33v33m10-33v33m10-33v33m10-33v33', '#438b7a', 2)
    +rect(82, 50, 24, 38, '#a8c5a1', 1, C.ink, 2)+rect(106, 50, 25, 38, '#a8c5a1', 1, C.ink, 2)
    +line('M101 58v24m10-24v24', C.ink, 2)+circle(98, 70, 1.8, C.gold, 'none')+circle(114, 70, 1.8, C.gold, 'none')
    +line('M35 36V9', C.ink, 3)+poly('36,10 65,14 60,26 36,24', C.coral)+box(12, 72, 21, 22)+spark(119, 18, 6);
}
function basement() {
  return shadow()+rect(24, 38, 111, 56, C.coral, 3)+line('M26 54h107M26 71h107M40 39v15m25 0v17m28-32v15m25 0v17M42 71v21m52-21v21', '#b87460', 2)
    +rect(52, 54, 56, 30, C.ink, 2)+rect(57, 59, 46, 20, '#f8d98c', 1, C.ink, 2)+line('M72 59v20m16-20v20', C.ink, 2)
    +poly('10,31 145,31 145,48 10,48', C.mint)+line('M10 48h135', C.ink, 3)+path('M17 75h12v9h12v10h14', 'none', C.ink, 3)
    +plant(124, 23, .75)+path('M41 8q-7 6 0 11q7-5 0-11Z', '#a8d5db', C.ink, 1.8)+spark(113, 62, 5, C.cream);
}
function rooftop() {
  return shadow()+rect(22, 58, 116, 40, C.coral, 2)+panes(34, 70, 4, 1, 24)+rect(15, 51, 130, 10, C.cream, 2)
    +rect(39, 24, 49, 27, C.teal, 2)+poly('33,25 59,12 94,25', C.tealDark)+pane(48, 31, 16, 16, C.goldLight)+rect(70, 31, 11, 20, C.cream, 1, C.ink, 2)
    +rect(109, 17, 23, 26, C.blue, 3)+ellipse(120.5, 18, 11.5, 5, '#d8e8d9')+line('M112 43v8m17-8v8', C.ink, 3)
    +line('M88 34h20M91 34v13m6-13v13m6-13v13', C.ink, 1.8)+plant(28, 42, .65)+spark(101, 7, 4);
}
function building() {
  return shadow()+poly('105,17 123,29 123,96 105,96', '#c59851')+rect(36, 17, 70, 79, C.goldLight, 2)
    +rect(29, 12, 85, 10, C.gold, 2)+rect(45, 4, 53, 9, C.coral, 2)+panes(44, 29, 3, 2, 20, 22, C.blue)
    +rect(59, 75, 25, 21, C.tealDark, 2, C.ink, 2)+line('M71 75v21', C.ink, 2)
    +line('M113 39v8m0 10v8m0 10v8', '#f1c577', 3)+plant(23, 86, .8)+plant(138, 87, .8)+crown(72, 10, .36);
}
function tower() {
  return shadow(80, 102, 67)+ellipse(80, 98, 70, 10, '#d4d5c1', C.ink, 2)+ellipse(24, 97, 8, 3, '#a9b2a5', 'none')
    +rect(53, 17, 55, 80, C.blue, 21)+ellipse(80.5, 18, 27.5, 12, C.purple)+line('M81 5V-1', C.ink, 2)+circle(81, 3, 3, C.coral, C.ink, 1.5)
    +circle(80, 38, 11, C.goldLight)+circle(80, 66, 11, C.cream)+rect(70, 85, 21, 12, C.tealDark, 5, C.ink, 2)
    +path('M53 50H40l-6 24h19M108 50h13l6 24h-19', C.coral, C.ink, 2.4)+line('M44 88v-8m-4 4h8', C.ink, 2)
    +poly('128,69 125,48 145,55 128,59', C.gold)+line('M125 48v45', C.ink, 2)+spark(25, 23, 7, C.cream)+spark(131, 17, 5, C.gold);
}
function ramen() {
  return shadow()+rect(36, 49, 91, 45, C.cardboardLight, 2)+rect(45, 62, 48, 24, C.cream, 2, C.ink, 2)+rect(101, 62, 17, 32, C.tealDark, 1, C.ink, 2)
    +awning(29, 36, 105, C.coral)+path('M59 20q20 29 40 0Z', C.cream)+ellipse(79, 20, 20, 5, C.goldLight, C.ink, 2)
    +path('M68 19q-4-5 2-9m9 8q-5-7 2-11m9 11q-4-4 1-8', 'none', '#c28451', 2)
    +line('M88 14 103 2m-9 16 15-12', C.ink, 2)+box(15, 76, 19, 17)+ellipse(67, 75, 14, 4, C.coral, C.ink, 2)+spark(138, 22, 6);
}
function laundry() {
  return shadow()+rect(42, 18, 77, 80, C.cream, 7)+rect(48, 24, 65, 13, C.teal, 3, C.ink, 2)
    +circle(81, 66, 24, C.gray)+circle(81, 66, 18, C.blue, C.ink, 2)+path('M65 66q8-12 16 0t16 0v9q-16 15-32 0Z', '#ddeddf', C.ink, 1.7)
    +rect(52, 27, 18, 6, C.goldLight, 1, C.ink, 1.5)+circle(100, 30, 3, C.coral, C.ink, 1.5)
    +ellipse(25, 91, 16, 5, '#c59862', C.ink, 2)+rect(11, 69, 27, 20, C.cardboardLight, 4, C.ink, 2)+path('M14 69q0-12 11-12t11 12', 'none', C.ink, 2)
    +circle(128, 52, 9, C.cream, '#82b4b4', 2)+circle(140, 35, 5, C.cream, '#82b4b4', 2)+coin(128, 17, 10)+spark(24, 28, 6, C.teal);
}
function studio() {
  return shadow()+rect(30, 36, 99, 59, C.purple, 4)+poly('24,36 78,12 136,36', '#817c9e')+rect(40, 46, 42, 32, '#414b4c', 3)
    +circle(61, 62, 12, '#252e2c', '#d0c3d6', 2)+circle(61, 62, 4, C.coral, 'none')+rect(93, 48, 25, 47, C.tealDark, 2, C.ink, 2)
    +line('M105 73h5', C.cream, 2)+rect(11, 52, 15, 29, C.gray, 7)+line('M18 81v16m-8 0h16', C.ink, 3)
    +line('M14 57h8m-8 5h8m-8 5h8', C.ink, 1.4)+path('M140 55V32l12-4v20M140 40l12-4', 'none', C.ink, 2.5)+ellipse(136, 57, 5, 3, C.gold)+ellipse(148, 50, 5, 3, C.gold)+spark(18, 25, 6);
}
function delivery() {
  return shadow()+rect(21, 53, 77, 35, C.teal, 4)+path('M98 58h23l18 18v12H98Z', C.tealDark)+poly('105,62 118,62 129,74 105,74', C.blue, C.ink, 2)
    +circle(42, 90, 10, C.gray)+circle(120, 90, 10, C.gray)+circle(42, 90, 4, C.cream, C.ink, 2)+circle(120, 90, 4, C.cream, C.ink, 2)
    +box(30, 34, 25, 18)+box(60, 32, 24, 20)+rect(23, 75, 5, 7, C.goldLight, 1, C.ink, 1.5)+rect(133, 78, 7, 6, C.coral, 1, C.ink, 1.5)
    +ellipse(94, 36, 11, 14, C.gray)+circle(94, 22, 9, '#9ca9a6')+poly('101,22 113,26 102,29', C.gold, C.ink, 2)+circle(97, 20, 1.8, C.ink, 'none')
    +poly('87,35 99,35 96,46 91,45', C.ink, C.ink, 1)+line('M86 36l-8 8m26-9 7 5', C.ink, 2)+rect(109, 38, 15, 12, C.cardboard, 2, C.ink, 2)+line('M113 38v-4h7v4', C.ink, 2)+line('M7 65h10M3 75h14', C.tealDark, 2.5);
}
function moonmall() {
  return shadow()+ellipse(80, 96, 70, 9, '#c6cdb9', C.ink, 2)+rect(42, 48, 76, 39, C.purple, 7)
    +path('M43 48a37 30 0 0 1 74 0Z', C.blue)+ellipse(80, 50, 65, 13, C.teal)+ellipse(80, 49, 44, 7, '#a2ccb3', C.ink, 2)
    +circle(44, 51, 4, C.gold, C.ink, 1.5)+circle(68, 55, 4, C.coral, C.ink, 1.5)+circle(92, 55, 4, C.gold, C.ink, 1.5)+circle(116, 51, 4, C.coral, C.ink, 1.5)
    +rect(70, 64, 21, 23, C.cream, 5, C.ink, 2)+line('M81 65v22M53 83l-6 13m62-13 6 13', C.ink, 2.5)
    +crown(80, 14, .53)+spark(25, 18, 7, C.gold)+spark(137, 24, 5, C.coral)+coin(129, 83, 10);
}
function alley() {
  return shadow()+rect(13, 34, 34, 60, C.coral, 2)+rect(114, 22, 35, 72, C.teal, 2)+panes(20, 44, 1, 2, 19, 23)
    +panes(122, 34, 1, 2, 19, 23)+poly('46,94 68,56 98,56 116,94', '#d8bd90', C.ink, 2)
    +line('M6 24q66 28 148-10', '#687b65', 2)+circle(76, 31, 4, C.goldLight, C.ink, 1.5)+box(55, 70, 23, 23)+plant(101, 79, .7)
    +line('M29 95V64h13', C.ink, 3)+path('M37 66q5-10 10 0Z', C.goldLight, C.ink, 2)+circle(90, 88, 5, C.gray, C.ink, 2)+spark(67, 11, 5);
}
function market() {
  return shadow()+rect(10, 48, 42, 43, C.cardboardLight, 2)+rect(59, 40, 42, 51, C.mint, 2)+rect(108, 48, 42, 43, C.cardboardLight, 2)
    +poly('5,48 14,29 48,29 57,48', C.coral)+poly('54,40 64,20 97,20 107,40', C.gold)+poly('103,48 113,29 146,29 155,48', C.teal)
    +rect(17, 61, 28, 18, C.cream, 1, C.ink, 2)+rect(67, 56, 25, 24, C.tealDark, 1, C.ink, 2)+rect(116, 61, 26, 18, C.cream, 1, C.ink, 2)
    +circle(22, 65, 4, C.coral, C.ink, 1.5)+circle(31, 64, 4, C.gold, C.ink, 1.5)+circle(39, 66, 4, C.teal, C.ink, 1.5)
    +ellipse(126, 70, 8, 4, C.goldLight, C.ink, 1.5)+path('M121 65q-4-5 0-10m9 10q-4-5 0-10', 'none', C.ink, 1.5)
    +line('M12 12 145 8', C.ink, 1.7)+poly('27,12 37,12 32,22', C.coral, C.ink, 1.3)+poly('70,10 80,10 75,20', C.teal, C.ink, 1.3)+poly('116,9 126,9 121,19', C.gold, C.ink, 1.3);
}
function gangnam() {
  return shadow()+rect(14, 36, 34, 58, C.blue, 2)+rect(56, 12, 43, 82, C.teal, 2)+rect(108, 26, 36, 68, C.purple, 2)
    +poly('56,12 67,3 108,14 99,23', '#a8cfb3')+poly('99,23 108,14 108,94 99,94', C.tealDark)
    +panes(21, 45, 1, 2, 18, 23, C.cream)+panes(63, 27, 2, 3, 18, 20, C.goldLight)+panes(116, 37, 1, 3, 18, 18, C.cream)
    +rect(6, 86, 147, 10, '#cbb48c', 2)+rect(23, 81, 44, 13, C.coral, 5)+poly('30,81 36,74 53,74 61,81', C.blue, C.ink, 2)
    +circle(33, 95, 5, C.ink)+circle(57, 95, 5, C.ink)+plant(140, 82, .65)+spark(123, 11, 5);
}
function moon() {
  return shadow()+path('M8 91q36-25 72-9 38-19 72 9v11H8Z', '#cbd0bb', C.ink, 2.5)
    +ellipse(44, 94, 12, 4, '#a6b39f', C.ink, 1.5)+ellipse(126, 96, 9, 3, '#a6b39f', C.ink, 1.5)
    +path('M44 81a36 28 0 0 1 72 0Z', C.blue)+rect(43, 79, 74, 10, C.teal, 3)+rect(72, 67, 18, 22, C.cream, 5, C.ink, 2)
    +path('M101 26q11 5 15 24h-30q3-19 15-24Z', C.coral)+circle(101, 40, 5, C.blue, C.ink, 2)+path('M91 50l-4 13 10-7m13-6 4 13-10-7', C.gold, C.ink, 2)
    +ellipse(35, 27, 17, 8, 'none', C.ink, 2)+circle(35, 27, 10, C.goldLight, C.ink, 2)+ellipse(35, 27, 20, 4, 'none', C.coralDark, 2)
    +spark(69, 10, 5, C.gold)+spark(133, 27, 6, C.cream)+spark(18, 61, 4, C.gold);
}
function goldcan() {
  return shadow(80, 99, 44)+path('M47 39h66l-6 52q-27 14-54 0Z', C.gold)+ellipse(80, 39, 33, 10, C.goldLight)
    +ellipse(80, 39, 24, 5, '#bd9239', C.ink, 2)+line('M57 55v27m47-27v27', '#d79731', 3)
    +crown(80, 67, .62)+line('M48 51q-16 2-13 18t18 9m59-27q17 2 13 18t-18 9', C.ink, 3)
    +coin(117, 83, 13)+spark(34, 30, 7)+spark(126, 31, 5, C.coral);
}
function businesscard() {
  return shadow(80, 97, 51)+`<g transform="rotate(-8 80 60)">${rect(27, 30, 106, 63, C.teal, 7)}${rect(34, 36, 92, 51, '#afd5b3', 3, C.ink, 1.5)}${crown(57, 58, .63)}${line('M81 48h31m-31 9h25m-31 13h35', C.tealDark, 3)}${rect(43, 75, 67, 5, C.cream, 1, 'none')}</g>`
    +path('M51 5q-12 13 0 17 12-4 0-17Zm59 4q-9 12 0 15 9-3 0-15Z', C.blue, C.ink, 2)+spark(137, 53, 7, C.gold);
}
function coupon() {
  return shadow(80, 98, 52)+`<g transform="rotate(-9 80 58)">${path('M33 24h94v20a12 12 0 0 0 0 24v22H33V68a12 12 0 0 0 0-24Z', C.coral)}${rect(43, 32, 74, 50, C.cream, 2, C.ink, 1.5)}${circle(68, 47, 7, C.gold, C.ink, 2.5)}${circle(95, 69, 7, C.teal, C.ink, 2.5)}${line('M65 75 99 40', C.ink, 4)}${line('M47 37v41m66-41v41', C.coralDark, 1.5)}</g>`+spark(24, 23, 6, C.gold)+spark(137, 78, 6, C.teal);
}
function landlord() {
  return shadow(80, 99, 50)+`<g transform="rotate(-12 61 61)">${rect(35, 25, 40, 70, C.teal, 18)}${path('M35 49q20-16 40 0v19q-20-13-40 0Z', C.mint)}${rect(46, 42, 19, 18, C.goldLight, 2, C.ink, 2)}${line('M52 46v4m6-4v4m-6 4v3m6-3v3', C.ink, 1.5)}</g>`
    +`<g transform="rotate(13 103 57)">${rect(83, 17, 40, 70, C.tealDark, 18)}${path('M83 41q20-16 40 0v19q-20-13-40 0Z', C.teal)}${crown(103, 45, .38)}</g>`+coin(130, 89, 10)+spark(25, 35, 6, C.gold);
}
function luckycap() {
  const points = Array.from({ length: 24 }, (_, i) => { const angle = i * Math.PI / 12 - Math.PI / 2, r = i % 2 ? 31 : 38; return `${80+Math.cos(angle)*r},${55+Math.sin(angle)*r}`; }).join(' ');
  return shadow(80, 100, 43)+poly(points, C.gold)+circle(80, 55, 27, C.goldLight, C.ink, 2)
    +path('m80 35 5.8 12.2 13.4 1.8-9.6 9.5 2.3 13.4L80 65.6l-11.9 6.3 2.3-13.4-9.6-9.5 13.4-1.8Z', C.teal, C.ink, 2)
    +spark(28, 24, 7, C.teal)+spark(128, 85, 6, C.coral)+line('M30 76v10m-5-5h10M124 28h10', C.ink, 2);
}
function sleepmask() {
  return shadow(80, 98, 54)+path('M35 48q-28-26-22 4t29 17m82-21q28-26 22 4t-29 17', 'none', C.tealDark, 7)
    +path('M34 35q25-15 46 1 25-16 47 0l-3 33q-7 25-29 10L81 68 65 80Q41 92 34 68Z', C.purple)
    +line('M46 58q11-11 22 0m26 0q11-11 22 0', C.ink, 3)
    +path('M66 23a13 13 0 0 1-17-18A13 13 0 1 0 66 23Z', C.goldLight, C.ink, 2)
    +spark(111, 11, 7, C.gold)+spark(137, 25, 4, C.coral)+spark(21, 84, 5, C.teal);
}
function speech() {
  return shadow(80, 98, 54)+path('M49 48 101 27v54L49 63Z', C.coral)+rect(35, 47, 17, 19, C.goldLight, 4)
    +ellipse(102, 54, 12, 28, '#f5c5a3')+ellipse(102, 54, 5, 16, '#815748', C.ink, 2)
    +path('m56 64 8 27 17-5-9-27', C.teal, C.ink, 3)+line('M126 31l12-9m-8 30h16m-20 21 12 9', C.ink, 3)
    +path('M30 23q-12 14 0 18 12-4 0-18Z', C.blue, C.ink, 2)+coin(119, 14, 8)+spark(43, 10, 5, C.gold);
}
function rush() {
  return shadow(80, 98, 54)+circle(61, 49, 33, C.cream)+circle(61, 49, 26, C.goldLight, C.ink, 2)
    +line('M61 28v22l14 8M61 19v4m-26 26h4m22 26v4m23-30h4', C.ink, 3)+rect(49, 8, 25, 8, C.teal, 2, C.ink, 2)+line('M37 19 28 13m57 6 8-6', C.ink, 3)
    +rect(87, 49, 41, 43, C.coral, 5)+path('M128 58q27-2 18 17-5 8-18 4', 'none', C.ink, 5)+ellipse(107.5, 49, 20.5, 6, C.cream)
    +path('M95 50q12-4 25 0', 'none', '#88664f', 3)+path('M100 36q-6-7 0-13m13 14q-6-7 0-13', 'none', C.ink, 2.5)+spark(25, 82, 6, C.teal);
}
function shower() {
  return shadow(80, 100, 55)+rect(34, 49, 94, 44, C.cardboard, 7)+path('M35 50 26 27q48-13 98 0l4 23Z', C.cardboardLight)
    +rect(40, 29, 72, 12, '#b18151', 3, C.ink, 2)+rect(69, 84, 23, 13, C.goldLight, 2, C.ink, 2)
    +rect(47, 56, 32, 20, C.teal, 2, C.ink, 2)+rect(79, 60, 34, 19, '#a6cba3', 2, C.ink, 2)+line('M63 56v20m31-16v19', C.cream, 4)
    +coin(33, 77, 12)+coin(130, 73, 14)+coin(112, 9, 8)+coin(72, 13, 10)+spark(28, 12, 6, C.coral)+spark(141, 39, 5, C.teal);
}
function snack() {
  return shadow(80, 99, 61)+path('M27 38 32 13h96l8 25Z', C.teal)+path('M37 31 40 20h80l4 11Z', '#b9d4b6', C.ink, 1.6)
    +rect(20, 40, 120, 54, C.tealDark, 8)+rect(27, 47, 106, 40, C.cream, 4, C.ink, 2)
    +line('M88 47v40m1-20h44', C.ink, 2.5)+path('M34 57q9-8 19-3 11-8 19 2 12 0 11 10 0 13-12 13-8 8-18 1-16 3-18-8-7-7-1-15Z', C.white, '#d8cbb0', 1.2)
    +path('M42 59q-3-10 9-10 5-6 13 0 13 0 13 10 5 7-4 12-12 7-24 1-12-3-7-13Z', C.white, C.ink, 1.8)+ellipse(59, 59, 11, 8, C.gold, '#d89b2f', 1.7)
    +ellipse(102, 57, 7, 5, C.coral, C.ink, 1.6)+ellipse(119, 57, 7, 5, C.coral, C.ink, 1.6)+line('M99 55l5 4m12-4 5 4', '#af6b51', 1.5)
    +circle(102, 77, 6, C.teal, C.ink, 1.6)+circle(118, 77, 6, C.teal, C.ink, 1.6)+circle(102, 77, 2.2, C.cream, 'none')+circle(118, 77, 2.2, C.cream, 'none')
    +line('M101 29 145 5m-39 29 45-22', '#b17d47', 3.5)+spark(15, 18, 6, C.gold);
}
function overtime() {
  return shadow(80, 99, 43)+path('M65 28h30v10q17 8 17 21v32q-1 9-12 9H60q-12 0-12-9V59q0-13 17-21Z', C.teal)
    +path('M98 42q8 5 8 17v29q0 6-6 6H95V44Z', C.tealDark, 'none')+rect(63, 13, 34, 15, C.gold, 4)+line('M69 17v7m8-7v7m8-7v7m7-7v7', '#c28a31', 1.7)
    +rect(51, 54, 58, 33, C.cream, 2, C.ink, 2)+poly('83,47 67,68 79,68 75,87 94,63 82,63', C.gold, C.ink, 2)
    +line('M57 44v5m0 42v3', '#d4ead0', 3)+path('M35 46q-7-9-1-18m87 43q11-1 15-10', 'none', C.tealDark, 2.5)
    +spark(31, 69, 8, C.gold)+spark(126, 29, 7, C.coral)+spark(112, 10, 4, C.gold);
}

const illustrations = {
  property: { cart: ['바퀴 세 개 리어카', cart], container: ['컨테이너 본사', container], basement: ['빛나는 반지하', basement], rooftop: ['옥탑 스타트업', rooftop], building: ['왕빌딩', building], tower: ['달 표면 원룸 타워', tower] },
  business: { ramen: ['국물 없는 라면집', ramen], laundry: ['양심 세탁소', laundry], studio: ['반지하 레코드', studio], delivery: ['비둘기 익스프레스', delivery], moonmall: ['달팽이 은하백화점', moonmall] },
  district: { alley: ['한푼 골목 풍경', alley], market: ['와글와글 시장 풍경', market], gangnam: ['강남 건너편 풍경', gangnam], moon: ['월세 없는 달나라 풍경', moon] },
  relic: { goldcan: ['황금 깡통', goldcan], businesscard: ['젖지 않는 명함', businesscard], coupon: ['채용 할인 쿠폰', coupon], landlord: ['건물주의 슬리퍼', landlord], luckycap: ['행운의 병뚜껑', luckycap], sleepmask: ['회장님의 수면안대', sleepmask] },
  skill: { speech: ['입담 폭발 확성기', speech], rush: ['자율 출근과 커피', rush], shower: ['회장님 비상금 가방', shower] },
  supply: { snack: ['유통기한 아슬아슬 도시락', snack], overtime: ['수상한 에너지 음료', overtime] },
};
const aliases = { properties: 'property', assets: 'property', businesses: 'business', districts: 'district', relics: 'relic', skills: 'skill', supplies: 'supply' };

export function assetArt(kind, id) {
  const illustration = illustrations[aliases[kind] || kind]?.[id];
  const [label, draw] = illustration || ['한푼제국 금화', () => shadow(80, 99, 39) + coin(80, 54, 35) + spark(126, 22, 7, C.teal)];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet"><g stroke-linecap="round" stroke-linejoin="round">${draw()}</g></svg>`;
}
