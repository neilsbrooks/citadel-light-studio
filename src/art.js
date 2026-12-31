// All paint references are local to one illustration, including repeated cards.
let serial = 0;

export function roomArt(colors) {
  const palette = Array.isArray(colors)
    ? colors.filter(c => typeof c === 'string' && /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(c))
    : [];
  const [lamp = '#ffbc83', sky = palette[0] || '#a594ff', rim = palette[1] || palette[0] || '#65e1b4'] = palette;
  const id = 'studio' + ++serial;
  const paint = key => 'url(#' + id + key + ')';
  const halo = (name, color) => `<radialGradient id="${id}${name}">
    <stop stop-color="${color}"/><stop offset=".45" stop-color="${color}" stop-opacity=".42"/>
    <stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  const stars = Array.from({length:62}, (_, i) =>
    `<circle cx="${421 + i*157%468}" cy="${6 + i*i*17%129}" r="${i%8 ? .8 : 1.65}" opacity="${.25 + i%6/8}"/>`
  ).join('');
  return `<svg class="roomArt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" aria-hidden="true" focusable="false">
  <defs>
    ${halo('lamp', lamp)}${halo('sky', sky)}${halo('rim', rim)}${halo('shine', '#fff9dc')}
    <linearGradient id="${id}twilight" x2="0" y2="1">
      <stop stop-color="#141936"/><stop offset=".41" stop-color="#424d86"/>
      <stop offset=".79" stop-color="${sky}"/><stop offset="1" stop-color="#f6c9b1"/>
    </linearGradient>
    <linearGradient id="${id}cloth" x2=".65" y2="1">
      <stop stop-color="${lamp}"/><stop offset=".21" stop-color="#574357"/>
      <stop offset=".63" stop-color="#302941"/><stop offset="1" stop-color="#171829"/>
    </linearGradient>
    <linearGradient id="${id}frame" x2="1" y2=".4">
      <stop stop-color="#070e1d"/><stop offset=".7" stop-color="#202338"/><stop offset="1" stop-color="#0f1424"/>
    </linearGradient>
  </defs>
  <path fill="${paint('frame')}" d="M0 0H940V400H0Z"/>
  <ellipse cx="230" cy="133" rx="258" ry="228" fill="${paint('lamp')}" opacity=".52"/>
  <path d="M38 0V326M53 0V326M68 0V326M83 0V326M98 0V326M113 0V326" stroke="#070c19" stroke-width="7" opacity=".48"/>
  <path fill="${paint('twilight')}" d="M401 0H900V300H401Z"/>
  <g fill="#fff">${stars}</g>
  <ellipse cx="787" cy="75" rx="88" ry="75" fill="${paint('shine')}" opacity=".6"/>
  <circle cx="787" cy="75" r="23" fill="#fff5d8"/>
  <path d="M401 142L454 120L481 135L520 126L589 165L677 132L736 152L794 117L816 124L855 97L900 127V300H401Z" fill="#41426e" opacity=".6"/>
  <path d="M401 135L470 160L501 154L551 178L638 163L743 177L825 150L900 119V300H401Z" fill="#35355d"/>
  <path fill="#222343" d="M543 197L581 166L591 164V120H587L599 90L611 120H607V140H616V114H624V90H619L635 47L651 90H646V119H652V105H657V124H666V105H662L677 72L692 105H688V150H699V135H696L706 111L717 135H713V171L765 193Z"/>
  <path d="M635 50V34L654 39L635 43" fill="#262241" stroke="#262241" stroke-width="2"/>
  <path stroke="#ffd5a0" stroke-width="3" d="M599 125v6M631 98v8M639 98v8M631 119v6M677 113v8M677 131v5M706 142v5M619 149v5M654 142v6"/>
  <path fill="#1e2242" d="M401 177L480 207L521 185L592 157L637 163L678 152L736 178L804 199L900 151V300H401Z"/>
  <ellipse cx="653" cy="203" rx="243" ry="58" fill="${paint('sky')}" opacity=".83"/>
  <ellipse cx="672" cy="204" rx="180" ry="14" fill="${paint('shine')}" opacity=".38"/>
  <path fill="#151a35" d="M401 165Q471 175 553 223T773 211L900 173V300H401Z"/>
  <path fill="#0e152a" d="M401 239L443 223L454 227L466 187L479 233L503 213L515 241L559 235L671 276L790 230L798 203L803 222L824 199L837 152L850 199L873 147L900 119V300H401Z"/>
  <path stroke="#0b1122" stroke-width="13" d="M405 0V300M518 0V300M742 0V300M895 0V300M401 276H900"/>
  <path stroke="${sky}" stroke-width="2" opacity=".62" d="M412 0V275M525 0V275M749 0V275M405 285H896"/>
  <path fill="#080f1e" d="M375 294H917V309H375Z"/>
  <path fill="${paint('frame')}" d="M295 0H451Q435 120 450 197L473 346H310Z"/>
  <path fill="#0e1122" d="M375 0H400L388 189L419 346H371ZM867 0H940V353H842L881 160Z"/>
  <path stroke="${rim}" opacity=".45" stroke-width="3" fill="none" d="M449 0Q435 120 450 197L473 346M867 0L881 160L842 353"/>
  <path fill="#0b1120" d="M0 329H940V400H0Z"/>
  <ellipse cx="653" cy="339" rx="296" ry="137" fill="${paint('sky')}" opacity=".32"/>
  <ellipse cx="348" cy="378" rx="305" ry="33" fill="#1c2037"/>
  <ellipse cx="329" cy="367" rx="218" ry="23" fill="${paint('lamp')}" opacity=".23"/>
  <path fill="#090d18" d="M230 0H234V80H230Z"/>
  <ellipse cx="232" cy="116" rx="130" ry="112" fill="${paint('lamp')}"/>
  <path fill="#151727" d="M168 112Q184 68 232 68T296 112Z"/>
  <ellipse cx="232" cy="112" rx="64" ry="8" fill="${lamp}"/>
  <ellipse cx="232" cy="112" rx="46" ry="5" fill="#fff6d8"/>
  <path fill="${paint('lamp')}" opacity=".56" d="M170 113H294L410 309H54Z"/>
  <path fill="#090d18" d="M139 296H156L140 371H130ZM321 296H337L350 371H340Z"/>
  <path d="M145 302L116 205Q104 167 142 162Q218 148 289 173Q315 181 310 207L303 274L355 284Q380 320 345 339L166 333Z" fill="${paint('cloth')}" stroke="#171322" stroke-width="3"/>
  <path fill="${paint('cloth')}" d="M290 286L314 237Q333 224 364 237Q379 246 372 263L357 317Z"/>
  <path fill="${paint('cloth')}" d="M165 287Q191 265 333 280Q362 281 358 309L350 322L171 318Z"/>
  <path d="M216 204Q246 216 269 205Q266 235 281 265Q242 277 205 262Q220 230 216 204" fill="#27364b" stroke="${rim}" stroke-width="2"/>
  <path fill="${paint('cloth')}" d="M120 319L90 252Q83 230 110 225Q150 219 173 242L203 318Q204 334 175 335L141 334Q126 332 120 319Z"/>
  <path d="M95 232Q132 213 170 241M141 162Q217 148 289 173" fill="none" stroke="${lamp}" stroke-width="3" opacity=".7"/>
  <path d="M427 279L416 359M497 279L508 359" stroke="#090d18" stroke-width="9"/>
  <ellipse cx="462" cy="280" rx="76" ry="11" fill="#0a0e1b"/>
  <ellipse cx="462" cy="275" rx="76" ry="9" fill="#584154"/>
  <path stroke="${lamp}" stroke-width="4" d="M410 272H467M415 265H472"/>
  <path fill="#15182a" stroke="${rim}" stroke-width="2" d="M480 247H505V263Q505 272 496 272H489Q480 272 480 263ZM505 251Q525 250 505 265"/>
  <ellipse cx="786" cy="263" rx="152" ry="137" fill="${paint('rim')}" opacity=".65"/>
  <path fill="#0b1423" d="M716 243H864V254H716ZM726 254H853V352H726Z"/>
  <path stroke="${rim}" stroke-width="2" d="M716 243H864M729 258V348" opacity=".8"/>
  <circle cx="774" cy="220" r="22" fill="${rim}"/>
  <circle cx="774" cy="220" r="23" fill="${paint('shine')}"/>
  <path fill="#070d18" d="M0 400V167Q56 185 65 267Q61 159 120 142Q117 207 68 272Q105 217 124 248Q109 271 67 281L75 310H104L90 392Z"/>
</svg>`;
}
