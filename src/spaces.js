import { roomArt } from './art.js';

export const roomTypes = [];
const spaceScenes = new Map();
function addSpaceTypes(group, scene, entries) {
  for (const [id, label] of Object.entries(entries)) {
    roomTypes.push(Object.freeze({id, label, group}));
    spaceScenes.set(id, scene);
  }
}

addSpaceTypes('Living spaces', 'indoor', {
  living:'Living room', kitchen:'Kitchen', dining:'Dining room', family:'Family room',
  lounge:'Lounge', den:'Den', breakfast:'Breakfast nook', sunroom:'Sunroom',
  conservatory:'Conservatory', library:'Library', media:'Media room', games:'Games room',
  playroom:'Playroom', bar:'Home bar', studio:'Studio apartment', open:'Open plan'
});
addSpaceTypes('Sleeping & bathing', 'indoor', {
  bedroom:'Bedroom', guest:'Guest room', nursery:'Nursery', bunk:'Bunk room',
  dressing:'Dressing room', closet:'Walk-in closet', bathroom:'Bathroom',
  ensuite:'En suite', powder:'Powder room', shower:'Shower room', sauna:'Sauna'
});
addSpaceTypes('Work & hobbies', 'indoor', {
  office:'Home office', study:'Study', music:'Music room', gym:'Gym',
  yoga:'Yoga room', craft:'Craft room', art:'Art studio', cinema:'Home theater'
});
addSpaceTypes('Circulation', 'indoor', {
  entry:'Entryway', foyer:'Foyer', hall:'Hallway', stairs:'Staircase', landing:'Landing',
  corridor:'Corridor', mezzanine:'Mezzanine', vestibule:'Vestibule', mudroom:'Mudroom'
});
addSpaceTypes('Utility & storage', 'indoor', {
  laundry:'Laundry room', utility:'Utility room', pantry:'Pantry', basement:'Basement',
  cellar:'Cellar', storage:'Storage room', mechanical:'Mechanical room', cupboard:'Cupboard'
});
addSpaceTypes('Roof spaces', 'attic', {
  attic:'Attic', loft:'Loft', eaves:'Eaves', garret:'Roof studio'
});
addSpaceTypes('Garage & workshop', 'garage', {
  garage:'Garage', workshop:'Workshop', carport:'Carport', bay:'Service bay',
  toolroom:'Tool room', bike:'Bike store'
});
addSpaceTypes('Outdoor living', 'outdoor', {
  patio:'Patio', terrace:'Terrace', balcony:'Balcony', deck:'Deck', porch:'Porch',
  veranda:'Veranda', courtyard:'Courtyard', pergola:'Pergola', rooftop:'Roof terrace',
  outdoor:'Outdoor area', grill:'Outdoor kitchen', firepit:'Fire pit'
});
addSpaceTypes('Garden & grounds', 'outdoor', {
  garden:'Garden', yard:'Backyard', front:'Front yard', lawn:'Lawn', orchard:'Orchard',
  beds:'Planting beds', pathway:'Garden path', pond:'Pond', woodland:'Woodland'
});
addSpaceTypes('Exterior & access', 'outdoor', {
  exterior:'Building exterior', facade:'Facade', driveway:'Driveway', gate:'Gate',
  fence:'Fence line', walkway:'Walkway', entrance:'Front door', steps:'Outdoor steps',
  parking:'Parking area', side:'Side yard'
});
addSpaceTypes('Outbuildings', 'garage', {
  shed:'Shed', barn:'Barn', stable:'Stable', outbuilding:'Outbuilding'
});
addSpaceTypes('Outbuildings', 'outdoor', {greenhouse:'Greenhouse', gazebo:'Gazebo', pavilion:'Pavilion'});
addSpaceTypes('Outbuildings', 'indoor', {cabin:'Cabin', guesthouse:'Guesthouse', gardenoffice:'Garden office'});
addSpaceTypes('Pool & spa', 'pool', {pool:'Swimming pool', spa:'Hot tub', poolside:'Pool deck', poolhouse:'Pool house'});
addSpaceTypes('Other', 'indoor', {indoor:'Indoor area', custom:'Custom space'});
addSpaceTypes('Other', 'outdoor', {customoutdoor:'Custom outdoor space'});

Object.freeze(roomTypes);
let spaceSerial = 0;
export function spaceArt(type, colors) {
  const scene = spaceScenes.get(typeof type === 'string' ? type : type?.id);
  if (!scene || scene === 'indoor') return roomArt(colors);
  const safe = Array.isArray(colors)
    ? colors.filter(c => typeof c === 'string' && /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(c)) : [];

  const [warm = '#ffb670', cool = safe[0] || '#ab92ff', edge = safe[1] || safe[0] || '#61deb9'] = safe;
  const id = 'space' + ++spaceSerial + '-';
  const url = name => 'url(#' + id + name + ')';
  const repeat = (n, render) => Array.from({length:n}, (_, i) => render(i)).join('');
  const glow = (name, x, y, rx, ry = rx, opacity = 1) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${url(name)}" opacity="${opacity}"/>`;
  const defs = `<defs>
    ${[warm,cool,edge,'#fff5cf'].map((color,i) => `<radialGradient id="${id}${i}">
      <stop stop-color="${color}"/><stop offset=".42" stop-color="${color}" stop-opacity=".44"/>
      <stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`).join('')}
    <linearGradient id="${id}sky" x2="0" y2="1">
      <stop stop-color="#0a1134"/><stop offset=".45" stop-color="#353664"/>
      <stop offset=".86" stop-color="${cool}"/><stop offset="1" stop-color="${warm}"/>
    </linearGradient>
    <linearGradient id="${id}water" x2="0" y2="1">
      <stop stop-color="#161b39"/><stop offset=".23" stop-color="${edge}"/><stop offset="1" stop-color="#183250"/>
    </linearGradient>
    <linearGradient id="${id}wall" x2=".45" y2="1">
      <stop stop-color="#15162b"/><stop offset=".48" stop-color="#3c344d"/><stop offset="1" stop-color="#191f37"/>
    </linearGradient>
  </defs>`;
  const sky = `<path fill="${url('sky')}" d="M0 0H940V277H0Z"/>
    <g fill="#fff9e2">${repeat(116,i=>`<circle cx="${i*263%940}" cy="${6+i*i*31%174}" r="${i%9 ? .84 : 1.6}" opacity="${.24+i%6/8}"/>`)}</g>
    ${glow(3,646,126,78,78,.51)}<circle cx="646" cy="126" r="24" fill="#fff3d3"/>
    <path d="M0 135L90 147L163 111L285 181L394 147L511 189L599 157L643 174L782 124L900 164L940 140V288H0Z" fill="#4c4677"/>
    <path d="M0 145Q135 231 279 181T569 213L723 169L865 190L940 143V288H0Z" fill="#272848"/>
    ${glow(1,464,220,436,40,.68)}
    <path d="M0 175Q119 173 218 212T570 221L663 231L804 186L940 198V287H0Z" fill="#111a32"/>
    ${repeat(48,i=>`<path stroke="${i%4?warm:edge}" stroke-width="2" d="M${i*119%940} ${234+i*53%24}h${i%4+1}"/>`)}`;
  const floor = `<path fill="#131528" d="M0 300H940V400H0Z"/>
    ${glow(1,400,328,453,130,.42)}
    <g stroke="#090e20" stroke-width="2" opacity=".7">
      ${repeat(13,i=>`<path d="M${10+i*80} 300L${i*120-230} 400"/>`)}
      <path d="M0 314H940M0 335H940M0 365H940"/>
    </g>`;
  const lantern = (x,y) => `<g transform="translate(${x} ${y})">
    ${glow(0,0,-17,76,65,.89)}
    <path d="M-15 0V-38L0-49L15-38V0Z" fill="#101226"/>
    <path d="M-10-5V-33H10V-5Z" fill="${warm}"/>
    <path stroke="#fff6cd" stroke-width="6" d="M0-8V-28"/>
    ${glow(0,0,4,44,9,.51)}</g>`;
  const tree = (x,h,s) => `<g transform="translate(${x} ${h}) scale(${s})" fill="#0b1525">
    <path d="M-5 0V-87L-45-131L-7-104L0-200L8-110L51-154L8-88L5 0Z"/>
    <path d="M0-263L-61-168L-37-173L-88-111L-40-128L-101-62L-14-82L57-64L41-87L93-72L37-146L67-132Z"/>
  </g>`;
  const outdoor = () => `${sky}${tree(110,284,1.21)}${tree(225,270,.66)}${tree(799,281,.81)}${tree(898,277,1.31)}
    <path fill="#0b1221" d="M0 249H940V307H0Z"/>
    <path d="M0 249H940" stroke="${edge}" stroke-width="2" opacity=".72"/>
    ${floor}
    <path fill="none" stroke="#111229" stroke-width="3" d="M0 5Q245 167 490 12Q715 166 940 8"/>
    ${repeat(19,i=>{
      const t = (i%10+.5)/10;
      const x = i<10 ? 490*t : 490+450*t;
      const y = i<10 ? 5+324*t-317*t*t : 12+308*t-312*t*t;
      return `<g transform="translate(${x} ${y})">
        <path stroke="#0c0e1d" stroke-width="4" d="M0 0v12"/>
        ${glow(i%3,0,18,36)}<circle cy="18" r="7" fill="${[warm,cool,edge][i%3]}"/>
        <circle cy="18" r="4" fill="#fff7cf"/></g>`;
    })}
    ${scene==='pool' ? `<path fill="${url('water')}" stroke="#a4e6f5" stroke-width="4" d="M261 280H815L927 400H118Z"/>
      ${repeat(32,i=>`<path stroke="#f9f7ff" stroke-width="2" opacity=".43" d="M${267+i*129%505} ${295+i*37%101}h${6+i*5%45}"/>`)}
      <path d="M253 319v-44a14 14 0 0 0-28 0v11M306 319v-44a14 14 0 0 0-28 0v11" fill="none" stroke="#c0d1e5" stroke-width="6"/>` :
      `<ellipse cx="460" cy="349" rx="302" ry="29" fill="#0e1122"/>
      <path fill="#2d2a46" stroke="#101327" stroke-width="7" d="M188 212Q191 200 210 200H555Q570 200 574 215L601 326H210Z"/>
      <path stroke="${cool}" stroke-width="3" d="M204 204H555"/>
      <path d="M209 285H605L651 308V331H219Z" fill="#4f435e"/>
      <path d="M221 309H649V335H633V351H621V335H252V351H240V335H221Z" fill="#19172a"/>
      <path d="M252 215L330 225L320 280L247 275Z" fill="${edge}" opacity=".72"/>
      <path d="M488 230L551 219L564 275L497 280Z" fill="${warm}" opacity=".75"/>
      <path d="M452 313L442 373M624 313L638 373" stroke="#090c1a" stroke-width="12"/>
      <ellipse cx="540" cy="316" rx="114" ry="15" fill="#171426"/>
      <ellipse cx="540" cy="309" rx="114" ry="15" fill="#634154"/>${lantern(539,307)}`}
    ${lantern(96,328)}${lantern(838,270)}`;
  const attic = () => `${sky}
    <path fill="${url('wall')}" fill-rule="evenodd" d="M0 0H940V306H0ZM346 26H723L812 209H286Z"/>
    <path d="M346 26H723L812 209H286ZM503 26L483 209M345 108H759" fill="none" stroke="#101324" stroke-width="14"/>
    <path d="M291 217H822L730 22" fill="none" stroke="${cool}" stroke-width="3"/>
    ${glow(1,553,240,310,129,.45)}
    <path fill="#141629" d="M0 0H330L0 296ZM736 0H940V276Z"/>
    <path d="M0 300L346 0M-45 200L201-20M721 0L940 297M812 0L958 204M0 18H940" stroke="#080e1d" stroke-width="25"/>
    <path d="M0 318L356 10M714 14L936 316" stroke="${warm}" stroke-width="2" opacity=".64"/>
    ${floor}
    ${glow(0,227,226,217,169)}
    <path stroke="#111426" stroke-width="4" d="M226 104V182"/>
    <path d="M181 216L205 168H247L271 216Z" fill="#71455a"/>
    <ellipse cx="226" cy="216" rx="45" ry="7" fill="${warm}"/>
    <path fill="#111326" d="M94 267H395V285H377V358H364V285H119V358H104V285H94Z"/>
    <path stroke="${warm}" stroke-width="4" d="M94 266H395"/>
    ${repeat(7,i=>`<rect x="${139+i*13}" y="${250-i*17%27}" width="11" height="${14+i*17%27}" fill="${[cool,'#765574',edge][i%3]}"/>`)}
    ${glow(2,740,284,246,120,.66)}
    <path d="M442 312L593 263L751 248Q836 226 850 276L873 338H451Z" fill="#38335b"/>
    <path d="M461 317L606 277L779 282L872 335L893 374H462Z" fill="#222336"/>
    <path d="M466 313Q515 279 672 277Q694 271 720 288L792 338H460Z" fill="#625678"/>
    <path d="M662 258L757 237L800 278L703 292Z" fill="${edge}" opacity=".85"/>
    <path d="M450 320L652 319L743 331L761 383H450Z" fill="#3d365c"/>
    <path d="M461 330H654L734 343M460 337H654L734 350" fill="none" stroke="${cool}" stroke-width="2"/>
    ${lantern(398,336)}`;
  const garage = () => `<path fill="${url('wall')}" d="M0 0H940V311H0Z"/>
    ${floor}
    <path fill="#101327" d="M0 12H940V32H0ZM34 32H51V309H34ZM880 32H902V314H880Z"/>
    <rect x="67" y="63" width="463" height="249" rx="3" fill="#111626" stroke="#080f1f" stroke-width="13"/>
    ${repeat(9,i=>`<path fill="#30364e" d="M72 ${68+i*26}h453v23H72Z"/>`)}
    ${repeat(5,i=>`<rect x="${83+i*89}" y="100" width="74" height="33" rx="5" fill="${url('sky')}" stroke="#0a1020" stroke-width="6"/>`)}
    <path d="M252 252H346" stroke="#111729" stroke-width="11"/>
    ${glow(1,292,56,311,185,.87)}
    <path d="M127 45H462" stroke="${cool}" stroke-width="12"/>
    <path d="M127 45H462" stroke="#fff" stroke-width="4"/>
    ${glow(2,245,334,306,68,.57)}
    <path d="M75 310H525" stroke="${edge}" stroke-width="4"/>
    <rect x="562" y="80" width="302" height="134" rx="5" fill="#17192b" stroke="#0a1020" stroke-width="5"/>
    ${repeat(7,i=>`<path d="M575 ${93+i*18}h278" stroke="#51536c" stroke-width="4" stroke-linecap="round" stroke-dasharray=".2 18"/>`)}
    ${glow(0,716,106,214,155,.71)}
    <path d="M560 74H866" stroke="${warm}" stroke-width="9"/>
    <path d="M561 73H865" stroke="#fff4d6" stroke-width="3"/>
    <g fill="#101527">
      <path d="M595 104H655L672 122H633V186H620V122H595Z"/>
      ${repeat(3,i=>`<path transform="translate(${699+i*33} 111) scale(${1-i*.12})" d="M-12 0L-6-4V8H6V-4L12 0V14L5 22V76H-5V22L-12 14Z"/>`)}
      <path d="M805 102H829V140H820V192H814V140H805Z"/>
    </g>
    <path fill="#0a1020" d="M538 217H886V239H870V333H856V239H569V333H552V239H538Z"/>
    <path d="M538 217H886" stroke="${warm}" stroke-width="4"/>
    <path fill="#20283a" d="M701 240H847V327H701Z"/>
    ${repeat(3,i=>`<path d="M709 ${248+i*26}h130v18H709Z" fill="#58425a"/><path stroke="#dbc0ab" stroke-width="3" d="M747 ${254+i*26}h55"/>`)}
    <g fill="none" stroke="#090e1b" stroke-width="16"><circle cx="131" cy="308" r="55"/><circle cx="353" cy="308" r="55"/></g>
    <path fill="none" stroke="${edge}" stroke-linejoin="round" stroke-width="7" d="M131 308L194 230L230 308H131M194 230L310 223L230 308M353 308L292 187H335"/>
    <path stroke="#080f1d" stroke-width="10" d="M157 207H211M183 207L194 230M302 187H338"/>
    <circle cx="230" cy="308" r="15" fill="#0f1524" stroke="#6b7787" stroke-width="4"/>
    ${lantern(907,344)}`;
  return `<svg class="roomArt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 400" width="100%" aria-hidden="true" focusable="false">${defs}${scene==='attic'?attic():scene==='garage'?garage():outdoor()}</svg>`;
}
